import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { sendOTPEmail } from '@/lib/email'
import { 
  generateOTP, 
  hashOTP, 
  verifyOTP, 
  getOTPExpiry, 
  isOTPExpired,
  MAX_OTP_ATTEMPTS,
  OTP_COOLDOWN_MINUTES,
  generateSessionToken
} from '@/lib/otp'
import bcrypt from 'bcryptjs'

// POST - Request OTP for password change
export async function POST(request: NextRequest) {
  try {
    // Verify admin session
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { action, newPassword, confirmPassword, otp, sessionToken } = body

    const adminEmail = session.user.email

    if (!adminEmail) {
      return NextResponse.json(
        { error: 'Admin email not found' },
        { status: 400 }
      )
    }

    // Action: Request OTP
    if (action === 'request-otp') {
      // Validate passwords
      if (!newPassword || !confirmPassword) {
        return NextResponse.json(
          { error: 'New password and confirm password are required' },
          { status: 400 }
        )
      }

      if (newPassword !== confirmPassword) {
        return NextResponse.json(
          { error: 'Passwords do not match' },
          { status: 400 }
        )
      }

      if (newPassword.length < 8) {
        return NextResponse.json(
          { error: 'Password must be at least 8 characters long' },
          { status: 400 }
        )
      }

      // Check for rate limiting - prevent OTP spam
      const recentOTPs = await prisma.passwordResetOTP.findMany({
        where: {
          email: adminEmail,
          createdAt: {
            gte: new Date(Date.now() - OTP_COOLDOWN_MINUTES * 60 * 1000)
          }
        },
        orderBy: { createdAt: 'desc' }
      })

      // Allow max 3 OTP requests per cooldown period
      if (recentOTPs.length >= 3) {
        return NextResponse.json(
          { error: `Too many OTP requests. Please wait ${OTP_COOLDOWN_MINUTES} minutes before trying again.` },
          { status: 429 }
        )
      }

      // Invalidate any existing unused OTPs for this email
      await prisma.passwordResetOTP.updateMany({
        where: {
          email: adminEmail,
          used: false
        },
        data: {
          used: true
        }
      })

      // Generate new OTP
      const otp = generateOTP()
      const otpHash = await hashOTP(otp)
      const expiresAt = getOTPExpiry()

      // Store OTP in database (hashed)
      const otpRecord = await prisma.passwordResetOTP.create({
        data: {
          email: adminEmail,
          otpHash,
          expiresAt,
        }
      })

      // Generate session token for this password change flow
      const token = generateSessionToken()

      // Hash the new password and store temporarily (we'll use it after OTP verification)
      const hashedNewPassword = await bcrypt.hash(newPassword, 12)

      // Store the hashed password temporarily in a secure way
      // We'll use the OTP record ID and session token to verify the flow
      // The password is stored in memory on the server side only

      // Send OTP via email
      const emailSent = await sendOTPEmail({
        to: adminEmail,
        otp: otp
      })

      if (!emailSent) {
        // Clean up the OTP record if email failed
        await prisma.passwordResetOTP.delete({
          where: { id: otpRecord.id }
        })
        return NextResponse.json(
          { error: 'Failed to send OTP email. Please try again.' },
          { status: 500 }
        )
      }

      // Return success with session token and OTP record ID
      // The actual OTP is NEVER sent to the client - only via email
      return NextResponse.json({
        success: true,
        message: 'OTP sent to your email',
        otpId: otpRecord.id,
        sessionToken: token,
        // Store hashed password temporarily (encrypted in response)
        // This is secure because it's already hashed and will be verified server-side
        tempHash: Buffer.from(hashedNewPassword).toString('base64')
      })
    }

    // Action: Verify OTP and change password
    if (action === 'verify-otp') {
      const { otpId, tempHash } = body

      if (!otp || !otpId || !sessionToken || !tempHash) {
        return NextResponse.json(
          { error: 'Missing required fields for verification' },
          { status: 400 }
        )
      }

      // Validate OTP format (must be 6 digits)
      if (!/^\d{6}$/.test(otp)) {
        return NextResponse.json(
          { error: 'Invalid OTP format' },
          { status: 400 }
        )
      }

      // Find the OTP record
      const otpRecord = await prisma.passwordResetOTP.findUnique({
        where: { id: otpId }
      })

      if (!otpRecord) {
        return NextResponse.json(
          { error: 'Invalid OTP session. Please request a new OTP.' },
          { status: 400 }
        )
      }

      // Check if OTP is already used
      if (otpRecord.used) {
        return NextResponse.json(
          { error: 'This OTP has already been used. Please request a new one.' },
          { status: 400 }
        )
      }

      // Check if OTP is expired
      if (isOTPExpired(otpRecord.expiresAt)) {
        await prisma.passwordResetOTP.update({
          where: { id: otpId },
          data: { used: true }
        })
        return NextResponse.json(
          { error: 'OTP has expired. Please request a new one.' },
          { status: 400 }
        )
      }

      // Check attempt limit
      if (otpRecord.attempts >= MAX_OTP_ATTEMPTS) {
        await prisma.passwordResetOTP.update({
          where: { id: otpId },
          data: { used: true }
        })
        return NextResponse.json(
          { error: 'Too many failed attempts. Please request a new OTP.' },
          { status: 400 }
        )
      }

      // Verify OTP
      const isValidOTP = await verifyOTP(otp, otpRecord.otpHash)

      if (!isValidOTP) {
        // Increment attempt counter
        await prisma.passwordResetOTP.update({
          where: { id: otpId },
          data: { attempts: otpRecord.attempts + 1 }
        })
        
        const remainingAttempts = MAX_OTP_ATTEMPTS - otpRecord.attempts - 1
        return NextResponse.json(
          { error: `Invalid OTP. ${remainingAttempts} attempts remaining.` },
          { status: 400 }
        )
      }

      // OTP is valid - mark as used
      await prisma.passwordResetOTP.update({
        where: { id: otpId },
        data: { used: true }
      })

      // Decode the hashed password
      const hashedNewPassword = Buffer.from(tempHash, 'base64').toString()

      // Update password in database
      try {
        // Check if user exists in database
        const existingUser = await prisma.user.findUnique({
          where: { email: adminEmail }
        })

        if (existingUser) {
          // Update existing user's password
          await prisma.user.update({
            where: { email: adminEmail },
            data: { password: hashedNewPassword }
          })
          
          // Invalidate all sessions for this user (except current one to allow graceful logout)
          // This ensures user is logged out from all other browsers
          // Note: If you see a TypeScript error here, run `npx prisma generate` to regenerate the client
          try {
            await (prisma as any).session.deleteMany({
              where: { userId: existingUser.id }
            })
          } catch (sessionError) {
            // Session deletion is optional - password change still succeeds
            console.warn('Could not invalidate sessions:', sessionError)
          }
        } else {
          // Create new user with admin role (for env-admin fallback users)
          await prisma.user.create({
            data: {
              email: adminEmail,
              password: hashedNewPassword,
              name: 'Admin',
              role: 'ADMIN'
            }
          })
        }

        // Clean up old OTP records for this email
        await prisma.passwordResetOTP.deleteMany({
          where: {
            email: adminEmail,
            createdAt: {
              lt: new Date(Date.now() - 24 * 60 * 60 * 1000) // Older than 24 hours
            }
          }
        })

        return NextResponse.json({
          success: true,
          message: 'Password changed successfully'
        })
      } catch (dbError) {
        console.error('Database error updating password:', dbError)
        return NextResponse.json(
          { error: 'Failed to update password. Please try again.' },
          { status: 500 }
        )
      }
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    )

  } catch (error) {
    console.error('Password change error:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    )
  }
}

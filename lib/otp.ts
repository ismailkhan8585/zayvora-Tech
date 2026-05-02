import crypto from 'crypto'
import bcrypt from 'bcryptjs'

// Generate a secure 6-digit OTP
export function generateOTP(): string {
  // Use crypto.randomInt for cryptographically secure random number
  const otp = crypto.randomInt(100000, 999999).toString()
  return otp
}

// Hash OTP for secure storage (never store plain OTP in database)
export async function hashOTP(otp: string): Promise<string> {
  const salt = await bcrypt.genSalt(12)
  return bcrypt.hash(otp, salt)
}

// Verify OTP against hash
export async function verifyOTP(otp: string, hash: string): Promise<boolean> {
  return bcrypt.compare(otp, hash)
}

// Generate expiry time (10 minutes from now)
export function getOTPExpiry(): Date {
  const expiry = new Date()
  expiry.setMinutes(expiry.getMinutes() + 10)
  return expiry
}

// Check if OTP is expired
export function isOTPExpired(expiresAt: Date): boolean {
  return new Date() > expiresAt
}

// Rate limiting constants
export const MAX_OTP_ATTEMPTS = 5
export const OTP_COOLDOWN_MINUTES = 15

// Generate a secure session token for the password change flow
export function generateSessionToken(): string {
  return crypto.randomBytes(32).toString('hex')
}

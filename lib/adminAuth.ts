import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import type { NextRequest } from 'next/server'
import type { Secret, SignOptions } from 'jsonwebtoken'
import { sign, verify } from 'jsonwebtoken'

const adminAuthSecret = process.env.ADMIN_API_TOKEN_SECRET || process.env.NEXTAUTH_SECRET
if (!adminAuthSecret) {
  throw new Error('ADMIN_API_TOKEN_SECRET or NEXTAUTH_SECRET must be set for admin auth token verification')
}

const adminAuthSecretKey: Secret = adminAuthSecret

export type AdminPayload = {
  id: string
  email: string
  role: string
  name?: string | null
  iat?: number
  exp?: number
}

export function generateAdminToken(payload: AdminPayload, expiresIn: string | number = '8h'): string {
  const options: SignOptions = {
    expiresIn: expiresIn as SignOptions['expiresIn'],
  }

  return sign(payload, adminAuthSecretKey, options)
}

export function verifyAdminToken(token: string): AdminPayload | null {
  try {
    const verified = verify(token, adminAuthSecretKey)
    if (typeof verified === 'object' && verified !== null) {
      return verified as AdminPayload
    }
    return null
  } catch (error) {
    return null
  }
}

export async function authenticateAdminRequest(request: NextRequest) {
  const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
  if (authHeader?.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim()
    const payload = verifyAdminToken(token)
    if (payload?.role === 'ADMIN') {
      return payload
    }
  }

  const session = await getServerSession(authOptions)
  if (session?.user?.role === 'ADMIN') {
    return {
      id: session.user.id as string,
      email: session.user.email ?? '',
      role: session.user.role,
      name: session.user.name ?? null,
    }
  }

  return null
}

import { NextRequest, NextResponse } from 'next/server'
import { authenticateAdminCredentials } from '@/lib/auth'
import { generateAdminToken } from '@/lib/adminAuth'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
    }

    const user = await authenticateAdminCredentials({ email, password })
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
    }

    const token = generateAdminToken({
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    }, '8h')

    return NextResponse.json({
      token,
      expiresIn: 8 * 60 * 60,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        name: user.name,
      },
    })
  } catch (error) {
    console.error('Admin token generation failed:', error)
    return NextResponse.json({ error: 'Unable to generate admin token' }, { status: 500 })
  }
}

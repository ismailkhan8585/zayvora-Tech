import { NextRequest, NextResponse } from 'next/server'
import { authenticateAdminRequest } from '@/lib/adminAuth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  const session = await authenticateAdminRequest(request)
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const members = await prisma.teamMember.findMany({
      orderBy: { order: 'asc' }
    })
    return NextResponse.json(members)
  } catch (error) {
    console.error('Team GET Error:', error)
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: 'Failed to fetch team members', details: errorMessage }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const session = await authenticateAdminRequest(request)
  
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { name, role, bio, shortBio, experience, skills, phone, whatsapp, linkedin, portfolio, github, twitter, facebook, email, active, order, imageUrl, coverImage } = body

    const member = await prisma.teamMember.create({
      data: {
        name,
        role,
        bio: bio || null,
        shortBio: shortBio || null,
        experience: experience || null,
        skills: skills || [],
        phone: phone || null,
        whatsapp: whatsapp || null,
        linkedin: linkedin || null,
        portfolio: portfolio || null,
        github: github || null,
        twitter: twitter || null,
        facebook: facebook || null,
        email: email || null,
        imageUrl: imageUrl || '',
        coverImage: coverImage || '',
        active: active ?? true,
        order: order || 0
      }
    })

    return NextResponse.json(member)
  } catch (error) {
    console.error('Error creating team member:', error)
    return NextResponse.json({ error: 'Failed to create team member' }, { status: 500 })
  }
}

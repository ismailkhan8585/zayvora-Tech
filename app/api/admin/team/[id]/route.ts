import { NextRequest, NextResponse } from 'next/server'
import { authenticateAdminRequest } from '@/lib/adminAuth'
import { prisma } from '@/lib/prisma'


export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await authenticateAdminRequest(request)
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await params
  try {
    const member = await prisma.teamMember.findUnique({
      where: { id }
    })
    
    if (!member) {
      return NextResponse.json({ error: 'Team member not found' }, { status: 404 })
    }
    
    return NextResponse.json(member)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch team member' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const session = await authenticateAdminRequest(request)
  
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { name, role, bio, shortBio, experience, skills, phone, whatsapp, linkedin, portfolio, github, twitter, facebook, email, active, order, imageUrl, coverImage } = body

    const member = await prisma.teamMember.update({
      where: { id },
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
    console.error('Error updating team member:', error)
    return NextResponse.json({ error: 'Failed to update team member' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const session = await authenticateAdminRequest(request)
  
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    await prisma.teamMember.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Team member deleted' })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete team member' }, { status: 500 })
  }
}

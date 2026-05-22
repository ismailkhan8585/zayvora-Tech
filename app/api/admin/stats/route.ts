import { NextRequest, NextResponse } from 'next/server'
import { authenticateAdminRequest } from '@/lib/adminAuth'
import { prisma } from '@/lib/prisma'
import { MessageStatus } from '@prisma/client'

export async function GET(request: NextRequest) {
  const session = await authenticateAdminRequest(request)
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const [
      totalMessages,
      pendingMessages,
      totalServices,
      totalProjects,
      totalTeamMembers,
      totalTestimonials
    ] = await Promise.all([
      prisma.contactMessage.count(),
      prisma.contactMessage.count({ where: { status: MessageStatus.PENDING } }),
      prisma.service.count(),
      prisma.project.count(),
      prisma.teamMember.count(),
      prisma.testimonial.count()
    ])

    return NextResponse.json({
      totalMessages,
      pendingMessages,
      totalServices,
      totalProjects,
      totalTeamMembers,
      totalTestimonials
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 })
  }
}

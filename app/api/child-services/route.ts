import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/child-services?parentId=[serviceId] - Get all active child services for a parent (public)
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const parentId = searchParams.get('parentId')

  try {
    const where: any = { active: true }
    
    if (parentId) {
      where.parentServiceId = parentId
    }
    
    const childServices = await prisma.childService.findMany({
      where,
      include: {
        parentService: {
          select: {
            id: true,
            title: true,
            icon: true
          }
        }
      },
      orderBy: { order: 'asc' }
    })
    return NextResponse.json(childServices)
  } catch (error) {
    console.error('Error fetching child services:', error)
    return NextResponse.json({ error: 'Failed to fetch child services' }, { status: 500 })
  }
}

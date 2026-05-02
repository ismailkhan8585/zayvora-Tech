import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/child-services/[id] - Get single active child service (public)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    const childService = await prisma.childService.findUnique({
      where: { 
        id,
        active: true 
      },
      include: {
        parentService: {
          select: {
            id: true,
            title: true,
            icon: true
          }
        }
      }
    })
    
    if (!childService) {
      return NextResponse.json({ error: 'Child service not found' }, { status: 404 })
    }
    
    return NextResponse.json(childService)
  } catch (error) {
    console.error('Error fetching child service:', error)
    return NextResponse.json({ error: 'Failed to fetch child service' }, { status: 500 })
  }
}

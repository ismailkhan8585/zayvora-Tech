import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth"
import { prisma } from '@/lib/prisma'

// GET /api/admin/child-services?parentId=[serviceId] - Get all child services for a parent
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const parentId = searchParams.get('parentId')

  try {
    const where = parentId ? { parentServiceId: parentId } : {}
    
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

// POST /api/admin/child-services - Create new child service
export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions)
  
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { name, description, shortDescription, parentServiceId, imageUrl, icon, price, duration, features, technologies, active, order } = body

    if (!name || !description || !parentServiceId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Verify parent service exists
    const parentService = await prisma.service.findUnique({
      where: { id: parentServiceId }
    })

    if (!parentService) {
      return NextResponse.json({ error: 'Parent service not found' }, { status: 404 })
    }

    const childService = await prisma.childService.create({
      data: {
        name,
        description,
        shortDescription: shortDescription || description?.slice(0, 150) || '',
        icon: icon || '',
        imageUrl: imageUrl || '',
        features: features || [],
        technologies: technologies || [],
        price: price || null,
        duration: duration || null,
        parentServiceId,
        active: active ?? true,
        order: order || 0
      }
    })

    return NextResponse.json(childService)
  } catch (error) {
    console.error('Error creating child service:', error)
    return NextResponse.json({ error: 'Failed to create child service' }, { status: 500 })
  }
}

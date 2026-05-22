import { NextRequest, NextResponse } from 'next/server'
import { authenticateAdminRequest } from '@/lib/adminAuth'
import { prisma } from '@/lib/prisma'


// GET /api/admin/child-services/[id] - Get single child service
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
    const childService = await prisma.childService.findUnique({
      where: { id },
      include: {
        parentService: {
          select: {
            id: true,
            title: true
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

// PUT /api/admin/child-services/[id] - Update child service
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
    const { name, description, shortDescription, imageUrl, price, duration, features, technologies, active, order } = body

    const childService = await prisma.childService.update({
      where: { id },
      data: {
        name,
        description,
        shortDescription: shortDescription || description?.slice(0, 150) || '',
        imageUrl: imageUrl || '',
        features: features || [],
        technologies: technologies || [],
        price: price || null,
        duration: duration || null,
        active: active ?? true,
        order: order || 0
      }
    })

    return NextResponse.json(childService)
  } catch (error) {
    console.error('Error updating child service:', error)
    return NextResponse.json({ error: 'Failed to update child service' }, { status: 500 })
  }
}

// DELETE /api/admin/child-services/[id] - Delete child service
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
    const existingChildService = await prisma.childService.findUnique({
      where: { id }
    })

    if (!existingChildService) {
      return NextResponse.json({ error: 'Child service not found' }, { status: 404 })
    }

    await prisma.childService.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Child service deleted successfully' })
  } catch (error) {
    console.error('Error deleting child service:', error)
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: 'Failed to delete child service', details: message }, { status: 500 })
  }
}

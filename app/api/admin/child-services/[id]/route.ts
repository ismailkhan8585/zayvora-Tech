import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth"
import { prisma } from '@/lib/prisma'
import { uploadToCloudinary } from '@/lib/cloudinary-upload'

// GET /api/admin/child-services/[id] - Get single child service
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    const childService = await prisma.childService.findUnique({
      where: { id },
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

// PUT /api/admin/child-services/[id] - Update child service
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const session = await getServerSession(authOptions)
  
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const formData = await request.formData()
    
    const name = formData.get('name') as string
    const description = formData.get('description') as string
    const shortDescription = (formData.get('shortDescription') as string) || (description ? description.slice(0, 150) : '')
    const image = formData.get('image') as File
    const icon = (formData.get('icon') as string) || ''
    const price = (formData.get('price') as string) || null
    const duration = (formData.get('duration') as string) || null

    const existingChildService = await prisma.childService.findUnique({
      where: { id }
    })

    if (!existingChildService) {
      return NextResponse.json({ error: 'Child service not found' }, { status: 404 })
    }

    let imageUrl = existingChildService.imageUrl

    if (image && (image as any).size > 0) {
      try {
        const bytes = await image.arrayBuffer()
        const buffer = Buffer.from(bytes)
        imageUrl = await uploadToCloudinary(buffer, 'barozkhan/child-services', image.type || 'image/png')
      } catch (err) {
        console.error('Cloudinary upload failed (PUT):', err)
      }
    }

    const orderVal = parseInt((formData.get('order') as string) || String(existingChildService.order || 0), 10)
    const activeRaw = String(formData.get('active') ?? String(existingChildService.active))
    const active = activeRaw === 'on' || activeRaw === 'true' || activeRaw === '1' || activeRaw === 'yes'

    // Get features and technologies from formData
    const featuresArray = formData.getAll('features') as string[]
    const features = featuresArray.length > 0 ? featuresArray.filter(f => f && f.trim()) : existingChildService.features
    
    const technologiesArray = formData.getAll('technologies') as string[]
    const technologies = technologiesArray.length > 0 ? technologiesArray.filter(t => t && t.trim()) : existingChildService.technologies

    const childService = await prisma.childService.update({
      where: { id },
      data: {
        name: name || existingChildService.name,
        description: description || existingChildService.description,
        shortDescription,
        icon,
        imageUrl,
        features,
        technologies,
        price,
        duration,
        order: Number.isNaN(orderVal) ? existingChildService.order : orderVal,
        active
      }
    })

    return NextResponse.json(childService)
  } catch (error) {
    console.error('Error updating child service:', error)
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: 'Failed to update child service', details: message }, { status: 500 })
  }
}

// DELETE /api/admin/child-services/[id] - Delete child service
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const session = await getServerSession(authOptions)
  
  if (!session || session.user.role !== 'ADMIN') {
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

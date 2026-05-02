import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth"
import { prisma } from '@/lib/prisma'
import { uploadToCloudinary } from '@/lib/cloudinary-upload'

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
    const formData = await request.formData()
    
    const name = formData.get('name') as string
    const description = formData.get('description') as string
    const shortDescription = (formData.get('shortDescription') as string) || (description ? description.slice(0, 150) : '')
    const parentServiceId = formData.get('parentServiceId') as string
    const image = formData.get('image') as File
    const icon = (formData.get('icon') as string) || ''
    const price = (formData.get('price') as string) || null
    const duration = (formData.get('duration') as string) || null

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

    let imageUrl = ''
    
    if (image && (image as any).size > 0) {
      try {
        const bytes = await image.arrayBuffer()
        const buffer = Buffer.from(bytes)
        imageUrl = await uploadToCloudinary(buffer, 'barozkhan/child-services', image.type || 'image/png')
      } catch (err) {
        console.error('Cloudinary upload failed (POST):', err)
      }
    }

    const orderVal = parseInt((formData.get('order') as string) || '0', 10)
    const activeRaw = String(formData.get('active') ?? 'true')
    const active = activeRaw === 'on' || activeRaw === 'true' || activeRaw === '1' || activeRaw === 'yes'

    // Get features and technologies from formData
    const featuresArray = formData.getAll('features') as string[]
    const features = featuresArray.filter(f => f && f.trim())
    
    const technologiesArray = formData.getAll('technologies') as string[]
    const technologies = technologiesArray.filter(t => t && t.trim())

    const childService = await prisma.childService.create({
      data: {
        name,
        description,
        shortDescription,
        icon,
        imageUrl,
        features,
        technologies,
        price,
        duration,
        order: Number.isNaN(orderVal) ? 0 : orderVal,
        active,
        parentServiceId
      }
    })

    return NextResponse.json(childService)
  } catch (error) {
    console.error('Error creating child service:', error)
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: 'Failed to create child service', details: message }, { status: 500 })
  }
}

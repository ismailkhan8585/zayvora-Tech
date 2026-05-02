import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { uploadToCloudinary } from '@/lib/cloudinary-upload'

export async function GET() {
  try {
    const services = await prisma.service.findMany({
      include: {
        childServices: {
          where: { active: true },
          orderBy: { order: 'asc' }
        }
      },
      orderBy: { order: 'asc' }
    })
    return NextResponse.json(services)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch services' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions)

  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const formData = await request.formData()
    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const shortDescription = (formData.get('shortDescription') as string) || (description ? description.slice(0, 150) : '')
    const image = formData.get('image') as File

    let imageUrl = ''

    if (image && (image as any).size > 0) {
      try {
        const bytes = await image.arrayBuffer()
        const buffer = Buffer.from(bytes)
        imageUrl = await uploadToCloudinary(buffer, 'zayvora/services', image.type || 'image/png')
      } catch (err: unknown) {
        const errorMsg = err instanceof Error ? err.message : String(err)
        console.error('Service image upload failed:', errorMsg)
        return NextResponse.json({ error: 'Failed to upload image', details: errorMsg }, { status: 500 })
      }
    }

    const orderVal = parseInt((formData.get('order') as string) || '0', 10)
    const activeRaw = String(formData.get('active') ?? 'true')
    const active = activeRaw === 'on' || activeRaw === 'true' || activeRaw === '1' || activeRaw === 'yes'

    const icon = (formData.get('icon') as string) || ''
    const featuresArray = formData.getAll('features') as string[]
    const features = featuresArray.filter(f => f && f.trim())

    // Handle icon image upload
    let iconImageUrl = ''
    const iconImage = formData.get('iconImage') as File
    if (iconImage && (iconImage as any).size > 0) {
      try {
        const iconBytes = await iconImage.arrayBuffer()
        const iconBuffer = Buffer.from(iconBytes)
        iconImageUrl = await uploadToCloudinary(iconBuffer, 'zayvora/services/icons', iconImage.type || 'image/png')
      } catch (err) {
        console.error('Icon image upload failed:', err)
      }
    }

    const iconValue = iconImageUrl || icon

    const service = await prisma.service.create({
      data: {
        title,
        description,
        shortDescription,
        icon: iconValue,
        imageUrl,
        features,
        order: Number.isNaN(orderVal) ? 0 : orderVal,
        active
      }
    })

    return NextResponse.json(service)
  } catch (error) {
    console.error('Error creating service:', error)
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: 'Failed to create service', details: message }, { status: 500 })
  }
}

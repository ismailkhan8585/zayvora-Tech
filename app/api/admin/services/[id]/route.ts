import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { uploadToCloudinary } from '@/lib/cloudinary-upload'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    const service = await prisma.service.findUnique({
      where: { id }
    })

    if (!service) {
      return NextResponse.json({ error: 'Service not found' }, { status: 404 })
    }

    return NextResponse.json(service)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch service' }, { status: 500 })
  }
}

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
    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const shortDescription = (formData.get('shortDescription') as string) || (description ? description.slice(0, 150) : '')
    const image = formData.get('image') as File

    const existingService = await prisma.service.findUnique({
      where: { id }
    })

    if (!existingService) {
      return NextResponse.json({ error: 'Service not found' }, { status: 404 })
    }

    let imageUrl = existingService.imageUrl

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

    // Handle icon image upload
    let iconImageUrl = existingService.icon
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

    const orderVal = parseInt((formData.get('order') as string) || String(existingService.order || 0), 10)
    const activeRaw = String(formData.get('active') ?? String(existingService.active))
    const active = activeRaw === 'on' || activeRaw === 'true' || activeRaw === '1' || activeRaw === 'yes'

    const icon = (formData.get('icon') as string) || existingService.icon
    const featuresArray = formData.getAll('features') as string[]
    const features = featuresArray.length > 0 ? featuresArray.filter(f => f && f.trim()) : existingService.features

    const iconValue = iconImageUrl !== existingService.icon ? iconImageUrl : (icon || existingService.icon)

    const service = await prisma.service.update({
      where: { id },
      data: {
        title,
        description,
        shortDescription,
        icon: iconValue,
        features,
        imageUrl,
        order: Number.isNaN(orderVal) ? existingService.order : orderVal,
        active
      }
    })

    return NextResponse.json(service)
  } catch (error) {
    console.error('Error updating service:', error)
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: 'Failed to update service', details: message }, { status: 500 })
  }
}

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
    await prisma.service.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Service deleted' })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete service' }, { status: 500 })
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { uploadToCloudinary } from '@/lib/cloudinary-upload'

export async function PUT(request: NextRequest, context: any) {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const formData = await request.formData()
    const params = await Promise.resolve(context?.params)
    const id = params?.id as string

    const title = formData.get('title') as string
    const arabicTitle = formData.get('arabicTitle') as string
    const description = formData.get('description') as string
    const active = formData.get('active') === 'true'
    const order = parseInt((formData.get('order') as string) || '0', 10)
    const image = formData.get('image') as File

    let imageUrl: string | undefined = undefined

    if (image) {
      const bytes = await image.arrayBuffer()
      const buffer = Buffer.from(bytes)
      imageUrl = await uploadToCloudinary(buffer, 'saudiscraptrader/hero', image.type || 'image/png')
    }

    const data: any = {
      title,
      arabicTitle,
      description,
      // Keep buttons as defaults (WhatsApp / Contact us) - do not accept custom buttons from admin
      buttonText: null,
      buttonLink: null,
      active,
      order,
    }

    if (imageUrl) data.imageUrl = imageUrl

    const slide = await prisma.heroSlide.update({
      where: { id },
      data,
    })

    return NextResponse.json(slide)
  } catch (error) {
    console.error('HeroSlides PUT Error:', error)
    return NextResponse.json({ error: 'Failed to update slide' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, context: any) {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const params = await Promise.resolve(context?.params)
    const id = params?.id as string
    await prisma.heroSlide.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('HeroSlides DELETE Error:', error)
    return NextResponse.json({ error: 'Failed to delete slide' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, context: any) {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const params = await Promise.resolve(context?.params)
    const id = params?.id as string
    const body = await request.json()
    const updated = await prisma.heroSlide.update({ where: { id }, data: body })
    return NextResponse.json(updated)
  } catch (error) {
    console.error('HeroSlides PATCH Error:', error)
    return NextResponse.json({ error: 'Failed to patch slide' }, { status: 500 })
  }
}

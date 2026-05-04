import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function PUT(request: NextRequest, context: any) {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const params = await Promise.resolve(context?.params)
    const id = params?.id as string
    const body = await request.json()
    const { title, subtitle, description, active, order, imageUrl } = body

    const data: any = {
      title,
      subtitle,
      description,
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

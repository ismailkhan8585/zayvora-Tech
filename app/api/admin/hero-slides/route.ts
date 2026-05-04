import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth"
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const slides = await prisma.heroSlide.findMany({
      orderBy: { order: 'asc' }
    })
    return NextResponse.json(slides)
  } catch (error) {
    console.error('HeroSlides GET Error:', error)
    if (error instanceof Error && error.stack) {
      console.error('Stack trace:', error.stack)
    }
    if ((error as any)?.code) {
      console.error('Prisma error code:', (error as any).code)
    }
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: 'Failed to fetch slides', details: errorMessage }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions)
  
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { title, subtitle, description, active, order, imageUrl } = body

    const slide = await prisma.heroSlide.create({
      data: {
        title,
        subtitle,
        description,
        imageUrl: imageUrl || '',
        active: active ?? true,
        order: order || 0
      }
    })

    return NextResponse.json(slide)
  } catch (error) {
    console.error('HeroSlides POST Error:', error)
    return NextResponse.json({ error: 'Failed to create slide' }, { status: 500 })
  }
}

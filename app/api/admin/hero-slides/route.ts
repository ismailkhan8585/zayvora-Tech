import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth"
import { prisma } from '@/lib/prisma'
import { uploadToCloudinary } from '@/lib/cloudinary-upload'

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
    const formData = await request.formData()
    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const image = formData.get('image') as File

    let imageUrl = ''
    
    if (image) {
      const bytes = await image.arrayBuffer()
      const buffer = Buffer.from(bytes)
      imageUrl = await uploadToCloudinary(buffer, 'saudiscraptrader/hero', image.type || 'image/png')
    }

    const slide = await prisma.heroSlide.create({
      data: {
        title,
        description,
        imageUrl,
        // Buttons are handled by the frontend default CTAs; do not allow admin to set custom buttons here
        buttonText: null,
        buttonLink: null,
        order: 0
      }
    })

    return NextResponse.json(slide)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create slide' }, { status: 500 })
  }
}

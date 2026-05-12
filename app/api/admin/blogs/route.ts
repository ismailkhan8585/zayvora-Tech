import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { slugify } from '@/lib/slugify'

export async function GET() {
  try {
    const blogs = await prisma.blog.findMany({
      orderBy: { publishedAt: 'desc' },
    })
    return NextResponse.json(blogs)
  } catch (error) {
    console.error('Failed to fetch blogs:', error)
    return NextResponse.json({ error: 'Failed to fetch blogs' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions)

  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const {
      title,
      slug,
      author,
      category,
      shortDescription,
      content,
      imageUrl,
      tags,
      status,
    } = body

    if (!title || !category || !shortDescription || !content || !status) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const normalizedSlug = slugify(slug || title)
    const publishedAt = status === 'PUBLISHED' ? new Date() : null

    const blog = await prisma.blog.create({
      data: {
        title,
        slug: normalizedSlug,
        author: author || null,
        category,
        shortDescription,
        content,
        imageUrl: imageUrl || null,
        tags: Array.isArray(tags) ? tags : [],
        status,
        publishedAt,
      },
    })

    return NextResponse.json(blog)
  } catch (error) {
    console.error('Error creating blog:', error)
    return NextResponse.json({ error: 'Failed to create blog' }, { status: 500 })
  }
}

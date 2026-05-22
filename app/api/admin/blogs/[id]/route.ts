import { NextRequest, NextResponse } from 'next/server'
import { authenticateAdminRequest } from '@/lib/adminAuth'
import { prisma } from '@/lib/prisma'
import { slugify } from '@/lib/slugify'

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
    const blog = await prisma.blog.findUnique({ where: { id } })
    if (!blog) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 })
    }
    return NextResponse.json(blog)
  } catch (error) {
    console.error('Failed to fetch blog:', error)
    return NextResponse.json({ error: 'Failed to fetch blog' }, { status: 500 })
  }
}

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

    const blog = await prisma.blog.update({
      where: { id },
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
    console.error('Error updating blog:', error)
    return NextResponse.json({ error: 'Failed to update blog' }, { status: 500 })
  }
}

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
    await prisma.blog.delete({ where: { id } })
    return NextResponse.json({ message: 'Blog deleted' })
  } catch (error) {
    console.error('Error deleting blog:', error)
    return NextResponse.json({ error: 'Failed to delete blog' }, { status: 500 })
  }
}

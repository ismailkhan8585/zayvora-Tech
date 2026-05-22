import { NextRequest, NextResponse } from 'next/server'
import { authenticateAdminRequest } from '@/lib/adminAuth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  const session = await authenticateAdminRequest(request)
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const projects = await prisma.project.findMany({
      orderBy: { order: 'asc' }
    })
    return NextResponse.json(projects)
  } catch (error) {
    console.error('Projects GET Error:', error)
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: 'Failed to fetch projects', details: errorMessage }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const session = await authenticateAdminRequest(request)

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { title, description, shortDescription, clientName, clientImage, category, technology, liveUrl, githubUrl, active, featured, order, imageUrl } = body

    const project = await prisma.project.create({
      data: {
        title,
        description,
        shortDescription: shortDescription || description?.slice(0, 150) || '',
        clientName: clientName || '',
        clientImage: clientImage || '',
        category: category || 'Web Development',
        technology: technology || [],
        liveUrl: liveUrl || '',
        githubUrl: githubUrl || '',
        active: active ?? true,
        featured: featured ?? false,
        order: order || 0,
        imageUrl: imageUrl || ''
      }
    })

    return NextResponse.json(project)
  } catch (error) {
    console.error('Error creating project:', error)
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 })
  }
}

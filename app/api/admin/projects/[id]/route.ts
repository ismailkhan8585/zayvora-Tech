import { NextRequest, NextResponse } from 'next/server'
import { authenticateAdminRequest } from '@/lib/adminAuth'
import { prisma } from '@/lib/prisma'
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library'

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
    const project = await prisma.project.findUnique({
      where: { id }
    })

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    return NextResponse.json(project)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch project' }, { status: 500 })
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
    const { title, description, shortDescription, clientName, clientImage, category, technology, liveUrl, githubUrl, active, featured, order, imageUrl } = body

    const project = await prisma.project.update({
      where: { id },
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
    console.error('Error updating project:', error)
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 })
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
    // Check if project exists first
    const existingProject = await prisma.project.findUnique({
      where: { id }
    })

    if (!existingProject) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    console.log('Attempting to delete project with id:', id)
    
    const result = await prisma.project.delete({
      where: { id }
    })

    console.log('Project deleted successfully:', result.id)
    return NextResponse.json({ message: 'Project deleted successfully' })
  } catch (error) {
    console.error('Error deleting project:', error)
    
    let message = 'Unknown error'
    let details: any = {}

    if (error instanceof PrismaClientKnownRequestError) {
      message = `Prisma Error: ${error.code} - ${error.message}`
      details = {
        code: error.code,
        meta: error.meta
      }
      console.error('Prisma error code:', error.code, 'Meta:', error.meta)
    } else if (error instanceof Error) {
      message = error.message
      details = {
        name: error.name,
        stack: error.stack?.split('\n').slice(0, 3)
      }
    } else {
      message = String(error)
    }

    return NextResponse.json({ 
      error: 'Failed to delete project', 
      message,
      details,
      type: error instanceof Error ? error.constructor.name : typeof error
    }, { status: 500 })
  }
}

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
  const session = await getServerSession(authOptions)

  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const formData = await request.formData()

    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const shortDescription = formData.get('shortDescription') as string
    const clientName = formData.get('clientName') as string
    const category = formData.get('category') as string
    const technologyStr = formData.get('technology') as string
    const liveUrl = formData.get('liveUrl') as string
    const githubUrl = formData.get('githubUrl') as string

    const image = formData.get('image') as File | null
    const clientImage = formData.get('clientImage') as File | null

    console.log('Image:', image ? `File(${image.name}, ${image.size})` : 'null')
    console.log('ClientImage:', clientImage ? `File(${clientImage.name}, ${clientImage.size})` : 'null')

    const existingProject = await prisma.project.findUnique({
      where: { id }
    })

    if (!existingProject) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    const technology = technologyStr ? technologyStr.split(',').map(t => t.trim()).filter(Boolean) : existingProject.technology

    let imageUrl = existingProject.imageUrl
    let clientImageUrl = existingProject.clientImage

    // Upload project image
    if (image && typeof image === 'object' && 'size' in image && image.size > 0) {
      try {
        const bytes = await (image as File).arrayBuffer()
        const buffer = Buffer.from(bytes)
        imageUrl = await uploadToCloudinary(buffer, 'barozkhan/projects', (image as File).type || 'image/jpeg')
      } catch (uploadError: unknown) {
        const errMsg = uploadError instanceof Error ? uploadError.message : String(uploadError)
        console.error('Project image upload failed:', errMsg)
        return NextResponse.json({ error: 'Failed to upload project image', details: errMsg }, { status: 500 })
      }
    }

    // Upload client image
    if (clientImage && typeof clientImage === 'object' && 'size' in clientImage && clientImage.size > 0) {
      try {
        console.log('Uploading client image, size:', clientImage.size)
        const bytes = await (clientImage as File).arrayBuffer()
        const buffer = Buffer.from(bytes)
        clientImageUrl = await uploadToCloudinary(buffer, 'barozkhan/projects/clients', (clientImage as File).type || 'image/jpeg')
        console.log('Client image uploaded:', clientImageUrl)
      } catch (uploadError: unknown) {
        const errMsg = uploadError instanceof Error ? uploadError.message : String(uploadError)
        console.error('Client image upload failed:', errMsg)
        return NextResponse.json({ error: 'Failed to upload client image', details: errMsg }, { status: 500 })
      }
    }

    const orderVal = parseInt(formData.get('order') as string || String(existingProject.order || 0), 10)
    const featuredRaw = String(formData.get('featured') ?? String(existingProject.featured))
    const featured = featuredRaw === 'on' || featuredRaw === 'true' || featuredRaw === '1'
    const activeRaw = String(formData.get('active') ?? String(existingProject.active))
    const active = activeRaw === 'on' || activeRaw === 'true' || activeRaw === '1' || activeRaw === 'undefined'

    const project = await prisma.project.update({
      where: { id },
      data: {
        title,
        description,
        shortDescription: shortDescription || null,
        clientName: clientName || null,
        clientImage: clientImageUrl || null,
        category: category || existingProject.category,
        technology,
        imageUrl,
        liveUrl: liveUrl || null,
        githubUrl: githubUrl || null,
        featured,
        active,
        order: Number.isNaN(orderVal) ? existingProject.order : orderVal
      }
    })

    return NextResponse.json(project)
  } catch (error) {
    console.error('Error updating project:', error)
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: 'Failed to update project', details: message }, { status: 500 })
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
    await prisma.project.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Project deleted' })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 })
  }
}

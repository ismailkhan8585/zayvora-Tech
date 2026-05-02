import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { uploadToCloudinary } from '@/lib/cloudinary-upload'

export async function GET() {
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
    const image = formData.get('image') as File
    const clientImage = formData.get('clientImage') as File

    const technology = technologyStr ? technologyStr.split(',').map(t => t.trim()).filter(Boolean) : []

    let imageUrl = ''
    let clientImageUrl = ''

    // Upload project image
    if (image && image.size > 0) {
      try {
        const bytes = await image.arrayBuffer()
        const buffer = Buffer.from(bytes)
        imageUrl = await uploadToCloudinary(buffer, 'barozkhan/projects', image.type)
      } catch (uploadError: unknown) {
        const errMsg = uploadError instanceof Error ? uploadError.message : String(uploadError)
        console.error('Project image upload failed:', errMsg)
        return NextResponse.json({ error: 'Failed to upload project image', details: errMsg }, { status: 500 })
      }
    } else {
      return NextResponse.json({ error: 'Project image is required' }, { status: 400 })
    }

    // Upload client image (optional)
    if (clientImage && clientImage.size > 0) {
      try {
        const bytes = await clientImage.arrayBuffer()
        const buffer = Buffer.from(bytes)
        clientImageUrl = await uploadToCloudinary(buffer, 'barozkhan/projects/clients', clientImage.type)
      } catch (uploadError: unknown) {
        const errMsg = uploadError instanceof Error ? uploadError.message : String(uploadError)
        console.error('Client image upload failed:', errMsg)
        return NextResponse.json({ error: 'Failed to upload client image', details: errMsg }, { status: 500 })
      }
    }

    const orderVal = parseInt(formData.get('order') as string || '0', 10)
    const featured = formData.get('featured') === 'on' || formData.get('featured') === 'true'
    const active = formData.get('active') === 'on' || formData.get('active') === 'true' || formData.get('active') === undefined

    const project = await prisma.project.create({
      data: {
        title,
        description,
        shortDescription: shortDescription || null,
        clientName: clientName || null,
        clientImage: clientImageUrl || null,
        category: category || 'Web Development',
        technology,
        imageUrl,
        liveUrl: liveUrl || null,
        githubUrl: githubUrl || null,
        featured,
        active,
        order: Number.isNaN(orderVal) ? 0 : orderVal
      }
    })

    return NextResponse.json(project)
  } catch (error) {
    console.error('Error creating project:', error)
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: 'Failed to create project', details: message }, { status: 500 })
  }
}

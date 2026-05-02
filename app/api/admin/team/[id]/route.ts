import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth"
import { prisma } from '@/lib/prisma'
import { uploadToCloudinary } from '@/lib/cloudinary-upload'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    const member = await prisma.teamMember.findUnique({
      where: { id }
    })
    
    if (!member) {
      return NextResponse.json({ error: 'Team member not found' }, { status: 404 })
    }
    
    return NextResponse.json(member)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch team member' }, { status: 500 })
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
    const name = formData.get('name') as string
    const role = formData.get('role') as string
    const bio = formData.get('bio') as string
    const shortBio = formData.get('shortBio') as string
    const experience = formData.get('experience') as string
    const skillsStr = formData.get('skills') as string
    const phone = formData.get('phone') as string
    const whatsapp = formData.get('whatsapp') as string
    const linkedin = formData.get('linkedin') as string
    const portfolio = formData.get('portfolio') as string
    const github = formData.get('github') as string
    const twitter = formData.get('twitter') as string
    const email = formData.get('email') as string
    const facebook = formData.get('facebook') as string
    const active = formData.get('active') as string
    const orderStr = formData.get('order') as string
    const image = formData.get('image') as File
    const coverImage = formData.get('coverImage') as File

    // Validate required fields
    if (!name || !role) {
      return NextResponse.json({ error: 'Name and role are required' }, { status: 400 })
    }

    const existingMember = await prisma.teamMember.findUnique({
      where: { id }
    })

    if (!existingMember) {
      return NextResponse.json({ error: 'Team member not found' }, { status: 404 })
    }

    let imageUrl = existingMember.imageUrl
    let coverImageUrl = existingMember.coverImage

    // Upload new image if provided
    if (image && image.size > 0) {
      try {
        const bytes = await image.arrayBuffer()
        const buffer = Buffer.from(bytes)
        imageUrl = await uploadToCloudinary(buffer, 'barozkhan/team', image.type || 'image/png')
        console.log('Image updated successfully:', imageUrl)
      } catch (uploadError) {
        console.error('Cloudinary upload error:', uploadError)
        return NextResponse.json({ error: 'Failed to upload image' }, { status: 500 })
      }
    }

    // Upload new cover image if provided
    if (coverImage && coverImage.size > 0) {
      try {
        const bytes = await coverImage.arrayBuffer()
        const buffer = Buffer.from(bytes)
        coverImageUrl = await uploadToCloudinary(buffer, 'barozkhan/team/covers', coverImage.type || 'image/png')
        console.log('Cover image updated successfully:', coverImageUrl)
      } catch (uploadError) {
        console.error('Cloudinary cover upload error:', uploadError)
        return NextResponse.json({ error: 'Failed to upload cover image' }, { status: 500 })
      }
    }

    // Parse skills array from comma-separated string
    const skills = skillsStr ? skillsStr.split(',').map(s => s.trim()).filter(Boolean) : existingMember.skills

    const member = await prisma.teamMember.update({
      where: { id },
      data: {
        name,
        role,
        bio: bio || null,
        shortBio: shortBio || null,
        experience: experience || null,
        skills,
        phone: phone || null,
        whatsapp: whatsapp || null,
        linkedin: linkedin || null,
        portfolio: portfolio || null,
        github: github || null,
        twitter: twitter || null,
        facebook: facebook || null,
        email: email || null,
        imageUrl,
        coverImage: coverImageUrl || null,
        active: active === 'true',
        order: orderStr ? parseInt(orderStr) : 0
      }
    })

    return NextResponse.json(member)
  } catch (error) {
    console.error('Error updating team member:', error)
    return NextResponse.json({ error: 'Failed to update team member' }, { status: 500 })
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
    await prisma.teamMember.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Team member deleted' })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete team member' }, { status: 500 })
  }
}

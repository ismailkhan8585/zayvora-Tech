import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth"
import { prisma } from '@/lib/prisma'
import { uploadToCloudinary } from '@/lib/cloudinary-upload'

export async function GET() {
  try {
    const members = await prisma.teamMember.findMany({
      orderBy: { order: 'asc' }
    })
    return NextResponse.json(members)
  } catch (error) {
    console.error('Team GET Error:', error)
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: 'Failed to fetch team members', details: errorMessage }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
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
    const facebook = formData.get('facebook') as string
    const email = formData.get('email') as string
    const image = formData.get('image') as File

    // Parse skills array from comma-separated string
    const skills = skillsStr ? skillsStr.split(',').map(s => s.trim()).filter(Boolean) : []

    let imageUrl = ''
    
    if (image && image.size > 0) {
      try {
        const bytes = await image.arrayBuffer()
        const buffer = Buffer.from(bytes)
        imageUrl = await uploadToCloudinary(buffer, 'barozkhan/team', image.type || 'image/png')
        console.log('Image uploaded successfully:', imageUrl)
      } catch (uploadError) {
        console.error('Cloudinary upload error:', uploadError)
        throw uploadError
      }
    } else {
      console.log('No image provided or image is empty')
    }

    const member = await prisma.teamMember.create({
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
        coverImage: '',
        active: true,
        order: 0
      }
    })

    return NextResponse.json(member)
  } catch (error) {
    console.error('Error creating team member:', error)
    return NextResponse.json({ error: 'Failed to create team member' }, { status: 500 })
  }
}

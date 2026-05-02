import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { uploadToCloudinary } from '@/lib/cloudinary-upload'

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    console.log('File buffer size:', buffer.length)

    console.log('Uploading to Cloudinary...')

    const url = await uploadToCloudinary(buffer, 'zayvora', file.type || 'image/png')

    console.log('Upload successful:', url)
    return NextResponse.json({ url })
  } catch (error: any) {
    console.error('Error uploading image:', error)
    console.error('Error details:', JSON.stringify(error))
    const errorMsg = error?.message || error?.error?.message || JSON.stringify(error) || 'Unknown error'
    return NextResponse.json({ error: 'Failed to upload image', details: errorMsg }, { status: 500 })
  }
}

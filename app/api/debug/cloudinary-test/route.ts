import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { uploadToCloudinary } from '@/lib/cloudinary-upload'

export async function POST() {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const results: Record<string, any> = {}

  results.credentials = {
    cloud_name: !!process.env.CLOUDINARY_CLOUD_NAME,
    api_key: !!process.env.CLOUDINARY_API_KEY,
    api_secret: !!process.env.CLOUDINARY_API_SECRET,
  }

  // Test upload with a tiny 1x1 red pixel PNG
  const tinyPng = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIA8VD2jwAAAABJRU5ErkJggg==',
    'base64'
  )

  try {
    const url = await uploadToCloudinary(tinyPng, 'zayvora/test', 'image/png')
    results.upload = { success: true, url }
  } catch (error: unknown) {
    results.upload = {
      success: false,
      message: error instanceof Error ? error.message : String(error),
    }
  }

  return NextResponse.json(results)
}

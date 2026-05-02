import { NextResponse } from 'next/server'

export async function GET() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME
  const apiKey = process.env.CLOUDINARY_API_KEY
  const apiSecret = process.env.CLOUDINARY_API_SECRET
  
  return NextResponse.json({
    cloudinary: {
      configured: !!(cloudName && apiKey && apiSecret),
      cloud_name: cloudName ? `${cloudName.substring(0, 3)}***` : null,
      api_key: apiKey ? `${apiKey.substring(0, 4)}***` : null,
      api_secret_set: !!apiSecret,
    },
    nodeEnv: process.env.NODE_ENV,
  })
}

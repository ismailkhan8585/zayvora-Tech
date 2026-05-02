import crypto from 'crypto'

export async function uploadToCloudinary(
  buffer: Buffer,
  folder: string,
  fileType: string = 'image/jpeg'
): Promise<string> {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME
  const apiKey = process.env.CLOUDINARY_API_KEY
  const apiSecret = process.env.CLOUDINARY_API_SECRET

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error('Cloudinary credentials not configured')
  }

  if (!buffer || buffer.length === 0) {
    throw new Error('Empty buffer provided for upload')
  }

  console.log(`[cloudinary] folder=${folder} size=${buffer.length} type=${fileType}`)

  const base64Data = `data:${fileType};base64,${buffer.toString('base64')}`
  const timestamp = Math.round(Date.now() / 1000)

  const paramsToSign = `folder=${folder}&timestamp=${timestamp}`
  const signature = crypto.createHash('sha1').update(paramsToSign + apiSecret).digest('hex')

  const formData = new FormData()
  formData.append('file', base64Data)
  formData.append('folder', folder)
  formData.append('api_key', apiKey)
  formData.append('timestamp', String(timestamp))
  formData.append('signature', signature)

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 60000)

  try {
    const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: 'POST',
      body: formData,
      signal: controller.signal,
    })

    clearTimeout(timeout)
    const result = await response.json()

    if (!response.ok) {
      const errMsg = result?.error?.message || `Upload failed with status ${response.status}`
      console.error('[cloudinary] Failed:', errMsg)
      throw new Error(errMsg)
    }

    console.log('[cloudinary] Success:', result.secure_url)
    return result.secure_url
  } catch (error: unknown) {
    clearTimeout(timeout)
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Cloudinary upload timed out after 60 seconds')
    }
    throw error
  }
}

function normalizeEnv(value?: string) {
  if (!value) return ''
  return value.trim().replace(/^"?(.*?)"?$/s, '$1')
}

export async function uploadImage(file: File, folder: string = 'zayvora'): Promise<string> {
  const cloudName = normalizeEnv(process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME) || 'dtrc2bpvq'
  const uploadPreset = normalizeEnv(process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET)

  if (!uploadPreset) {
    throw new Error(
      'NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET is not configured. Set your unsigned Cloudinary upload preset name in .env.'
    )
  }

  const formData = new FormData()
  formData.append('file', file)
  formData.append('upload_preset', uploadPreset)
  formData.append('folder', folder)

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    const error = await response.json()
    const message = error.error?.message || 'Upload failed'
    throw new Error(`${message} (preset=${uploadPreset}, cloud=${cloudName})`)
  }

  const result = await response.json()
  return result.secure_url
}
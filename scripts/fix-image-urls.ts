import { prisma } from '../lib/prisma'

async function fixImageUrls() {
  try {
    console.log('Fixing image URLs...')

    // Update hero slides with incorrect paths
    const heroSlides = await prisma.heroSlide.findMany({
      where: {
        imageUrl: {
          startsWith: '/public/'
        }
      }
    })

    for (const slide of heroSlides) {
      const correctedUrl = slide.imageUrl.replace('/public/', '/')
      await prisma.heroSlide.update({
        where: { id: slide.id },
        data: { imageUrl: correctedUrl }
      })
      console.log(`Updated hero slide ${slide.id}: ${slide.imageUrl} -> ${correctedUrl}`)
    }

    // Update services with incorrect paths
    const services = await prisma.service.findMany({
      where: {
        imageUrl: {
          startsWith: '/public/'
        }
      }
    })

    for (const service of services) {
      if (!service.imageUrl) continue
      const correctedUrl = service.imageUrl.replace('/public/', '/')
      await prisma.service.update({
        where: { id: service.id },
        data: { imageUrl: correctedUrl }
      })
      console.log(`Updated service ${service.id}: ${service.imageUrl} -> ${correctedUrl}`)
    }

    console.log('Image URLs fixed successfully!')
  } catch (error) {
    console.error('Error fixing image URLs:', error)
  } finally {
    await prisma.$disconnect()
  }
}

fixImageUrls()
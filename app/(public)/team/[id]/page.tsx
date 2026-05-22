import { prisma } from '@/lib/prisma'
import ServiceCard from '@/components/home/ServiceCard'
import HeroNew from '@/components/home/HeroNew'
import Link from 'next/link'

export const revalidate = 60

export default async function ServicesPage() {
  let displayServices: any[] = []

  try {
    displayServices = await prisma.service.findMany({ where: { active: true }, orderBy: { order: 'asc' } })

    return (
      <main className="min-h-screen w-full overflow-x-hidden">
        {/* Hero Section */}
        <HeroNew />

        <section className="py-20 bg-[#f8fafc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {displayServices.length === 0 ? (
              <div className="bg-white rounded-xl shadow p-12 text-center">
                <i className="fas fa-inbox text-4xl text-gray-400 mb-4"></i>
                <p className="text-gray-600 text-lg">No services available yet. Please check back soon.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayServices.map((s) => (
                  <ServiceCard key={s.id} service={s} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    )
  } catch (error) {
    console.error('Error loading services page:', error)
    return (
      <main className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center px-4">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Error Loading Services</h1>
          <p className="text-gray-600">Please check your database connection and try again.</p>
        </div>
      </main>
    )
  }
}


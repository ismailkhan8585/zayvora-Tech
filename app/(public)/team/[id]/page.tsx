import { prisma } from '@/lib/prisma'
import ServiceCard from '@/components/home/ServiceCard'
import HeroNew from '@/components/home/HeroNew'
import Link from 'next/link' 

export const dynamic = 'force-dynamic'

// Default IT services
const defaultServices = [
  {
    id: '1',
    title: 'Web Development',
    description: 'Custom websites and web applications built with modern technologies. We create responsive, scalable, and secure web solutions tailored to your business needs.',
    shortDescription: 'Custom websites & web apps',
    icon: 'fa-code',
    features: ['Custom Websites', 'Web Applications', 'E-commerce Solutions', 'CMS Development']
  },
  {
    id: '2',
    title: 'App Development',
    description: 'Native and cross-platform mobile applications for iOS and Android. We build user-friendly apps that engage your customers and streamline business operations.',
    shortDescription: 'iOS & Android apps',
    icon: 'fa-mobile-alt',
    features: ['iOS Development', 'Android Development', 'Cross-platform Apps', 'App Maintenance']
  },
  {
    id: '3',
    title: 'UI/UX Design',
    description: 'User-centered design that creates seamless digital experiences. Our design team crafts intuitive interfaces that delight users and drive engagement.',
    shortDescription: 'User-centered design',
    icon: 'fa-paint-brush',
    features: ['UI Design', 'UX Research', 'Wireframing', 'Prototyping']
  },
  {
    id: '4',
    title: 'Cloud Solutions',
    description: 'Cloud migration, infrastructure setup, and management services. We help businesses leverage the power of cloud computing for scalability and cost-efficiency.',
    shortDescription: 'Cloud computing services',
    icon: 'fa-cloud',
    features: ['Cloud Migration', 'AWS/Azure/GCP', 'Cloud Security', 'DevOps']
  },
  {
    id: '5',
    title: 'IT Consulting',
    description: 'Strategic technology advice and digital transformation consulting. We help businesses identify opportunities and implement effective IT solutions.',
    shortDescription: 'Strategic tech advice',
    icon: 'fa-lightbulb',
    features: ['Digital Strategy', 'Technology Audit', 'Process Automation', 'IT Roadmapping']
  },
  {
    id: '6',
    title: 'Software Maintenance',
    description: 'Ongoing support and maintenance for your software applications. We ensure your systems remain secure, updated, and performing optimally.',
    shortDescription: 'Ongoing support & updates',
    icon: 'fa-tools',
    features: ['Bug Fixes', 'Security Updates', 'Performance Optimization', 'Feature Enhancements']
  },
]

export default async function ServicesPage() {
  let displayServices = defaultServices

  try {
    const services = await prisma.service.findMany({ where: { active: true }, orderBy: { order: 'asc' } })
    
    // Use default services if none in database
    if (services && services.length > 0) {
      displayServices = services as any
    }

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


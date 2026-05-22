import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export const revalidate = 60

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  try {
    const service = await prisma.service.findUnique({
      where: { id },
      select: { title: true, description: true },
    })
    if (!service) {
      return {
        title: 'Service | Zayvora Tech',
        description: 'Explore digital growth services from Zayvora Tech.',
      }
    }
    const desc =
      service.description?.replace(/\s+/g, ' ').trim().slice(0, 155) ||
      `${service.title} — delivered by Pakistan’s full-service digital growth partner, Zayvora Tech.`
    return {
      title: `${service.title} | Zayvora Tech`,
      description: desc,
      openGraph: {
        title: `${service.title} | Zayvora Tech`,
        description: desc,
        url: `https://www.zayvoratech.com/services/${id}`,
        siteName: 'Zayvora Tech',
        locale: 'en_US',
        type: 'website',
      },
    }
  } catch {
    return { title: 'Services | Zayvora Tech' }
  }
}

export default async function ServiceDetailPage({ params }: Props) {
  const { id } = await params
  
  try {
    // Fetch the main service by ID
    const service = await prisma.service.findUnique({
      where: { id },
      include: {
        childServices: {
          where: { active: true },
          orderBy: { order: 'asc' }
        }
      }
    })

    if (!service) {
      notFound()
    }

    // Fetch related services (same category - services are not categorized, so we'll just show other active services)
    const relatedServices = await prisma.service.findMany({
      where: {
        id: { not: id },
        active: true
      },
      take: 3,
      orderBy: { order: 'asc' }
    })

    return (
      <main className="min-h-screen w-full overflow-x-hidden">
        {/* Hero Section - Enhanced */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            {/* Grid Overlay */}
            <div className="absolute inset-0 z-10 bg-white/20"
              style={{
                backgroundImage: `linear-gradient(rgba(13, 27, 62, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(13, 27, 62, 0.08) 1px, transparent 1px)`,
                backgroundSize: '50px 50px'
              }}
            />
            {service.imageUrl && (
              <Image
                src={service.imageUrl}
                alt={service.title}
                fill
                className="object-cover scale-105"
                priority
              />
            )}
            {/* Enhanced Gradient Overlay - Better contrast */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e]/85 via-[#16213e]/80 to-[#0f3460]/75 z-10" />
          </div>

          {/* Hero Content */}
          <div className="relative z-20 max-w-7xl mx-auto px-6 w-full text-center py-20">
            <div className="max-w-5xl mx-auto flex flex-col gap-6 md:gap-8">
              {/* Icon/Category Badge - Enhanced */}
              <div className="inline-flex justify-center">
                <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl bg-gradient-to-br from-[#b5cc00]/30 to-[#8C52FF]/20 backdrop-blur-xl border border-[#b5cc00]/40 flex items-center justify-center shadow-2xl">
                  <i className={`fas ${service.icon} text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-[#b5cc00] to-[#8C52FF]`}></i>
                </div>
              </div>
               
              {/* Service Title - Improved typography */}
              <div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight text-white drop-shadow-2xl tracking-tight">
                  {service.title}
                </h1>
                <div className="h-1 w-24 bg-gradient-to-r from-[#b5cc00] to-[#8C52FF] rounded-full mx-auto mt-6"></div>
              </div>
               
              {/* Short Description - Better spacing */}
              {service.shortDescription && (
                <p className="text-lg md:text-xl text-white/95 max-w-3xl mx-auto drop-shadow-lg font-light leading-relaxed">
                  {service.shortDescription}
                </p>
              )}
               
              {/* Features as Tags - Improved styling */}
              {service.features && service.features.length > 0 && (
                <div className="flex flex-wrap justify-center gap-3 mt-2">
                  {service.features.slice(0, 6).map((feature, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-white/10 backdrop-blur-lg text-[#b5cc00] text-sm font-semibold rounded-full border border-[#b5cc00]/50 hover:bg-[#b5cc00]/20 hover:border-[#b5cc00]/80 transition-all duration-300 shadow-lg"
                    >
                      <i className="fas fa-check mr-2"></i>
                      {feature}
                    </span>
                  ))}
                </div>
              )}
               
              {/* CTA Buttons - Enhanced */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-6 md:pt-8">
                <Link
                  href="/contact"
                  className="group relative px-8 py-3.5 md:px-10 md:py-4 bg-gradient-to-r from-[#8C52FF] to-[#AB80FF] text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#8C52FF]/40 hover:-translate-y-1 transform shadow-lg flex items-center gap-2.5 w-full sm:w-auto justify-center"
                >
                  <i className="fas fa-envelope text-lg"></i>
                  <span>Get Free Strategy Call</span>
                  <i className="fas fa-arrow-right ml-1 group-hover:translate-x-1 transition-transform"></i>
                </Link>
                <Link
                  href="/projects"
                  className="group px-8 py-3.5 md:px-10 md:py-4 bg-white/10 backdrop-blur-md border border-white/40 text-white font-semibold rounded-xl hover:bg-white/20 hover:border-white/60 transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1 flex items-center gap-2.5 w-full sm:w-auto justify-center"
                >
                  <i className="fas fa-briefcase text-lg"></i>
                  <span>View Projects</span>
                  <i className="fas fa-arrow-right ml-1 group-hover:translate-x-1 transition-transform"></i>
                </Link>
              </div>
            </div>
          </div>

          {/* Enhanced Scroll Indicator */}
          <div className="absolute bottom-12 left-0 right-0 flex justify-center z-30">
            <div className="flex flex-col items-center gap-3 text-white/70 animate-bounce">
              <span className="text-xs tracking-widest font-bold uppercase">Scroll to explore</span>
              <svg className="w-6 h-6 text-[#b5cc00] animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </section>

        {/* Service Details Section - Enhanced */}
        <section className="py-20 bg-gradient-to-b from-white via-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
              {/* Main Content - Description */}
              <div className="lg:col-span-2">
                <div className="mb-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                    <span className="inline-block w-1.5 h-10 bg-gradient-to-b from-[#b5cc00] to-[#8C52FF] rounded-full"></span>
                    About This Service
                  </h2>
                  <p className="text-gray-500 text-lg">Discover what makes this service exceptional</p>
                </div>
                <div className="space-y-6">
                  <div className="prose prose-lg max-w-none">
                    <p className="whitespace-pre-wrap text-gray-700 leading-relaxed text-base md:text-lg">{service.description}</p>
                  </div>
                </div>
              </div>
               
              {/* Sidebar - Service Info - Enhanced */}
              <div className="lg:col-span-1">
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 sticky top-24 border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <i className="fas fa-info-circle text-[#7b2fbe]"></i>
                    Service Details
                  </h3>
                   
                  <div className="space-y-6">
                    {/* Icon */}
                    <div className="pb-6 border-b border-gray-300">
                      <span className="text-xs font-semibold text-gray-500 block mb-3 uppercase tracking-widest">Service Type</span>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#7b2fbe]/20 to-[#8C52FF]/20 flex items-center justify-center">
                          <i className={`fas ${service.icon} text-lg text-[#7b2fbe]`}></i>
                        </div>
                        <span className="text-gray-900 font-semibold">{service.title}</span>
                      </div>
                    </div>
                     
                    {/* Features Count */}
                    <div className="pb-6 border-b border-gray-300">
                      <span className="text-xs font-semibold text-gray-500 block mb-3 uppercase tracking-widest">Key Features</span>
                      <div className="flex items-center gap-2">
                        <span className="text-3xl font-bold text-[#b5cc00]">{service.features?.length || 0}</span>
                        <span className="text-gray-600 font-medium">included</span>
                      </div>
                    </div>
                     
                    {/* Child Services Count */}
                    {service.childServices && service.childServices.length > 0 && (
                      <div>
                        <span className="text-xs font-semibold text-gray-500 block mb-3 uppercase tracking-widest">Sub-services</span>
                        <div className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#b5cc00]/20 to-[#8C52FF]/20 text-gray-900 font-semibold rounded-lg border border-[#b5cc00]/40">
                          <i className="fas fa-layer-group text-[#b5cc00]"></i>
                          <span>{service.childServices.length} Available</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Child Services Section - Enhanced */}
        {service.childServices && service.childServices.length > 0 && (
          <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-12 text-center">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#b5cc00] to-[#8C52FF]">{service.title} Solutions</span>
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                  Explore our specialized {service.title.toLowerCase()} offerings tailored to your needs
                </p>
              </div>
               
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {service.childServices.map((child, index) => (
                  <div 
                    key={child.id}
                    className="group h-full bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 flex flex-col"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Image Container */}
                    {child.imageUrl && (
                      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-[#7b2fbe]/10 to-[#b5cc00]/10">
                        <Image
                          src={child.imageUrl}
                          alt={child.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-125"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>
                    )}
                     
                    {/* Content */}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900 text-xl mb-2 group-hover:text-[#7b2fbe] transition-colors">{child.name}</h3>
                          {child.shortDescription && (
                            <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">{child.shortDescription}</p>
                          )}
                        </div>
                        {child.icon && (
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7b2fbe]/20 to-[#8C52FF]/20 flex items-center justify-center ml-3 flex-shrink-0 group-hover:from-[#7b2fbe]/40 group-hover:to-[#8C52FF]/40 transition-all">
                            <i className={`fas ${child.icon} text-lg text-[#7b2fbe]`}></i>
                          </div>
                        )}
                      </div>
                       
                      {/* Price and Duration */}
                      {(child.price || child.duration) && (
                        <div className="flex gap-4 mb-4 text-sm pb-4 border-b border-gray-200">
                          {child.price && (
                            <span className="inline-flex items-center gap-2 text-green-600 font-semibold">
                              <i className="fas fa-tag"></i>
                              {child.price}
                            </span>
                          )}
                          {child.duration && (
                            <span className="inline-flex items-center gap-2 text-blue-600 font-semibold">
                              <i className="fas fa-clock"></i>
                              {child.duration}
                            </span>
                          )}
                        </div>
                      )}
                       
                      {/* Technologies */}
                      {child.technologies && child.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-6">
                          {child.technologies.slice(0, 3).map((tech, index) => (
                            <span 
                              key={index} 
                              className="text-xs px-3 py-1.5 bg-gradient-to-r from-[#b5cc00]/10 to-[#8C52FF]/10 text-gray-700 rounded-full font-medium border border-[#b5cc00]/20"
                            >
                              {tech}
                            </span>
                          ))}
                          {child.technologies.length > 3 && (
                            <span className="text-xs px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full font-medium">
                              +{child.technologies.length - 3}
                            </span>
                          )}
                        </div>
                      )}
                       
                      {/* View Details Button */}
                      <Link
                        href={`/services/${id}/children/${child.id}`}
                        className="mt-auto w-full px-4 py-3 bg-gradient-to-r from-[#7b2fbe] to-[#8C52FF] hover:from-[#6b25a3] hover:to-[#7b42e5] text-white rounded-lg transition-all duration-300 text-sm font-semibold text-center group/btn flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                      >
                        <span>Learn More</span>
                        <i className="fas fa-arrow-right group-hover/btn:translate-x-1 transition-transform"></i>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Related Services Section - Enhanced */}
        {relatedServices.length > 0 && (
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-12 text-center">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  You might also be interested in
                </h2>
                <div className="flex justify-center gap-2">
                  <div className="h-1 w-12 bg-gradient-to-r from-[#b5cc00] to-[#8C52FF] rounded-full"></div>
                </div>
              </div>
               
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedServices.map((relatedService, index) => (
                  <Link 
                    key={relatedService.id} 
                    href={`/services/${relatedService.id}`}
                    className="group block h-full"
                  >
                    <div className="h-full bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 flex flex-col"
                      style={{ animationDelay: `${index * 100}ms` }}>
                      {/* Service Icon/Image */}
                      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-[#0D1B3E] to-[#1E6FD9]">
                        {relatedService.imageUrl ? (
                          <Image
                            src={relatedService.imageUrl}
                            alt={relatedService.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-125"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <i className={`fas ${relatedService.icon} text-6xl text-white/30 group-hover:text-white/50 transition-colors`}></i>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent group-hover:from-black/70 transition-all duration-300"></div>
                      </div>
                       
                      {/* Service Info */}
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#7b2fbe] transition-colors duration-300">
                            {relatedService.title}
                          </h3>
                          {relatedService.shortDescription && (
                            <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                              {relatedService.shortDescription}
                            </p>
                          )}
                        </div>
                        
                        {/* CTA */}
                        <div className="mt-4 inline-flex items-center gap-2 text-[#7b2fbe] font-semibold text-sm group-hover:gap-3 transition-all">
                          <span>Explore Service</span>
                          <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Back to Services - Enhanced */}
        <section className="py-16 bg-gradient-to-r from-gray-50 via-white to-gray-50 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-gray-600 mb-6 text-lg">Ready to get started?</p>
            <Link
              href="/services"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white font-semibold rounded-xl hover:from-gray-800 hover:to-gray-700 transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1 shadow-lg"
            >
              <i className="fas fa-arrow-left mr-3"></i>
              View All Services
              <i className="fas fa-chevron-right ml-3 opacity-60"></i>
            </Link>
          </div>
        </section>
      </main>
    )
  } catch (error) {
    console.error('Error fetching service:', error)
    
    return (
      <main className="min-h-screen w-full overflow-x-hidden flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center px-4 py-12">
          <div className="mb-6 inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-100">
            <i className="fas fa-exclamation-triangle text-4xl text-red-500"></i>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Oops! Something Went Wrong</h2>
          <p className="text-gray-600 mb-8 text-lg max-w-md mx-auto">We encountered an error loading this service. Please try again later or browse our other services.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-gradient-to-r from-[#b5cc00] to-[#a3b800] text-gray-900 font-semibold rounded-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
            >
              <i className="fas fa-arrow-left mr-2"></i>
              Back to Services
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
            >
              <i className="fas fa-home mr-2"></i>
              Go to Home
            </Link>
          </div>
        </div>
      </main>
    )
  }
}

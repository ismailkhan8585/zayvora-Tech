import { prisma } from '@/lib/prisma'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ id: string }>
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
        {/* Hero Section - Same as Project Detail */}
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
                unoptimized
              />
            )}
            {/* Gradient Overlay - Purple tint */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#3a324a]/80 via-[#3a324a]/70 to-[#AB80FF]/10 z-10" />
          </div>

          {/* Hero Content */}
          <div className="relative z-20 max-w-7xl mx-auto px-6 w-full text-center">
            <div className="max-w-4xl mx-auto flex flex-col gap-8">
              {/* Icon/Category Badge */}
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-xl bg-white/10 flex items-center justify-center mx-auto">
                <i className={`fas ${service.icon} text-4xl md:text-5xl text-[#b5cc00]`}></i>
              </div>
               
              {/* Service Title */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-white drop-shadow-lg">
                {service.title}
              </h1>
               
              {/* Short Description */}
              {service.shortDescription && (
                <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto drop-shadow-md font-medium">
                  {service.shortDescription}
                </p>
              )}
               
              {/* Features as Tags */}
              {service.features && service.features.length > 0 && (
                <div className="flex flex-wrap justify-center gap-2">
                  {service.features.slice(0, 6).map((feature, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-[#b5cc00]/20 backdrop-blur-md text-[#b5cc00] text-sm font-medium rounded-full border border-[#b5cc00]/30"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              )}
               
              {/* CTA Buttons */}
              <div className="flex flex-row items-center justify-center gap-2 sm:gap-3 pt-4">
                <Link
                  href="/contact"
                  className="bg-gradient-to-r from-[#8C52FF] to-[#AB80FF] text-white px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 rounded-lg font-semibold text-xs sm:text-sm md:text-base shadow-lg hover:shadow-xl hover:shadow-[#8C52FF]/30 hover:scale-105 transition-all flex items-center gap-1.5 sm:gap-2"
                >
                  <i className="fas fa-envelope mr-1.5 sm:mr-2"></i>
                  Get Quote
                </Link>
                <Link
                  href="/projects"
                  className="bg-white/10 backdrop-blur-sm border border-white/30 text-white px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 rounded-lg font-semibold text-xs sm:text-sm md:text-base hover:bg-white/20 transition-all flex items-center gap-1.5 sm:gap-2"
                >
                  <i className="fas fa-eye mr-1.5 sm:mr-2"></i>
                  View Projects
                </Link>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-0 right-0 flex justify-center z-30">
            <div className="flex flex-col items-center gap-2 text-white/60 animate-bounce">
              <span className="text-xs tracking-widest font-semibold">SCROLL</span>
              <div className="w-px h-8 sm:h-10 bg-gradient-to-b from-white/60 to-transparent" />
            </div>
          </div>
        </section>

        {/* Service Details Section */}
        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Main Content - Description */}
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">About This Service</h2>
                <div className="prose prose-lg max-w-none text-gray-600">
                  <p className="whitespace-pre-wrap text-gray-600">{service.description}</p>
                </div>
              </div>
               
              {/* Sidebar - Service Info */}
              <div className="lg:col-span-1">
                <div className="bg-gray-50 rounded-xl p-6 sticky top-24">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Service Details</h3>
                   
                  <div className="space-y-4">
                    {/* Icon */}
                    <div>
                      <span className="text-sm text-gray-400 block mb-1">Service Type</span>
                      <div className="flex items-center gap-2">
                        <i className={`fas ${service.icon} text-[#7b2fbe]`}></i>
                        <span className="text-gray-700 font-medium">{service.title}</span>
                      </div>
                    </div>
                     
                    {/* Features Count */}
                    <div>
                      <span className="text-sm text-gray-400 block mb-1">Key Features</span>
                      <span className="text-gray-700 font-medium">{service.features?.length || 0} included</span>
                    </div>
                     
                    {/* Child Services Count */}
                    {service.childServices && service.childServices.length > 0 && (
                      <div>
                        <span className="text-sm text-gray-400 block mb-1">Sub-services</span>
                        <span className="inline-flex items-center px-3 py-1 bg-[#b5cc00]/20 text-[#b5cc00] text-sm font-medium rounded-full">
                          <i className="fas fa-layer-group mr-2"></i>
                          {service.childServices.length} Available
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Child Services Section */}
        {service.childServices && service.childServices.length > 0 && (
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">
                Our {service.title} Solutions
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-center mb-12">
                Explore our specialized {service.title.toLowerCase()} offerings tailored to your needs
              </p>
               
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {service.childServices.map((child) => (
                  <div 
                    key={child.id}
                    className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
                  >
                    {/* Image */}
                    {child.imageUrl && (
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={child.imageUrl}
                          alt={child.name}
                          fill
                          className="object-cover transition-transform duration-500 hover:scale-110"
                          unoptimized
                        />
                        <div className="absolute inset-0 bg-black/30"></div>
                      </div>
                    )}
                     
                    {/* Content */}
                    <div className="p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-800 text-lg mb-2">{child.name}</h3>
                          {child.shortDescription && (
                            <p className="text-gray-500 text-sm line-clamp-2">{child.shortDescription}</p>
                          )}
                        </div>
                        {child.icon && (
                          <div className="w-10 h-10 rounded-lg bg-[#7b2fbe]/10 flex items-center justify-center ml-3 flex-shrink-0">
                            <i className={`fas ${child.icon} text-lg text-[#7b2fbe]`}></i>
                          </div>
                        )}
                      </div>
                       
                      {/* Price and Duration */}
                      {(child.price || child.duration) && (
                        <div className="flex gap-4 mb-4 text-sm">
                          {child.price && (
                            <span className="text-green-600 font-semibold">
                              <i className="fas fa-tag mr-1"></i>
                              {child.price}
                            </span>
                          )}
                          {child.duration && (
                            <span className="text-blue-600 font-semibold">
                              <i className="fas fa-clock mr-1"></i>
                              {child.duration}
                            </span>
                          )}
                        </div>
                      )}
                       
                      {/* Technologies */}
                      {child.technologies && child.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-4">
                          {child.technologies.slice(0, 4).map((tech, index) => (
                            <span 
                              key={index} 
                              className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded"
                            >
                              {tech}
                            </span>
                          ))}
                          {child.technologies.length > 4 && (
                            <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                              +{child.technologies.length - 4}
                            </span>
                          )}
                        </div>
                      )}
                       
                      {/* View Details Button */}
                      <Link
                        href={`/services/${id}/children/${child.id}`}
                        className="block w-full mt-2 px-4 py-2 bg-[#7b2fbe] hover:bg-[#6b25a3] text-white rounded-lg transition text-sm font-medium text-center"
                      >
                        Learn More
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Related Services Section */}
        {relatedServices.length > 0 && (
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
                Related <span className="text-[#b5cc00]">Services</span>
              </h2>
               
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedServices.map((relatedService) => (
                  <Link 
                    key={relatedService.id} 
                    href={`/services/${relatedService.id}`}
                    className="group block"
                  >
                    <div className="bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                      {/* Service Icon/Image */}
                      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-[#0D1B3E] to-[#1E6FD9]">
                        {relatedService.imageUrl ? (
                          <Image
                            src={relatedService.imageUrl}
                            alt={relatedService.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                            unoptimized
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <i className={`fas ${relatedService.icon} text-5xl text-white/50`}></i>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors"></div>
                      </div>
                       
                      {/* Service Info */}
                      <div className="p-5">
                        <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-[#b5cc00] transition-colors">
                          {relatedService.title}
                        </h3>
                        {relatedService.shortDescription && (
                          <p className="text-sm text-gray-500 line-clamp-2">
                            {relatedService.shortDescription}
                          </p>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Back to Services */}
        <section className="py-12 bg-gray-50 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Link
              href="/services"
              className="inline-flex items-center px-6 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors"
            >
              <i className="fas fa-arrow-left mr-2"></i>
              View All Services
            </Link>
          </div>
        </section>
      </main>
    )
  } catch (error) {
    console.error('Error fetching service:', error)
    
    return (
      <main className="min-h-screen w-full overflow-x-hidden flex items-center justify-center">
        <div className="text-center px-4">
          <i className="fas fa-exclamation-circle text-5xl text-red-400 mb-4"></i>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Service</h2>
          <p className="text-gray-600 mb-6">Something went wrong. Please try again later.</p>
          <Link
            href="/services"
            className="inline-flex items-center px-6 py-3 bg-[#b5cc00] text-black font-medium rounded-lg hover:bg-[#a3b800] transition-colors"
          >
            <i className="fas fa-arrow-left mr-2"></i>
            Back to Services
          </Link>
        </div>
      </main>
    )
  }
}

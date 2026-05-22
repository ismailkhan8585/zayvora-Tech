'use client'

import { useState } from 'react'
import { ChevronRight } from 'lucide-react'

interface Service {
  id: string
  title: string
  description: string
  shortDescription?: string
  imageUrl?: string | null
  features?: string[] | null
  childServices?: {
    id: string
    name: string
    shortDescription?: string | null
  }[] | null
}

interface ServiceCardProps {
  service: Service
  index?: number
}

export default function ServiceCard({
  service,
  index = 0,
}: ServiceCardProps) {
  const [hovered, setHovered] = useState(false)

  const shortDesc =
    service.shortDescription ||
    (service.description?.length > 120
      ? `${service.description.slice(0, 120)}...`
      : service.description)

  const handleLearnMore = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    e.stopPropagation()
    // Navigate to service detail page
    window.location.href = `/services/${service.id}`
  }

  const handleContactScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    e.stopPropagation()
    
    // Scroll to contact section if present, otherwise navigate to the contact page
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
      return
    }

    window.location.href = '/contact'
  }

  return (
    <article
      onClick={() => (window.location.href = `/services/${service.id}`)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          window.location.href = `/services/${service.id}`
        }
      }}
      tabIndex={0}
      role="button"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="
        relative group h-full overflow-hidden rounded-2xl
        bg-white border border-gray-200/80
        cursor-pointer
        transition-all duration-400 ease-out
        hover:border-[#8C52FF]/30
        hover:shadow-xl hover:shadow-[#8C52FF]/10
        animate-in fade-in slide-in-from-bottom-4
      "
      style={{
        animationDelay: `${index * 100}ms`,
      }}
    >
      {/* Background Image Container */}
      <div className="relative h-40 sm:h-48 overflow-hidden bg-gradient-to-br from-[#8C52FF]/5 to-[#B5CC00]/5">
        {service.imageUrl && (
          <div
            className={`
              absolute inset-0 bg-cover bg-center
              transition-transform duration-500 ease-out
              ${hovered ? 'scale-105' : 'scale-100'}
            `}
            style={{
              backgroundImage: `url(${service.imageUrl})`,
              backgroundPosition: 'center',
              backgroundSize: 'cover',
            }}
          />
        )}
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent" />
      </div>

      {/* Content Section */}
      <div className="p-5 sm:p-6 flex flex-col h-[calc(100%-10rem)] sm:h-[calc(100%-12rem)]">
        
        {/* Title */}
        <h3 className="
          text-base sm:text-lg font-bold text-gray-900
          leading-snug mb-2
          line-clamp-2 group-hover:text-[#8C52FF] transition-colors
        ">
          {service.title}
        </h3>

        {/* Description */}
        <p className="
          text-sm text-gray-600 leading-relaxed mb-4
          line-clamp-2 flex-shrink-0
        ">
          {shortDesc}
        </p>

        {/* Features - Compact */}
        {service.features && service.features.length > 0 && (
          <div className="mb-4 flex-shrink-0">
            <ul className="space-y-1">
              {service.features.slice(0, 2).map((feature, idx) => (
                <li
                  key={idx}
                  className="flex items-start  text-gray-600 gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-[#B5CC00] rounded-full mt-1.5 flex-shrink-0" />
                  <span className="line-clamp-1">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Spacer to push buttons to bottom */}
        <div className="flex-grow" />

        {/* Action Buttons */}
        <div className="flex gap-2 pt-4 border-t border-gray-200/50">
          <a
            href={`/services/${service.id}`}
            onClick={handleLearnMore}
            className="
              flex-1 inline-flex items-center justify-center gap-1.5
              py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold
              bg-gradient-to-r from-[#8C52FF] to-[#7B2FBE] text-white
              hover:from-[#7B2FBE] hover:to-[#6B1F9E]
              transition-all duration-300
              hover:shadow-md hover:shadow-[#8C52FF]/20
              group/btn
            "
          >
            <span>Learn More</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
          </a>

          <a
            href="#contact"
            onClick={handleContactScroll}
            className="
              flex-1 inline-flex items-center justify-center
              py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold
              bg-gray-100 text-[#8C52FF]
              hover:bg-gray-200
              transition-all duration-300
              hover:shadow-sm
            "
          >
            Call Us
          </a>
        </div>
      </div>
    </article>
  )
}
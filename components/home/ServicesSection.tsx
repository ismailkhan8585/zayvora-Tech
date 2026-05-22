'use client'


import { useState } from 'react'
import ServiceCard from '@/components/home/ServiceCard'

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

interface ServicesSectionProps {
  services: Service[]
}

export default function ServicesSection({ services }: ServicesSectionProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="services" className="py-12 md:py-16 lg:py-20 bg-white relative overflow-hidden">
      {/* Background bubbles */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-[#A376FF]/5 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#8C52FF]/5 rounded-full blur-3xl animate-pulse-slower"></div>
      <div className="absolute top-40 left-40 w-48 h-48 bg-[#A2B52A]/5 rounded-full blur-2xl animate-float"></div>
      <div className="absolute bottom-40 right-40 w-56 h-56 bg-[#A376FF]/5 rounded-full blur-2xl animate-float-delayed"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Heading — Enhanced */}
        <div
          className="text-center mb-12 md:mb-16 lg:mb-20 animate-in fade-in slide-in-from-bottom-8 duration-500"
        >
          <div className="inline-block mb-4">
            <span className="inline-block px-3 py-1 bg-[#8C52FF]/10 text-[#8C52FF] text-xs sm:text-sm font-semibold rounded-full border border-[#8C52FF]/20">
              Our Services
            </span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Everything Your Business Needs
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C52FF] to-[#B5CC00]">
              Under One Roof
            </span>
          </h2>

          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto mt-6">
            From your first logo to your 10,000th online sale — we handle every step of your digital growth journey with expert precision.
          </p>
        </div>

        {/* Services Grid — Compact & Modern */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 lg:gap-8 mb-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="h-full hover:-translate-y-2 transition-transform duration-300 animate-in fade-in slide-in-from-bottom-8"
            >
              <ServiceCard service={service} index={index} />
            </div>
          ))}
        </div>

       
      </div>

      <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        @keyframes pulse-slower {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-15px) translateX(10px); }
          50% { transform: translateY(10px) translateX(-10px); }
          75% { transform: translateY(-5px) translateX(15px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(15px) translateX(-10px); }
          50% { transform: translateY(-10px) translateX(10px); }
          75% { transform: translateY(5px) translateX(-15px); }
        }
        .animate-pulse-slow    { animation: pulse-slow    6s ease-in-out infinite; }
        .animate-pulse-slower  { animation: pulse-slower  7s ease-in-out infinite; }
        .animate-float         { animation: float         12s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 14s ease-in-out infinite; }
      `}</style>
    </section>
  )
}
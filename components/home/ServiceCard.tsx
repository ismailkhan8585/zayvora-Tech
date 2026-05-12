'use client'

import { useState, MouseEvent } from 'react'
import React from 'react'
import Link from 'next/link'

interface Service {
  id: string
  title: string
  description: string
  shortDescription?: string
  imageUrl?: string | null
  icon?: string | null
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

  const stopClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.stopPropagation()
  }

  return (
    <article
      onClick={() => (window.location.href = `/services/${service.id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`
        relative isolate overflow-hidden rounded-3xl h-[500px] cursor-pointer
        transition-all duration-500 ease-out
        ${
          hovered
            ? 'shadow-2xl shadow-black/40 -translate-y-3 scale-[1.02]'
            : 'shadow-xl shadow-black/20'
        }
        animate-in fade-in slide-in-from-bottom-8 duration-700
      `}
      style={{
        animationDelay: `${index * 70}ms`,
      }}
    >
      {/* Background Image */}
      {service.imageUrl && (
        <div
          className={`
            absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out
            ${hovered ? 'scale-110' : 'scale-100'}
          `}
          style={{
            backgroundImage: `url(${service.imageUrl})`,
          }}
        />
      )}

      {/* Small Left Side Darkness */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-transparent z-0" />

      {/* Premium Glow */}
      <div
        className={`
          absolute inset-0 rounded-3xl transition-opacity duration-500
          ${
            hovered ? 'opacity-100' : 'opacity-0'
          }
          bg-gradient-to-r from-[#B5CC00]/10 via-[#7B2FBE]/10 to-[#B5CC00]/10
          blur-md -z-10
        `}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full p-8 justify-end">

        {/* Icon */}
        {service.icon && (
          <div className="mb-4 text-[#B5CC00]">
            <span className="text-4xl drop-shadow-lg">
              {service.icon}
            </span>
          </div>
        )}

        {/* Title */}
        <h3
          className="
            mb-3 text-white text-2xl font-extrabold leading-tight tracking-tight
            max-w-[90%]
          "
          style={{
            textShadow:
              '0 3px 10px rgba(0,0,0,0.95), 0 0 20px rgba(181,204,0,0.35)',
          }}
        >
          {service.title}
        </h3>

        {/* Description */}
        <p
          className="
            mb-5 text-[#F8F8F8] text-sm leading-relaxed font-medium
            max-w-[90%]
          "
          style={{
            textShadow:
              '0 2px 8px rgba(0,0,0,0.95)',
          }}
        >
          {shortDesc}
        </p>

        {/* Features */}
        {service.features && service.features.length > 0 && (
          <div className="mb-5 max-w-[90%]">
            <ul className="space-y-2">
              {service.features.slice(0, 10).map((feature, idx) => (
                <li
                  key={idx}
                  className="
                    flex items-center text-sm text-[#F1F5F9]
                    font-medium
                  "
                  style={{
                    textShadow:
                      '0 2px 6px rgba(0,0,0,0.95)',
                  }}
                >
                  <span className="w-2 h-2 bg-[#B5CC00] rounded-full mr-3 flex-shrink-0 shadow-md shadow-[#B5CC00]/60"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-3 mt-auto pt-4 border-t border-white/15">
          <Link
            href={`/services/${service.id}`}
            onClick={stopClick}
            className="
              flex-1 text-center py-3 px-4 rounded-xl text-sm font-bold
              bg-[#B5CC00] text-black
              hover:bg-[#d3ec00]
              transition-all duration-300
              transform hover:scale-105
              shadow-lg hover:shadow-[#B5CC00]/40
            "
          >
            Learn More
          </Link>

          <a
            href="#contact"
            onClick={stopClick}
            className="
              flex-1 text-center py-3 px-4 rounded-xl text-sm font-semibold
              bg-white/10 backdrop-blur-sm text-white
              border border-white/20
              hover:bg-white/20 hover:border-white/40
              transition-all duration-300
            "
          >
            Get Quote
          </a>
        </div>
      </div>
    </article>
  )
}
'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

interface Project {
  id: string
  title: string
  description: string
  shortDescription: string | null
  clientName: string | null
  clientImage: string | null
  category: string
  technology: string[]
  imageUrl: string
  liveUrl: string | null
  githubUrl: string | null
  featured: boolean
}

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false)

  const displayDescription = project.shortDescription

  return (
    <Link href={`/projects/${project.id}`} className="block">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="group/card relative h-[320px] rounded-xl overflow-hidden transition-all duration-500 cursor-pointer"
      >
        {/* Full Background Image */}
        {project.imageUrl && !imageError ? (
          <>
            <Image
              src={project.imageUrl}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-700 group-hover/card:scale-110"
              onError={() => setImageError(true)}
              unoptimized
            />
            {/* Dark gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/40 group-hover/card:via-black/80 transition-all duration-500"></div>

            {/* Purple overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-purple/20 to-brand-purple/10 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"></div>
          </>
        ) : (
          /* Fallback gradient background - black */
          <div className="absolute inset-0 bg-gradient-to-br from-[#0d0d0d] to-[#1a1a1a]">
            <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
            <div className="absolute w-32 h-32 bg-brand-lime/10 rounded-full blur-2xl -top-10 -left-10 animate-pulse"></div>
            <div className="absolute w-40 h-40 bg-brand-purple/20 rounded-full blur-3xl -bottom-20 -right-20"></div>
          </div>
        )}

        {/* Content Overlay */}
        <div className="relative h-full flex flex-col justify-between p-5 z-10">

          {/* Top Section */}
          <div className="flex justify-between items-start">

            {/* Client Profile - Top Left */}
            {(project.clientName || project.clientImage) && (
              <div className="flex items-center gap-2.5">
                {/* Logo / Avatar circle */}
                <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-brand-lime/40 bg-white flex-shrink-0 flex items-center justify-center">
                  {project.clientImage ? (
                    <Image
                      src={project.clientImage}
                      alt={project.clientName || 'Client'}
                      fill
                      className="object-contain p-1"
                      unoptimized
                    />
                  ) : (
                    <span className="text-sm font-bold text-[#7b2fbe]">
                      {project.clientName?.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>

                {/* Name + label stacked */}
                {project.clientName && (
                  <div className="flex flex-col leading-tight">
                    <span className="text-white text-[13px] font-semibold leading-snug">
                      {project.clientName}
                    </span>
                    <span className="text-white/40 text-[10px] leading-snug">Client</span>
                  </div>
                )}
              </div>
            )}

            {/* Featured Badge - Top Right */}
            {project.featured && (
              <span className="px-2.5 py-1 bg-[#7b2fbe]/80 backdrop-blur-md text-white text-xs font-medium rounded-full">
                <i className="fas fa-star mr-1 text-[10px]"></i>
                Featured
              </span>
            )}
          </div>

          {/* Bottom Section */}
          <div className="space-y-2">
            <div>
              <h3 className="text-lg font-bold text-[#b5cc00] mb-0.5 transition-all duration-300">
                {project.title}
              </h3>
              {displayDescription && (
                <p className="text-xs text-gray-300 line-clamp-2">
                  {displayDescription}
                </p>
              )}
            </div>

            {/* View More indicator on hover */}
            <div className="flex items-center justify-center py-1 text-white/60 text-xs font-medium opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
              <i className="fas fa-arrow-right mr-2"></i>
              View Project Details
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}

'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useState } from 'react'

interface TeamMember {
  id: string
  name: string
  role: string
  phone: string
  whatsapp: string
  facebook?: string | null
  linkedin?: string | null
  imageUrl: string
  skills?: string[]
  experience?: string | null
}

interface TeamCardProps {
  member: TeamMember
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function TeamCard({ member }: TeamCardProps) {
  const whatsappNumber = member.whatsapp.replace(/[^0-9]/g, '')
  const [imageError, setImageError] = useState(false)

  // Use actual skills from database, fallback to empty array if not available
  const skills = member.skills && member.skills.length > 0 ? member.skills : []

  return (
    <motion.div
      variants={itemVariants}
      className="group relative bg-white rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.2)] border border-gray-200/70 hover:border-gray-300"
    >
      {/* Header with cover image effect - reduced height */}
      <div className="relative h-16 bg-gradient-to-r from-[#7b2fbe] to-[#7b2fbe] overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMzAgMTBsMjAgMTUgMjAgMTUtMjAgMTUtMjAgMTUtMjAtMTUtMjAtMTUgMjAtMTUgMjAtMTV6IiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvc3ZnPg==')] opacity-20"></div>
      </div>

      {/* Profile Image - Overlapping - kept same position */}
      <div className="relative px-6">
        <div className="relative -mt-12 mb-4">
          {/* Profile image container - reduced size but same overlap position */}
          <div className="relative w-20 h-20 rounded-xl border-4 border-white shadow-lg overflow-hidden bg-white">
            {member.imageUrl && !imageError ? (
              <Image
                src={member.imageUrl}
                alt={member.name}
                fill
                className="object-cover"
                onError={() => setImageError(true)}
                unoptimized
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#7b2fbe] to-[#7b2fbe] flex items-center justify-center">
                <span className="text-white text-2xl font-bold">
                  {member.name.charAt(0)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Name and Role - slightly reduced */}
        <div className="mb-4">
          <h3 className="text-lg font-bold text-[#b5cc00] mb-0.5">{member.name}</h3>
          <p className="text-sm text-gray-600 font-medium">{member.role}</p>
        </div>

        {/* Skills/Expertise Tags - Only show if skills exist */}
        {skills.length > 0 && (
          <div className="mb-5">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Expertise</p>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-2.5 py-1 bg-[#7b2fbe]/10 text-[#7b2fbe] text-xs rounded-md hover:bg-[#7b2fbe]/20 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Contact and Social Section */}
        <div className="border-t border-gray-200 pt-4 pb-5">
          <div className="flex items-center justify-between">
            {/* Contact buttons - slightly smaller */}
            <div className="flex gap-2">
              <a
                href={`tel:${member.phone}`}
                className="w-8 h-8 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg flex items-center justify-center transition-all duration-200"
                aria-label="Call"
              >
                <i className="fas fa-phone-alt text-sm"></i>
              </a>
              
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center transition-all duration-200"
                aria-label="WhatsApp"
              >
                <i className="fab fa-whatsapp text-sm"></i>
              </a>
            </div>

            {/* Social links - slightly smaller */}
            <div className="flex gap-1">
              {member.facebook && (
                <a
                  href={member.facebook?.startsWith('http') ? member.facebook : `https://facebook.com/${member.facebook}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center transition-all duration-200"
                  aria-label="Facebook"
                >
                  <i className="fab fa-facebook-f text-sm"></i>
                </a>
              )}
              
              {/* LinkedIn placeholder - you can add to your data structure later */}
              <a
                href="#"
                className="w-8 h-8 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center transition-all duration-200"
                aria-label="LinkedIn"
              >
                <i className="fab fa-linkedin-in text-sm"></i>
              </a>
            </div>
          </div>

          {/* View Profile link */}
          <button
            onClick={() => window.location.href = `/team/${member.id}`}
            className="w-full mt-3 py-2 text-sm text-gray-600 hover:text-gray-900 font-medium flex items-center justify-center gap-1 group/btn"
          >
            <span>View full profile</span>
            <i className="fas fa-arrow-right text-xs group-hover/btn:translate-x-1 transition-transform"></i>
          </button>
        </div>
      </div>
    </motion.div>
  )
}
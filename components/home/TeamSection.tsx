

'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Image from 'next/image'
import TeamCard from './TeamCard'

interface TeamMember {
  id: string
  name: string
  role: string
  phone: string
  whatsapp: string
  email?: string | null
  imageUrl: string
  skills?: string[]
  experience?: string | null
}

interface TeamSectionProps {
  team: TeamMember[]
}

export default function TeamSection({ team }: TeamSectionProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  if (team.length === 0) {
    return null
  }

  return (
    <section id="team" className="py-16 md:py-24 lg:py-28 bg-white/10 backdrop-blur-sm relative overflow-hidden">
      {/* Background bubbles with brand colors */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-[#b5cc00]/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#7b2fbe]/10 rounded-full blur-3xl animate-pulse-slower"></div>
      <div className="absolute top-40 left-40 w-48 h-48 bg-[#b5cc00]/10 rounded-full blur-2xl animate-float"></div>
      <div className="absolute bottom-40 right-40 w-56 h-56 bg-[#7b2fbe]/10 rounded-full blur-2xl animate-float-delayed"></div>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#7b2fbe]/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#b5cc00]/10 rounded-full -ml-48 -mb-48 blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Intro - Enhanced with more professional content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0d0d0d] mb-4"
          >
            Meet Our <span className="text-[#b5cc00] relative inline-block">Team
              <span className="absolute -bottom-1 left-0 w-full h-1 bg-[#b5cc00]/30 rounded-full"></span>
            </span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-[#0d0d0d]/80 max-w-3xl mx-auto leading-relaxed"
          >
            The talented professionals behind Zayvora Tech, dedicated to delivering excellence 
            and innovation in every project across the Middle East and beyond.
          </motion.p>
        </motion.div>

        {/* Team Stats Strip - REMOVED as per user request */}

        {/* Team Culture/Values Highlight - REMOVED as per user request */}

        {/* Featured Team Members Highlight - REMOVED, showing all in one section */}

        {/* Team Roles Distribution - REMOVED */}

        {/* Team Grid Header - Simplified */}
       

        {/* Horizontal Scrolling Team Carousel */}
        <div className="relative w-full overflow-hidden">
          {/* Gradient overlays for smooth edges */}
          <div className="absolute left-0 top-0 bottom-0 w-16 md:w-24 z-10 bg-gradient-to-r from-white/80 to-transparent pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-16 md:w-24 z-10 bg-gradient-to-l from-white/80 to-transparent pointer-events-none"></div>
          
          {/* Scrolling container */}
          <div className="overflow-x-auto scrollbar-hide py-4" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            <motion.div 
              className="flex gap-6 px-4 md:px-8"
              animate={{
                x: [0, -2000]
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 40,
                  ease: "linear",
                },
              }}
              style={{ width: 'max-content' }}
            >
              {/* Duplicate items for seamless infinite scroll */}
              {[...team, ...team, ...team].map((member, index) => (
                <div key={`${member.id}-${index}`} className="flex-shrink-0 w-72 md:w-80">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    whileHover={{ y: -8 }}
                    onHoverStart={() => setHoveredIndex(index % team.length)}
                    onHoverEnd={() => setHoveredIndex(null)}
                  >
                    <TeamCard member={member} />
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-[#7b2fbe]/10 to-[#b5cc00]/10 rounded-3xl p-8 md:p-10 max-w-4xl mx-auto border border-[#7b2fbe]/20">
            <h4 className="text-2xl md:text-3xl font-bold text-[#0d0d0d] mb-3">
              Join Our Team
            </h4>
            <p className="text-base md:text-lg text-[#0d0d0d]/70 mb-6 max-w-2xl mx-auto">
              We're always looking for talented individuals to join our growing family
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-[#7b2fbe] text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-[#b5cc00]"
            >
              View Careers
            </motion.button>
          </div>
        </motion.div>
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

        .animate-pulse-slow {
          animation: pulse-slow 6s ease-in-out infinite;
        }

        .animate-pulse-slower {
          animation: pulse-slower 7s ease-in-out infinite;
        }

        .animate-float {
          animation: float 12s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 14s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}

// Note: You'll need to update your TeamCard component to accept an isHovered prop
// or modify it to work with the hover state passed from here
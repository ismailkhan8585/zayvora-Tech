
'use client'

import { motion } from 'framer-motion'
import { useState, useRef } from 'react'
import Image from 'next/image'

interface Review {
  id: string
  name: string
  role: string
  company: string
  content: string
  imageUrl: string
  rating: number
}

interface ReviewsSectionProps {
  reviews: Review[]
}

export default function ReviewsSection({ reviews }: ReviewsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const sliderRef = useRef<HTMLDivElement>(null)

  // Default reviews if none in database
  const defaultReviews: Review[] = [
    {
      id: '1',
      name: 'Ahmed Hassan',
      role: 'CEO',
      company: 'TechCorp Saudi',
      content: 'Zayvora Tech transformed our entire digital infrastructure. Their team delivered a robust e-commerce platform that increased our sales by 150% within the first quarter. Exceptional technical expertise and project management.',
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80',
      rating: 5
    },
    {
      id: '2',
      name: 'Sarah Mohammed',
      role: 'Marketing Director',
      company: 'Innovate Solutions',
      content: 'Working with Zayvora has been a game-changer for our brand. They developed a stunning mobile app that our users love. The team was responsive, creative, and truly cared about our success. Highly recommended!',
      imageUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=100&h=100&q=80',
      rating: 5
    },
    {
      id: '3',
      name: 'Omar Ali',
      role: 'Founder',
      company: 'Startup Hub',
      content: 'Outstanding technical expertise. They understood our requirements perfectly and delivered a flawless solution ahead of schedule. Their cloud migration services saved us 40% on infrastructure costs.',
      imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&h=100&q=80',
      rating: 5
    },
    {
      id: '4',
      name: 'Layla Khalid',
      role: 'CTO',
      company: 'FinTech ME',
      content: 'The team at Zayvora demonstrated exceptional skill in developing our financial dashboard. Security was their top priority, and they implemented robust measures that passed all compliance audits.',
      imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=100&h=100&q=80',
      rating: 5
    },
    {
      id: '5',
      name: 'Khalid Al-Rashid',
      role: 'Operations Director',
      company: 'Logistics Pro',
      content: 'Our logistics management system needed a complete overhaul. Zayvora delivered a solution that streamlined our operations and reduced processing time by 60%. Their support team is always available when needed.',
      imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&h=100&q=80',
      rating: 5
    },
    {
      id: '6',
      name: 'Nadia Farouk',
      role: 'Product Manager',
      company: 'HealthTech Innovations',
      content: 'The telemedicine platform Zayvora built for us has received rave reviews from both doctors and patients. The UI/UX design is intuitive, and the performance is flawless. A true partnership!',
      imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&h=100&q=80',
      rating: 5
    }
  ]

  const displayReviews = reviews.length > 0 ? reviews : defaultReviews
  
  // Calculate average rating
  const avgRating = (displayReviews.reduce((acc, review) => acc + review.rating, 0) / displayReviews.length).toFixed(1)
  
  // Count total reviews and 5-star reviews
  const totalReviews = displayReviews.length
  const fiveStarCount = displayReviews.filter(r => r.rating === 5).length

  // Slider navigation
  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % displayReviews.length)
  }

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + displayReviews.length) % displayReviews.length)
  }

  return (
    <section id="reviews" className="py-16 md:py-24 lg:py-28 bg-white/10 backdrop-blur-sm relative overflow-hidden">
      {/* Enhanced background bubbles with brand colors - more visible */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-[#A376FF]/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#8C52FF]/10 rounded-full blur-3xl animate-pulse-slower"></div>
      <div className="absolute top-40 left-40 w-48 h-48 bg-[#A2B52A]/10 rounded-full blur-2xl animate-float"></div>
      <div className="absolute bottom-40 right-40 w-56 h-56 bg-[#A376FF]/10 rounded-full blur-2xl animate-float-delayed"></div>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#A376FF]/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#A376FF]/10 rounded-full -ml-48 -mb-48 blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Intro - Enhanced with more professional content */}
        
    
        

        {/* Reviews Grid Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mb-8"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-[#3A3A3A] mb-3">
            What Our <span className="text-[#8C52FF]">Clients Say</span>
          </h3>
          <p className="text-base text-[#3A3A3A]/70 max-w-2xl mx-auto">
            Real feedback from businesses we've helped transform
          </p>
        </motion.div>

        {/* Grid Layout - Enhanced with hover effects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {displayReviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="h-full"
            >
              <div className={`bg-[#f8f9fa] rounded-2xl transition-all duration-300 p-5 h-full border border-gray-200 ${hoveredIndex === index ? 'border-[#b5cc00]' : ''}`} style={{ maxWidth: '360px', margin: '0 auto' }}>
                {/* Quote Icon */}
                <div className="text-4xl text-[#b5cc00]/30 mb-2">"</div>
                
                {/* Rating */}
                <div className="flex items-center mb-3">
                  {[...Array(5)].map((_, i) => (
                    <i
                      key={i}
                      className={`fas fa-star text-sm ${
                        i < review.rating ? 'text-[#b5cc00]' : 'text-gray-200'
                      }`}
                    ></i>
                  ))}
                </div>
                
                {/* Content */}
                <p className="text-[#3A3A3A] text-sm leading-relaxed mb-4 line-clamp-6">
                  "{review.content}"
                </p>
                
                {/* Author */}
                <div className="flex items-center pt-3 border-t border-[#b5cc00]/30">
                  {review.imageUrl ? (
                    <Image
                      src={review.imageUrl}
                      alt={review.name}
                      width={48}
                      height={48}
                      className="rounded-full object-cover"
                      unoptimized
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#8C52FF] to-[#A2B52A] flex items-center justify-center">
                      <span className="text-white font-medium text-lg">
                        {review.name.charAt(0)}
                      </span>
                    </div>
                  )}
                  <div className="ml-3">
                    <h4 className="font-semibold text-[#b5cc00] text-sm">
                      {review.name}
                    </h4>
                    <p className="text-xs text-[#3A3A3A]/60">
                      {review.role} {review.company && `· ${review.company}`}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-[#8C52FF]/10 to-[#A2B52A]/10 rounded-3xl p-8 md:p-10 max-w-4xl mx-auto border border-[#8C52FF]/20">
            <h4 className="text-2xl md:text-3xl font-bold text-[#3A3A3A] mb-3">
              Ready to Join Our Happy Clients?
            </h4>
            <p className="text-base md:text-lg text-[#3A3A3A]/70 mb-6 max-w-2xl mx-auto">
              Experience the Zayvora difference and transform your business today
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-[#8C52FF] text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-[#A2B52A]"
            >
              Start Your Project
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

        .line-clamp-4 {
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  )
}
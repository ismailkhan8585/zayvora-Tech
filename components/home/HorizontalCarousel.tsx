'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'

interface CarouselItem {
  id: string
  [key: string]: any
}

interface HorizontalCarouselProps {
  items: CarouselItem[]
  renderItem: (item: CarouselItem) => React.ReactNode
  keyExtractor: (item: CarouselItem) => string
}

export default function HorizontalCarousel({ items, renderItem, keyExtractor }: HorizontalCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div className="relative w-full overflow-hidden">
      {/* Gradient overlays for smooth edges */}
      <div className="absolute left-0 top-0 bottom-0 w-16 md:w-24 z-10 bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-16 md:w-24 z-10 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
      
      {/* Scrolling container */}
      <div className="overflow-x-auto scrollbar-hide py-4" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <style jsx>{`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
        `}</style>
        
        <motion.div 
          className="flex gap-6 px-4 md:px-8"
          animate={{
            x: [0, -1000]
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          }}
          style={{ width: 'max-content' }}
        >
          {/* Duplicate items for seamless infinite scroll */}
          {[...items, ...items, ...items].map((item, index) => (
            <div key={`${keyExtractor(item)}-${index}`} className="flex-shrink-0 w-72 md:w-80">
              {renderItem(item)}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}


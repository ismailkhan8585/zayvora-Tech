'use client'

import { motion } from 'framer-motion'
import { useRef, ReactNode } from 'react'

interface ScrollRevealProps {
  children: ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
}

export default function ScrollReveal({ 
  children, 
  delay = 0,
  direction = 'up'
}: ScrollRevealProps) {
  const ref = useRef(null)

  const directions = {
    up: { y: 60, x: 0 },
    down: { y: -60, x: 0 },
    left: { x: 60, y: 0 },
    right: { x: -60, y: 0 },
    none: { x: 0, y: 0 }
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ 
        duration: 0.7, 
        delay, 
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      className="overflow-hidden"
    >
      {children}
    </motion.div>
  )
}

// Gradient separator between sections
export function SectionSeparator() {
  return (
    <div className="relative h-8 w-full">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white/50" />
    </div>
  )
}

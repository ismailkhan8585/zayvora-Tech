'use client'

import { useEffect, useRef, useState, ReactNode } from 'react'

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
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      {
        threshold: 0.2,
      }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const baseClasses = "transition-all duration-700 ease-out"
  
  const directionClasses = {
    up: "translate-y-[60px]",
    down: "-translate-y-[60px]",
    left: "translate-x-[60px]",
    right: "-translate-x-[60px]",
    none: "translate-x-0 translate-y-0"
  }

  const hiddenClasses = `opacity-0 ${directionClasses[direction]}`
  const visibleClasses = "opacity-100 translate-x-0 translate-y-0"

  return (
    <div
      ref={ref}
      className={`${baseClasses} ${isVisible ? visibleClasses : hiddenClasses} overflow-hidden`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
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

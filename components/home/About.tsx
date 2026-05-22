'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState<'vision' | 'mission' | 'values'>('vision')
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll('.stagger-item')
    if (!elements) return

    // Stagger-reveal each item as it enters the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement
            el.style.opacity = '1'
            el.style.transform = 'translateY(0)'
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    )

    elements.forEach((el, i) => {
      const element = el as HTMLElement
      element.style.transitionDelay = `${i * 120}ms`
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-8 md:py-12 lg:py-16 bg-white/10 backdrop-blur-sm overflow-hidden"
    >
      {/* Background bubbles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#A376FF]/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#7b2fbe]/10 rounded-full blur-3xl animate-pulse-slower"></div>
      <div className="absolute top-1/3 left-1/4 w-48 h-48 bg-[#7b2fbe]/20 rounded-full blur-2xl animate-float"></div>
      <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-[#7b2fbe]/20 rounded-full blur-2xl animate-float-delayed"></div>
      <div className="absolute top-40 right-20 w-32 h-32 bg-[#A2B52A]/10 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-40 left-20 w-40 h-40 bg-[#8C52FF]/10 rounded-full blur-xl animate-pulse-slow"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">

          {/* ─── Left Side ─── */}
          <div ref={textRef} className="lg:w-1/2 space-y-4">

            {/* ── NEW: About Zayvora Tech heading + description ── */}
            <div className="stagger-item space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-[#0d0d0d]">
                Most Businesses Are Invisible Online.{' '}
                <span className="text-[#8C52FF]">Yours Won&apos;t Be.</span>
              </h2>

              <p className="text-base sm:text-lg text-[#0d0d0d]/70 leading-relaxed max-w-xl">
                Your products are great. But if customers can&apos;t find you online, you&apos;re losing
                sales every single day to competitors who are less skilled — but more visible. Zayvora
                Tech is the complete digital team you never had to hire. We handle your website, your
                social media, your online stores, your ads, your branding — everything. One company. One
                monthly fee. Zero headaches. Manufacturers, retailers, and entrepreneurs across Pakistan
                and globally trust Zayvora Tech to own their entire online presence — and grow it.
              </p>
            </div>

            {/* ── Tab Navigation ── */}
            <div className="flex gap-4 border-b border-[#8C52FF]/20 pb-2 stagger-item">
              {(['vision', 'mission', 'values'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 font-semibold transition-all duration-300 relative group ${
                    activeTab === tab
                      ? tab === 'mission'
                        ? 'text-[#b5cc00]'
                        : 'text-[#7b2fbe]'
                      : 'text-[#0d0d0d]/60 hover:text-[#0d0d0d]'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-0.5 bg-current transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                      activeTab === tab ? 'scale-x-100' : ''
                    }`}
                  ></span>
                </button>
              ))}
            </div>

            {/* ── Tab Content ── */}
            <div className="relative min-h-[200px] sm:min-h-[240px] stagger-item">

              {/* VISION */}
              {activeTab === 'vision' && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#7b2fbe] hover:scale-105 transform transition-transform duration-300 inline-block">
                    Our Vision
                  </h3>
                  <p className="text-base sm:text-lg text-[#0d0d0d]/80 leading-relaxed hover:text-[#0d0d0d] transition-colors duration-300">
                    To be the world&apos;s most trusted digital growth partner — where every entrepreneur
                    wakes up to sales, not stress.
                  </p>
                </div>
              )}

              {/* MISSION */}
              {activeTab === 'mission' && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#b5cc00] hover:scale-105 transform transition-transform duration-300 inline-block">
                    Our Mission
                  </h3>
                  <p className="text-base sm:text-lg text-[#0d0d0d]/80 leading-relaxed hover:text-[#0d0d0d] transition-colors duration-300">
                    To make every great business impossible to ignore online — through strategy,
                    creativity, and relentless daily execution.
                  </p>
                </div>
              )}

              {/* VALUES */}
              {activeTab === 'values' && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#8C52FF] hover:scale-105 transform transition-transform duration-300 inline-block">
                    Our Values
                  </h3>
                  <p className="text-base sm:text-lg text-[#0d0d0d]/80 leading-relaxed">
                    We don&apos;t just deliver work. We deliver results. Honesty, speed, and obsession
                    with your growth are non-negotiable at Zayvora Tech.
                  </p>
                </div>
              )}
            </div>
          </div>

         {/* ─── Right Side – Image ─── */}
<div ref={imageRef} className="lg:w-1/2 w-full stagger-item">
  <div className="relative group">
    <div className="relative h-[280px] lg:h-[350px] rounded-3xl overflow-hidden shadow-2xl transform group-hover:scale-[1.05] transition-all duration-700 group-hover:shadow-3xl">
      <Image src="/about us.jpg" alt="About Zayvora Tech" fill className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

      {/* Content Container */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8 group-hover:backdrop-blur-[4px] transition-all duration-500">
        
        {/* Logo */}
        <div className="w-28 h-28 relative mb-3 transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-700">
          <Image src="/logo.png" alt="Zayvora Tech Logo" fill className="object-contain" />
        </div>
        
        {/* Company Name with Gold Accent */}
        <h3 className="text-2xl font-bold tracking-wide mb-2 text-white">
          ZAYVORA <span className="text-[#b5cc00]">TECH</span>
        </h3>
        
        {/* Description */}
        <p className="text-white/80 text-center text-sm max-w-sm mb-5">
          Your Business. Our Obsession.
        </p>
        
        {/* Tags in One Line */}
        <div className="flex flex-wrap justify-center gap-2">
          <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-xs font-medium border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer">
            🚀 Professional Team
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-xs font-medium border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer">
            ⭐ Client First
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-xs font-medium border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer">
            💡 Innovation Hub
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
        </div>

        <div className="stagger-item mt-12 md:mt-16 w-full rounded-3xl border border-[#8C52FF]/15 bg-white/85 p-6 shadow-lg backdrop-blur-sm md:p-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-4">
            {[
              ['15+', 'Expert Specialists On Your Side'],
              ['98%', 'Client Satisfaction Rate'],
              ['500+', 'Projects Delivered On Time'],
              ['200+', "Businesses We've Grown"],
            ].map(([num, label]) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-black text-[#7b2fbe] md:text-3xl">{num}</div>
                <div className="mt-1 text-xs font-semibold leading-snug text-[#0d0d0d]/75 md:text-sm">
                  {label}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm font-semibold text-[#0d0d0d]/80 md:text-base">
            Numbers don&apos;t lie. Our clients stay because we deliver.
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fadeInUp 0.8s cubic-bezier(0.2, 0.9, 0.3, 1) forwards; }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(15px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50%       { opacity: 0.6; transform: scale(1.1); }
        }
        @keyframes pulse-slower {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(1.2); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25%       { transform: translateY(-15px) translateX(10px); }
          50%       { transform: translateY(10px) translateX(-10px); }
          75%       { transform: translateY(-5px) translateX(15px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25%       { transform: translateY(15px) translateX(-10px); }
          50%       { transform: translateY(-10px) translateX(10px); }
          75%       { transform: translateY(5px) translateX(-15px); }
        }

        .animate-pulse-slow    { animation: pulse-slow    6s ease-in-out infinite; }
        .animate-pulse-slower  { animation: pulse-slower  7s ease-in-out infinite; }
        .animate-float         { animation: float         12s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 14s ease-in-out infinite; }

        .stagger-item {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.5s ease, transform 0.5s ease;
        }

        .delay-100 { animation-delay: 100ms; }
        .delay-150 { animation-delay: 150ms; }
        .delay-200 { animation-delay: 200ms; }
      `}</style>
    </section>
  )
}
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

  const [hoveredStat, setHoveredStat] = useState<number | null>(null)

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
              

              {/* Main heading */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-[#0d0d0d]">
                Your All-in-One{' '}
                <span className="text-[#8C52FF]">Digital Partner</span>
              </h2>

              {/* Description */}
              <p className="text-base sm:text-lg text-[#0d0d0d]/70 leading-relaxed max-w-xl">
                Zayvora Tech takes full responsibility for your online success. We help
                manufacturers, retailers, and entrepreneurs escape the headaches of digital
                operations so you can focus 100% on what you do best — producing quality
                products and serving customers physically.
              </p>

              {/* Thin divider */}
              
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
                    To become the leading global platform that eliminates all online business stress —
                    empowering entrepreneurs worldwide to focus solely on creating great products
                    while Zayvora Tech professionally handles their complete digital presence,
                    e-commerce operations, marketing, and growth forever.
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
                    Zayvora Tech exists to make business simple, affordable, and tension-free. We
                    deliver end-to-end online business management — from building powerful digital
                    identities and e-commerce stores, to daily social media operations, Meta
                    advertising, video/image content creation, dashboard handling, and lifetime
                    support — so owners never worry about online tasks again.
                  </p>
                  <div className="flex items-center gap-4 pt-4 group cursor-pointer">
                    <div className="w-12 h-12 bg-[#A2B52A]/10 rounded-full flex items-center justify-center group-hover:bg-[#A2B52A] group-hover:scale-110 transition-all duration-300">
                      <span className="text-2xl group-hover:scale-110 transition-transform duration-300">⚡</span>
                    </div>
                    <div className="group-hover:translate-x-2 transition-transform duration-300">
                      <div className="font-semibold text-[#3A3A3A] group-hover:text-[#A2B52A] transition-colors duration-300">
                        Connect Businesses B2C &amp; B2B
                      </div>
                      <div className="text-sm text-[#3A3A3A]/60">Minimize costs · Drive sustainable growth</div>
                    </div>
                  </div>
                </div>
              )}

              {/* VALUES */}
              {activeTab === 'values' && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#8C52FF] hover:scale-105 transform transition-transform duration-300 inline-block">
                    Core Values
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'Simplicity', emoji: '✨' },
                      { label: 'Tension-Free Ownership', emoji: '🤝' },
                      { label: 'Lifetime Partnership', emoji: '♾️' },
                      { label: 'Minimum Cost, Max Impact', emoji: '🚀' },
                      { label: 'Professional Excellence', emoji: '🏆' },
                      { label: 'Trust & Transparency', emoji: '🔍' },
                    ].map((v, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 p-3 bg-white rounded-xl shadow-sm border border-[#8C52FF]/10 hover:shadow-md hover:border-[#8C52FF]/30 hover:scale-105 transform transition-all duration-300 cursor-pointer group"
                      >
                        <span className="text-base">{v.emoji}</span>
                        <span className="font-medium text-[#3A3A3A] text-sm group-hover:text-[#7b2fbe] transition-colors duration-300 leading-tight">
                          {v.label}
                        </span>
                      </div>
                    ))}
                  </div>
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
          Innovating Tomorrow, Today — delivering excellence through innovation and technology
        </p>
        
        {/* Stats Row - Clean Metrics */}
        <div className="flex justify-center gap-6 mb-5">
          <div className="text-center">
            <div className="text-2xl font-bold text-[#b5cc00]">15+</div>
            <div className="text-xs text-white/70 uppercase tracking-wide">Experts</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#b5cc00]">98%</div>
            <div className="text-xs text-white/70 uppercase tracking-wide">Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#b5cc00]">500+</div>
            <div className="text-xs text-white/70 uppercase tracking-wide">Projects</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#b5cc00]">200+</div>
            <div className="text-xs text-white/70 uppercase tracking-wide">Clients</div>
          </div>
        </div>
        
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
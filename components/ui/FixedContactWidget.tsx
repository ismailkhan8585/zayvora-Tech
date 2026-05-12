'use client'

import { useState, useRef, useEffect } from 'react'
import { MessageCircle, Mail, Plus, X } from 'lucide-react'
import AppointmentModal from './AppointmentModal'

export default function FixedContactWidget() {
  const [showModal, setShowModal] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsExpanded(false)
      }
    }

    if (isExpanded) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isExpanded])

  const handleWhatsApp = () => {
    window.open(`https://wa.me/923235517140?text=Hello%20Zayvora%20Tech`, '_blank')
    setIsExpanded(false)
  }

  const handleEmail = () => {
    window.location.href = 'mailto:careers@zayvora.com?subject=Inquiry&body=Hello%20Zayvora%20Tech'
    setIsExpanded(false)
  }

  return (
    <>
      {/* Bottom Fixed Container - Flex Layout */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex items-end justify-between px-6 py-6 md:px-8 md:py-8 pointer-events-none">
        {/* Left Side - Expandable Contact Menu */}
        <div ref={containerRef} className="flex flex-col items-center gap-3 pointer-events-auto">
          {/* Contact Icons - Stack Vertically */}
          <div className="flex flex-col gap-3 items-center">
            {/* Email Icon */}
            <button
              onClick={handleEmail}
              className={`group relative flex-shrink-0 transition-all duration-300 transform ${
                isExpanded
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 translate-y-4 pointer-events-none'
              }`}
              title="Send Email"
            >
              {/* Tooltip */}
              <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-dark px-3 py-2 rounded-lg shadow-lg text-xs md:text-sm font-medium text-gray-800 opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none">
                Send Email
              </div>

              {/* Button */}
              <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-[#EA4335] to-[#C5221F] rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer hover:-translate-y-1">
                <Mail className="w-6 h-6 md:w-7 md:h-7 text-white" strokeWidth={2.5} />
              </div>
            </button>

            {/* WhatsApp Icon */}
            <button
              onClick={handleWhatsApp}
              className={`group relative flex-shrink-0 transition-all duration-300 transform ${
                isExpanded
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 translate-y-4 pointer-events-none'
              }`}
              title="Chat on WhatsApp"
            >
              {/* Tooltip */}
              <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-white px-3 py-2 rounded-lg shadow-lg text-xs md:text-sm font-medium text-gray-800 opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none">
                WhatsApp Chat
              </div>

              {/* Button */}
              <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-[#25D366] to-[#1BAD5E] rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer hover:-translate-y-1">
                <MessageCircle className="w-6 h-6 md:w-7 md:h-7 text-white" strokeWidth={2.5} />
              </div>
            </button>
          </div>

          {/* Main Toggle Button */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="group relative w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-brand-purple to-brand-purpleDark rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            title={isExpanded ? 'Close menu' : 'Open contact menu'}
          >
            <div
              className={`transition-transform duration-300 ${
                isExpanded ? 'rotate-45' : 'rotate-0'
              }`}
            >
              {isExpanded ? (
                <X className="w-7 h-7 md:w-8 md:h-8 text-white" strokeWidth={2.5} />
              ) : (
                <Plus className="w-7 h-7 md:w-8 md:h-8 text-white" strokeWidth={2.5} />
              )}
            </div>
          </button>
        </div>

        {/* Right Side - Premium CTA Button */}
        <button
          onClick={() => setShowModal(true)}
          className="group relative px-5 py-2.5 md:px-7 md:py-3.5 bg-gradient-to-r from-brand-purple to-brand-purpleDark text-white font-semibold rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 active:translate-y-0 flex items-center gap-2.5 whitespace-nowrap text-xs md:text-sm lg:text-base flex-shrink-0 pointer-events-auto mb-2 md:mb-4"
          title="Schedule Free Appointment"
        >
          {/* Animated background gradient overlay */}
          <span className="absolute inset-0 bg-gradient-to-r from-brand-purpleLight to-brand-purpleDark rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
          
          {/* Pulsing dot indicator */}
          <span className="flex h-2 w-2 md:h-2.5 md:w-2.5 relative flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-full w-full bg-white"></span>
          </span>
          
          {/* Button text */}
          <span className="leading-tight">Schedule Free Appointment</span>
        </button>
      </div>

      {/* Safe spacing for content - prevents overlap with bottom fixed elements */}
      <div className="h-20 md:h-24 lg:h-28" />

      {/* Appointment Modal */}
      {showModal && <AppointmentModal onClose={() => setShowModal(false)} />}
    </>
  )
}



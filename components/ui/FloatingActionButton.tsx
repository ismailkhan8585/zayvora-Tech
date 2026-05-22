'use client'

import { useState, useRef, useEffect } from 'react'
import { MessageCircle, Mail, Calendar, X, Plus } from 'lucide-react'
import AppointmentModal from './AppointmentModal'

export default function FloatingActionButton() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Close FAB when clicking outside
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
    window.location.href =
      'mailto:hello@zayvoratech.com?subject=Inquiry&body=Hello%20Zayvora%20Tech'
    setIsExpanded(false)
  }

  const handleBookAppointment = () => {
    setShowModal(true)
    setIsExpanded(false)
  }

  return (
    <>
      <div ref={containerRef} className="fixed bottom-8 right-8 z-40">
        {/* Background blur when expanded */}
        {isExpanded && (
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[-1]"
            onClick={() => setIsExpanded(false)}
          />
        )}

        {/* Action Buttons */}
        <div className="absolute bottom-24 right-0 flex flex-col gap-4">
          {/* WhatsApp Button */}
          <button
            onClick={handleWhatsApp}
            className={`fab-action-button group transition-all duration-300 ${
              isExpanded
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 translate-y-4 pointer-events-none'
            }`}
            title="WhatsApp — Fastest Response"
          >
            <div className="flex items-center gap-3">
              <span className="bg-white px-4 py-2 rounded-lg shadow-lg text-sm font-medium text-gray-800 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                WhatsApp — Fastest Response
              </span>
              <div className="w-14 h-14 bg-gradient-to-br from-[#25D366] to-[#1BAD5E] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow duration-200">
                <MessageCircle className="w-6 h-6 text-white" strokeWidth={2} />
              </div>
            </div>
          </button>

          {/* Email Button */}
          <button
            onClick={handleEmail}
            className={`fab-action-button group transition-all duration-300 ${
              isExpanded
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 translate-y-4 pointer-events-none'
            }`}
            title="Email Us — We Reply Within 4 Hours"
          >
            <div className="flex items-center gap-3">
              <span className="bg-white px-4 py-2 rounded-lg shadow-lg text-sm font-medium text-gray-800 max-w-[240px] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                Email Us — We Reply Within 4 Hours
              </span>
              <div className="w-14 h-14 bg-gradient-to-br from-[#EA4335] to-[#C5221F] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow duration-200">
                <Mail className="w-6 h-6 text-white" strokeWidth={2} />
              </div>
            </div>
          </button>

          {/* Book Appointment Button */}
          <button
            onClick={handleBookAppointment}
            className={`fab-action-button group transition-all duration-300 ${
              isExpanded
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 translate-y-4 pointer-events-none'
            }`}
            title="Book Free Strategy Call"
          >
            <div className="flex items-center gap-3">
              <span className="bg-white px-4 py-2 rounded-lg shadow-lg text-sm font-medium text-gray-800 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                Book Free Strategy Call
              </span>
              <div className="w-14 h-14 bg-gradient-to-br from-brand-purple to-brand-purpleDark rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow duration-200">
                <Calendar className="w-6 h-6 text-white" strokeWidth={2} />
              </div>
            </div>
          </button>
        </div>

        {/* Main FAB Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`w-16 h-16 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center relative z-10 ${
            isExpanded
              ? 'bg-gradient-to-br from-brand-purple to-brand-purpleDark'
              : 'bg-gradient-to-br from-brand-purple to-brand-purpleDark hover:from-brand-purpleLight hover:to-brand-purpleDark'
          }`}
          title={isExpanded ? 'Close menu' : 'Open menu'}
        >
          <div
            className={`transition-transform duration-300 ${
              isExpanded ? 'rotate-45' : 'rotate-0'
            }`}
          >
            {isExpanded ? (
              <X className="w-6 h-6 text-white" strokeWidth={2.5} />
            ) : (
              <Plus className="w-6 h-6 text-white" strokeWidth={2.5} />
            )}
          </div>
        </button>
      </div>

      {/* Appointment Modal */}
      {showModal && <AppointmentModal onClose={() => setShowModal(false)} />}
    </>
  )
}

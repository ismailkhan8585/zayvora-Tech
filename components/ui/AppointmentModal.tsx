'use client'

import { useState } from 'react'
import { X, Loader } from 'lucide-react'
import { useNotification } from '@/context/NotificationContext'

interface AppointmentFormData {
  name: string
  email: string
  phone: string
  preferredTime: string
  message: string
}

export default function AppointmentModal({ onClose }: { onClose: () => void }) {
  const { success, error, loading, dismiss } = useNotification()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState<AppointmentFormData>({
    name: '',
    email: '',
    phone: '',
    preferredTime: '',
    message: '',
  })

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const validateForm = (): boolean => {
    if (!formData.name.trim()) {
      error('Please enter your name')
      return false
    }
    if (!formData.email.trim()) {
      error('Please enter your email')
      return false
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      error('Please enter a valid email address')
      return false
    }
    if (!formData.phone.trim()) {
      error('Please enter your phone number')
      return false
    }
    if (formData.phone.replace(/\D/g, '').length < 10) {
      error('Please enter a valid phone number')
      return false
    }
    if (!formData.preferredTime) {
      error('Please select a preferred time')
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    const loadingId = loading('Booking your appointment...')

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.toLowerCase().trim(),
          phone: formData.phone.trim(),
          preferredTime: new Date(formData.preferredTime).toISOString(),
          message: formData.message.trim() || null,
        }),
      })

      dismiss(loadingId)

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to book appointment')
      }

      const data = await response.json()
      success(
        'Appointment booked successfully! We will contact you soon.'
      )

      // Reset form and close modal
      setFormData({
        name: '',
        email: '',
        phone: '',
        preferredTime: '',
        message: '',
      })

      // Close modal after a short delay
      setTimeout(onClose, 500)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to book appointment'
      error(errorMessage)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      {/* Modal Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Modal Container */}
        <div
          className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 bg-gradient-to-r from-brand-purple to-brand-purpleDark px-6 py-6 flex items-center justify-between z-10">
            <h2 className="text-xl font-bold text-black">Book Appointment</h2>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 rounded-full p-2 transition-colors duration-200"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Name Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="John Doe"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-purple focus:border-transparent transition-colors duration-200"
                disabled={isSubmitting}
              />
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="john@example.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-purple focus:border-transparent transition-colors duration-200"
                disabled={isSubmitting}
              />
            </div>

            {/* Phone Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="+92 (325) 1851838"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-purple focus:border-transparent transition-colors duration-200"
                disabled={isSubmitting}
              />
            </div>

            {/* Preferred Time Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preferred Time *
              </label>
              <input
                type="datetime-local"
                name="preferredTime"
                value={formData.preferredTime}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-purple focus:border-transparent transition-colors duration-200"
                disabled={isSubmitting}
              />
              <p className="text-xs text-gray-500 mt-1">
                30-minute appointment slot
              </p>
            </div>

            {/* Message Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message (Optional)
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell us about your project or inquiry..."
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-purple focus:border-transparent transition-colors duration-200 resize-none"
                disabled={isSubmitting}
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-brand-purple to-brand-purpleDark text-black py-3 rounded-lg font-semibold hover:from-brand-purpleLight hover:to-brand-purpleDark transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting && <Loader className="w-4 h-4 animate-spin" />}
                {isSubmitting ? 'Booking...' : 'Book Appointment'}
              </button>
            </div>

            {/* Info Text */}
            <p className="text-xs text-gray-500 text-center">
              We will send you a confirmation email shortly with appointment details.
            </p>
          </form>
        </div>
      </div>
    </>
  )
}

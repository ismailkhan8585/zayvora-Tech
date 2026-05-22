
'use client'

import { useState } from 'react'
import { useNotification } from '@/context/NotificationContext'

type ContactSectionProps = {
  /** Use dedicated copy for /contact vs homepage */
  variant?: 'default' | 'contact'
}

export default function ContactSection({ variant = 'default' }: ContactSectionProps) {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  })
  const { success, error: showError } = useNotification()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('/api/admin/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (res.ok) {
        success('Message sent successfully! We\'ll get back to you soon.')
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          service: '',
          message: '',
        })
      } else {
        showError('Failed to send message. Please try again.')
      }
    } catch (error) {
      showError('An error occurred. Please try again.')
      console.error('Contact form error:', error)
    } finally {
      setLoading(false)
    }
  }

  // Service options
  const serviceOptions = [
    'Web Development',
    'App Development',
    'UI/UX Design',
    'Cloud Solutions',
    'IT Consulting',
    'Software Maintenance',
    'Digital Transformation',
    'Other'
  ]


  const socialLinks = [
  {
    icon: 'facebook',
    label: 'Facebook',
    link: 'https://www.facebook.com/share/1DHgBNM4zQ/',
  },
  {
    icon: 'twitter',
    label: 'Twitter / X',
    link: 'https://twitter.com/zayvoratech',
  },
  {
    icon: 'instagram',
    label: 'Instagram',
    link: 'https://www.instagram.com/zayvoratech.pk',
  },
  {
    icon: 'linkedin',
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/company/zayvoratech/',
  },
]
  // Contact information
  const contactInfo = [
    {
      icon: 'fa-envelope',
      title: 'Email Us',
      value: 'hello@zayvoratech.com',
      link: 'mailto:hello@zayvoratech.com',
      color: '#8C52FF'
    },
    {
      icon: 'fa-phone-alt',
      title: 'Call Us',
      value: '+923235517140',
      link: 'tel:+923235517140',
      color: '#A2B52A'
    },
    {
      icon: 'fa-whatsapp',
      title: 'WhatsApp',
      value: 'Chat with us',
      link: 'https://wa.me/+923235517140',
      color: '#25D366'
    },
    {
      icon: 'fa-map-marker-alt',
      title: 'Location',
      value: 'Pakistan-Based. Serving Clients Worldwide.',
      link: '#',
      color: '#8C52FF'
    }
  ]

  const hours =
    variant === 'contact'
      ? [
          { day: 'Monday–Friday', hours: '9:00 AM – 6:00 PM (We are usually online before 9 too)' },
          { day: 'Saturday', hours: '10:00 AM – 4:00 PM' },
          { day: 'Sunday', hours: 'Closed (But WhatsApp us — we often check in)' },
        ]
      : [
          { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
          { day: 'Saturday', hours: '10:00 AM - 4:00 PM' },
          { day: 'Sunday', hours: 'Closed' },
        ]

  return (
    <section id="contact" className="py-16 md:py-24 lg:py-28 bg-white/10 backdrop-blur-sm relative overflow-hidden">
      {/* Enhanced background bubbles with brand colors - more visible */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-[#A376FF]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#8C52FF]/10 rounded-full blur-3xl"></div>
      <div className="absolute top-40 left-40 w-48 h-48 bg-[#A2B52A]/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-40 right-40 w-56 h-56 bg-[#A376FF]/10 rounded-full blur-2xl"></div>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#A376FF]/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#A376FF]/10 rounded-full -ml-48 -mb-48 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Intro - Enhanced with more professional content */}
        <div className="text-center mb-12 md:mb-16">
          {variant === 'contact' ? (
            <>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#3A3A3A] mb-4">
                Drop Us a Message — We Respond Within 2–4 Hours
              </h2>
            </>
          ) : (
            <>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#3A3A3A] mb-4">
                Ready to Stop Being the{' '}
                <span className="text-[#A2B52A] relative inline-block">
                  Best-Kept Secret in Your Industry?
                  <span className="absolute -bottom-1 left-0 w-full h-1 bg-[#A2B52A]/30 rounded-full"></span>
                </span>
              </h2>
              <p className="text-lg md:text-xl text-[#3A3A3A]/80 max-w-3xl mx-auto leading-relaxed">
                Every day you wait, your competitors are getting found online — and taking your customers. Let&apos;s fix
                that today.
              </p>
            </>
          )}
        </div>

      

        {/* Main Contact Area - Form and Business Hours */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form - Takes 2 columns */}
          <div className="lg:col-span-2">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-[#8C52FF]/20 p-6 md:p-8">
              {variant === 'contact' ? null : (
                <h3 className="text-2xl font-bold text-[#3A3A3A] mb-3">Send Us a Message</h3>
              )}
              <p className="mb-6 text-sm leading-relaxed text-[#3A3A3A]/75 md:text-base">
                {variant === 'contact' ? (
                  <>
                    Whether you need a full digital package or just have a quick question — we are here. Fill in the
                    form and a real human from our team will get back to you fast.
                  </>
                ) : (
                  <>
                    Tell us about your business and your goals. We&apos;ll respond within 2–4 hours with a personalized
                    recommendation — completely free.
                  </>
                )}
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-[#3A3A3A] mb-2">
                      Your Full Name <span className="text-[#8C52FF]">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/10 transition-all duration-300 bg-gray-50"
                      placeholder="Your full name"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-[#3A3A3A] mb-2">
                      {variant === 'contact' ? (
                        <>
                          Your Best Email (we&apos;ll reply here) <span className="text-[#8C52FF]">*</span>
                        </>
                      ) : (
                        <>
                          Your Best Email Address (we reply here) <span className="text-[#8C52FF]">*</span>
                        </>
                      )}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/10 transition-all duration-300 bg-gray-50"
                      placeholder="you@yourbusiness.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-[#3A3A3A] mb-2">
                      WhatsApp / Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/10 transition-all duration-300 bg-gray-50"
                      placeholder="+92 300 1234567"
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-[#3A3A3A] mb-2">
                      Your Business or Brand Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/10 transition-all duration-300 bg-gray-50"
                      placeholder="Your business or brand"
                    />
                  </div>
                </div>

                {/* Service Interested In */}
                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-[#3A3A3A] mb-2">
                    What Do You Need Help With?
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/10 transition-all duration-300 bg-gray-50"
                  >
                    <option value="">Select a service</option>
                    {serviceOptions.map(service => (
                      <option key={service} value={service}>{service}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-[#3A3A3A] mb-2">
                    {variant === 'contact' ? (
                      <>
                        Tell us about your business and your goals — the more detail, the better we can help{' '}
                        <span className="text-[#8C52FF]">*</span>
                      </>
                    ) : (
                      <>
                        Tell us about your business and goals <span className="text-[#8C52FF]">*</span>
                      </>
                    )}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/10 transition-all duration-300 resize-none bg-gray-50"
                    placeholder={
                      variant === 'contact'
                        ? 'Share your goals, timeline, and any context that helps us help you…'
                        : 'Share your goals, timeline, and what success looks like for you...'
                    }
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-8 py-4 bg-gradient-to-r from-[#8C52FF] to-[#AB80FF] hover:from-[#7B3FEE] hover:to-[#9B6FFE] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#8C52FF]/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center group"
                  >
                    {loading ? (
                      <>
                        <i className="fas fa-spinner animate-spin mr-2"></i>
                        Sending...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-paper-plane mr-2 group-hover:translate-x-1 transition-transform duration-300"></i>
                        Send My Message →
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Business Hours & Additional Info */}
          <div className="space-y-6">
            {/* Business Hours */}
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-[#8C52FF]/20 p-6">
              <h3 className="text-xl font-bold text-[#3A3A3A] mb-4 flex items-center">
                <i className="fas fa-clock text-[#8C52FF] mr-2"></i>
                Business Hours
              </h3>
              <div className="space-y-3">
                {hours.map((item, index) => (
                  <div key={index} className="flex flex-col gap-1 border-b border-gray-100 py-3 last:border-0 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <span className="text-[#3A3A3A]/70 shrink-0">{item.day}</span>
                    <span className="font-semibold text-[#3A3A3A] text-right sm:max-w-[65%]">{item.hours}</span>
                  </div>
                ))}
              </div>
              {variant === 'contact' && (
                <p className="mt-4 text-sm font-medium text-[#3A3A3A]/80">
                  Got an urgent project? WhatsApp us any time. We&apos;re almost always available.
                </p>
              )}
            </div>

            {/* Quick Response Guarantee */}
            <div className="bg-gradient-to-br from-[#8C52FF]/10 to-[#A2B52A]/10 rounded-3xl p-6 border border-[#8C52FF]/20">
              <div className="w-14 h-14 bg-[#8C52FF] rounded-2xl flex items-center justify-center mb-4">
                <i className="fas fa-bolt text-2xl text-white"></i>
              </div>
              <h4 className="text-lg font-bold text-[#3A3A3A] mb-2">Quick Response Guarantee</h4>
              <p className="text-sm text-[#3A3A3A]/70 mb-4">
                Fast Response Guarantee — We respond to every message within 2–4 hours on business days. Need something
                urgent? WhatsApp is the fastest way to reach us —{' '}
                {variant === 'contact' ? 'we are almost always online.' : "we're almost always online."}
              </p>
              <a 
                href="https://wa.me/923235517140"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-[#8C52FF] font-semibold hover:text-[#A2B52A] transition-colors"
              >
                <i className="fab fa-whatsapp mr-2"></i>
                Chat With Us on WhatsApp — We Respond Fast
                <i className="fas fa-arrow-right ml-2 text-sm"></i>
              </a>
            </div>

            
          </div>
        </div>

        
      </div>
    </section>
  )
}
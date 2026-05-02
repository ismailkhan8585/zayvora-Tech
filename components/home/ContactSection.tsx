
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'react-hot-toast'

export default function ContactSection() {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  })
  const [hoveredField, setHoveredField] = useState<string | null>(null)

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
        toast.success('Message sent successfully! We\'ll get back to you soon.')
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          service: '',
          message: '',
        })
      } else {
        toast.error('Failed to send message. Please try again.')
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.')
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

  // Contact information
  const contactInfo = [
    {
      icon: 'fa-envelope',
      title: 'Email Us',
      value: 'zayvorastore5@gmail.com',
      link: 'mailto:zayvorastore5@gmail.com',
      color: '#8C52FF'
    },
    {
      icon: 'fa-phone-alt',
      title: 'Call Us',
      value: '+92 325 1851838',
      link: 'tel:+923251851838',
      color: '#A2B52A'
    },
    {
      icon: 'fa-whatsapp',
      title: 'WhatsApp',
      value: 'Chat with us',
      link: 'https://wa.me/923251851838',
      color: '#25D366'
    },
    {
      icon: 'fa-map-marker-alt',
      title: 'Location',
      value: 'Middle East',
      link: '#',
      color: '#8C52FF'
    }
  ]

  // Business hours
  const hours = [
    { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
    { day: 'Saturday', hours: '10:00 AM - 4:00 PM' },
    { day: 'Sunday', hours: 'Closed' }
  ]

  return (
    <section id="contact" className="py-16 md:py-24 lg:py-28 bg-white/10 backdrop-blur-sm relative overflow-hidden">
      {/* Enhanced background bubbles with brand colors - more visible */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-[#A376FF]/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#8C52FF]/10 rounded-full blur-3xl animate-pulse-slower"></div>
      <div className="absolute top-40 left-40 w-48 h-48 bg-[#A2B52A]/10 rounded-full blur-2xl animate-float"></div>
      <div className="absolute bottom-40 right-40 w-56 h-56 bg-[#A376FF]/10 rounded-full blur-2xl animate-float-delayed"></div>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#A376FF]/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#A376FF]/10 rounded-full -ml-48 -mb-48 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Intro - Enhanced with more professional content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
         
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#3A3A3A] mb-4"
          >
            Let's <span className="text-[#A2B52A] relative inline-block">Connect
              <span className="absolute -bottom-1 left-0 w-full h-1 bg-[#A2B52A]/30 rounded-full"></span>
            </span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-[#3A3A3A]/80 max-w-3xl mx-auto leading-relaxed"
          >
            Ready to transform your business with innovative IT solutions? 
            Reach out to us today and let's discuss how we can help you achieve your goals.
          </motion.p>
        </motion.div>

      

        {/* Main Contact Area - Form and Business Hours */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form - Takes 2 columns */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-[#8C52FF]/20 p-6 md:p-8">
              <h3 className="text-2xl font-bold text-[#3A3A3A] mb-6">
                Send Us a Message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Name */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    onHoverStart={() => setHoveredField('name')}
                    onHoverEnd={() => setHoveredField(null)}
                  >
                    <label htmlFor="name" className="block text-sm font-semibold text-[#3A3A3A] mb-2">
                      Full Name <span className="text-[#8C52FF]">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/10 transition-all duration-300 bg-gray-50 ${
                        hoveredField === 'name' ? 'border-[#8C52FF] shadow-md' : 'border-gray-200'
                      }`}
                      placeholder="John Doe"
                    />
                  </motion.div>

                  {/* Email */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    onHoverStart={() => setHoveredField('email')}
                    onHoverEnd={() => setHoveredField(null)}
                  >
                    <label htmlFor="email" className="block text-sm font-semibold text-[#3A3A3A] mb-2">
                      Email Address <span className="text-[#8C52FF]">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/10 transition-all duration-300 bg-gray-50 ${
                        hoveredField === 'email' ? 'border-[#8C52FF] shadow-md' : 'border-gray-200'
                      }`}
                      placeholder="john@company.com"
                    />
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Phone */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    onHoverStart={() => setHoveredField('phone')}
                    onHoverEnd={() => setHoveredField(null)}
                  >
                    <label htmlFor="phone" className="block text-sm font-semibold text-[#3A3A3A] mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/10 transition-all duration-300 bg-gray-50 ${
                        hoveredField === 'phone' ? 'border-[#8C52FF] shadow-md' : 'border-gray-200'
                      }`}
                      placeholder="+92 300 1234567"
                    />
                  </motion.div>

                  {/* Company */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    onHoverStart={() => setHoveredField('company')}
                    onHoverEnd={() => setHoveredField(null)}
                  >
                    <label htmlFor="company" className="block text-sm font-semibold text-[#3A3A3A] mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/10 transition-all duration-300 bg-gray-50 ${
                        hoveredField === 'company' ? 'border-[#8C52FF] shadow-md' : 'border-gray-200'
                      }`}
                      placeholder="Your Company"
                    />
                  </motion.div>
                </div>

                {/* Service Interested In */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  onHoverStart={() => setHoveredField('service')}
                  onHoverEnd={() => setHoveredField(null)}
                >
                  <label htmlFor="service" className="block text-sm font-semibold text-[#3A3A3A] mb-2">
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-xl focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/10 transition-all duration-300 bg-gray-50 ${
                      hoveredField === 'service' ? 'border-[#8C52FF] shadow-md' : 'border-gray-200'
                    }`}
                  >
                    <option value="">Select a service</option>
                    {serviceOptions.map(service => (
                      <option key={service} value={service}>{service}</option>
                    ))}
                  </select>
                </motion.div>

                {/* Message */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  onHoverStart={() => setHoveredField('message')}
                  onHoverEnd={() => setHoveredField(null)}
                >
                  <label htmlFor="message" className="block text-sm font-semibold text-[#3A3A3A] mb-2">
                    Message <span className="text-[#8C52FF]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`w-full px-4 py-3 border rounded-xl focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/10 transition-all duration-300 resize-none bg-gray-50 ${
                      hoveredField === 'message' ? 'border-[#8C52FF] shadow-md' : 'border-gray-200'
                    }`}
                    placeholder="Tell us about your project, requirements, or any questions you have..."
                  />
                </motion.div>

                {/* Submit Button */}
                <motion.div 
                  className="pt-4"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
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
                        Send Message
                      </>
                    )}
                  </button>
                </motion.div>
              </form>
            </div>
          </motion.div>

          {/* Business Hours & Additional Info */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="space-y-6"
          >
            {/* Business Hours */}
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-[#8C52FF]/20 p-6">
              <h3 className="text-xl font-bold text-[#3A3A3A] mb-4 flex items-center">
                <i className="fas fa-clock text-[#8C52FF] mr-2"></i>
                Business Hours
              </h3>
              <div className="space-y-3">
                {hours.map((item, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                    <span className="text-[#3A3A3A]/70">{item.day}</span>
                    <span className="font-semibold text-[#3A3A3A]">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Response Guarantee */}
            <div className="bg-gradient-to-br from-[#8C52FF]/10 to-[#A2B52A]/10 rounded-3xl p-6 border border-[#8C52FF]/20">
              <div className="w-14 h-14 bg-[#8C52FF] rounded-2xl flex items-center justify-center mb-4">
                <i className="fas fa-bolt text-2xl text-white"></i>
              </div>
              <h4 className="text-lg font-bold text-[#3A3A3A] mb-2">Quick Response Guarantee</h4>
              <p className="text-sm text-[#3A3A3A]/70 mb-4">
                We typically respond within 2-4 hours during business days. For urgent inquiries, please use WhatsApp.
              </p>
              <a 
                href="https://wa.me/923251851838"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-[#8C52FF] font-semibold hover:text-[#A2B52A] transition-colors"
              >
                <i className="fab fa-whatsapp mr-2"></i>
                WhatsApp Us
                <i className="fas fa-arrow-right ml-2 text-sm"></i>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex justify-center gap-4">
              {['facebook-f', 'twitter', 'linkedin-in', 'instagram'].map((social, index) => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md hover:shadow-xl border border-[#8C52FF]/20 hover:border-[#8C52FF] transition-all duration-300 group"
                >
                  <i className={`fab fa-${social} text-[#8C52FF] group-hover:text-[#A2B52A] transition-colors duration-300`}></i>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        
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
      `}</style>
    </section>
  )
}
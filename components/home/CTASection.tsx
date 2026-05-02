'use client'

import Link from 'next/link'

export default function CTASection() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-r from-[#8C52FF]/90 to-[#AB80FF]/90 backdrop-blur-sm relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
          Ready to Transform Your Business?
        </h2>
        
        <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
          Let's discuss how our AI-powered solutions can help you achieve your business goals. Get in touch today for a free consultation.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#contact"
            className="px-8 py-4 bg-white text-[#8C52FF] font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            Get Free Consultation
          </Link>
          
          <Link
            href="/projects"
            className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300"
          >
            View Our Work
          </Link>
        </div>
        
        {/* Contact info */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="flex flex-wrap items-center justify-center gap-8 text-white/80">
            <a 
              href="tel:+923251851838"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <i className="fas fa-phone" />
              +92 325 1851838
            </a>
            <a 
              href="mailto:info@zayvora.tech"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <i className="fas fa-envelope" />
              info@zayvora.tech
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

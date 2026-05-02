'use client'

import Link from 'next/link'

interface Service {
  title: string
  description: string
  icon: string
  features: string[]
}

const services: Service[] = [
  {
    title: 'Website Design',
    description: 'Custom websites that capture your brand essence and deliver exceptional user experiences.',
    icon: 'fa-globe',
    features: ['Responsive Design', 'E-commerce', 'CMS Integration', 'SEO Optimized']
  },
  {
    title: 'UI/UX Design',
    description: 'User-centered designs that are intuitive, beautiful, and drive engagement.',
    icon: 'fa-paint-brush',
    features: ['Wireframing', 'Prototyping', 'User Research', 'Design Systems']
  },
  {
    title: 'Graphics Design',
    description: 'Stunning visual assets that make your brand stand out from the competition.',
    icon: 'fa-shapes',
    features: ['Brand Identity', 'Social Media', 'Print Design', 'Illustrations']
  },
  {
    title: 'Digital Marketing',
    description: 'Data-driven strategies to grow your audience and maximize ROI.',
    icon: 'fa-bullhorn',
    features: ['SEO', 'Social Media', 'PPC Ads', 'Content Marketing']
  },
  {
    title: 'Agentic AI Solutions',
    description: 'Intelligent AI agents that automate workflows and enhance productivity.',
    icon: 'fa-robot',
    features: ['AI Automation', 'Chatbots', 'Smart Assistants', 'Analytics']
  }
]

export default function ServicesNew() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-white/10 backdrop-blur-sm relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#8C52FF]/5 rounded-l-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-[#A2B52A]/5 rounded-r-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#8C52FF]/10 rounded-full mb-4">
            <span className="w-2 h-2 bg-[#8C52FF] rounded-full animate-pulse" />
            <span className="text-sm font-medium text-[#8C52FF]">Our Services</span>
          </div>
          
          {/* H2 in Green for major headline */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#3A3A3A] mb-6">
            Comprehensive <span className="text-[#A2B52A]">Digital Solutions</span>
          </h2>
          
          <p className="text-lg text-[#3A3A3A]/70 max-w-2xl mx-auto">
            From stunning websites to intelligent AI solutions, we provide everything you need to succeed in the digital age.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-[#8C52FF]/30 hover:shadow-xl hover:shadow-[#8C52FF]/10 transition-all duration-300"
            >
              {/* Icon - Purple */}
              <div className="w-14 h-14 bg-gradient-to-br from-[#8C52FF] to-[#AB80FF] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <i className={`fas ${service.icon} text-white text-xl`}></i>
              </div>
              
              {/* Title - Purple for service titles */}
              <h3 className="text-xl font-bold text-[#8C52FF] mb-3 group-hover:text-[#AB80FF] transition-colors">
                {service.title}
              </h3>
              
              {/* Description */}
              <p className="text-[#3A3A3A]/70 text-sm mb-4 leading-relaxed">
                {service.description}
              </p>
              
              {/* Features */}
              <div className="flex flex-wrap gap-2">
                {service.features.slice(0, 2).map((feature, idx) => (
                  <span 
                    key={idx}
                    className="px-2 py-1 bg-[#8C52FF]/10 text-[#8C52FF] text-xs font-medium rounded-lg"
                  >
                    {feature}
                  </span>
                ))}
              </div>
              
              {/* Learn more link */}
              <Link 
                href="#contact"
                className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-[#8C52FF] hover:text-[#AB80FF] transition-colors"
              >
                Learn more
                <i className="fas fa-arrow-right text-xs group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
        
        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#8C52FF] to-[#AB80FF] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:shadow-[#8C52FF]/30 hover:scale-105 transition-all duration-300"
          >
            Get a Free Consultation
            <i className="fas fa-arrow-right" />
          </Link>
        </div>
      </div>
    </section>
  )
}

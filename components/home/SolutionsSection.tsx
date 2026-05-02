'use client'

import Link from 'next/link'

const solutions = [
  {
    title: 'E-Commerce Solutions',
    description: 'Build powerful online stores that drive sales and deliver exceptional shopping experiences.',
    icon: 'fa-shopping-cart',
    features: ['Secure Payments', 'Inventory Management', 'Mobile Optimized', 'Analytics Dashboard']
  },
  {
    title: 'Mobile Applications',
    description: 'Native and cross-platform apps that engage users and expand your reach.',
    icon: 'fa-mobile-alt',
    features: ['iOS & Android', 'Offline Mode', 'Push Notifications', 'App Store Optimization']
  },
  {
    title: 'Cloud Infrastructure',
    description: 'Scalable cloud solutions that grow with your business needs.',
    icon: 'fa-cloud',
    features: ['AWS/Azure/GCP', '99.9% Uptime', 'Auto Scaling', '24/7 Monitoring']
  },
  {
    title: 'AI Integration',
    description: 'Smart AI solutions that automate tasks and provide valuable insights.',
    icon: 'fa-brain',
    features: ['Machine Learning', 'Natural Language', 'Predictive Analytics', 'Automation']
  }
]

export default function SolutionsSection() {
  return (
    <section className="py-20 lg:py-32 bg-white/10 backdrop-blur-sm relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#8C52FF]/10 rounded-full mb-4">
            <span className="w-2 h-2 bg-[#8C52FF] rounded-full animate-pulse" />
            <span className="text-sm font-medium text-[#8C52FF]">Solutions</span>
          </div>
          
          {/* H2 in Green */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#3A3A3A] mb-6">
            Powerful <span className="text-[#A2B52A]">Solutions</span> for Your Business
          </h2>
          
          <p className="text-lg text-[#3A3A3A]/70 max-w-2xl mx-auto">
            Tailored solutions that address your unique business challenges and drive growth.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {solutions.map((solution, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl p-8 border border-gray-100 hover:border-[#8C52FF]/30 hover:shadow-xl hover:shadow-[#8C52FF]/10 transition-all duration-300"
            >
              <div className="flex items-start gap-6">
                {/* Icon */}
                <div className="w-16 h-16 bg-gradient-to-br from-[#8C52FF] to-[#AB80FF] rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <i className={`fas ${solution.icon} text-white text-2xl`}></i>
                </div>
                
                <div className="flex-1">
                  {/* Title - Purple */}
                  <h3 className="text-2xl font-bold text-[#8C52FF] mb-3">
                    {solution.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-[#3A3A3A]/70 mb-4 leading-relaxed">
                    {solution.description}
                  </p>
                  
                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {solution.features.map((feature, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 bg-[#8C52FF]/10 text-[#8C52FF] text-xs font-medium rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#8C52FF] to-[#AB80FF] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:shadow-[#8C52FF]/30 hover:scale-105 transition-all duration-300"
          >
            Discuss Your Project
            <i className="fas fa-arrow-right" />
          </Link>
        </div>
      </div>
    </section>
  )
}

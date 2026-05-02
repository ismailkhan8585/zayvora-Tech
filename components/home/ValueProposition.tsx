'use client'

import Link from 'next/link'

const valueProps = [
  {
    icon: 'fa-rocket',
    title: 'Fast Delivery',
    description: 'We deliver projects on time, every time. Our streamlined process ensures quick turnaround without compromising quality.'
  },
  {
    icon: 'fa-shield-alt',
    title: 'Secure & Reliable',
    description: 'Enterprise-grade security for your digital assets. We follow best practices to keep your data safe.'
  },
  {
    icon: 'fa-users',
    title: 'Expert Team',
    description: 'Our skilled professionals bring years of experience in AI, web development, and digital design.'
  },
  {
    icon: 'fa-headset',
    title: '24/7 Support',
    description: 'Round-the-clock technical support to ensure your systems run smoothly at all times.'
  }
]

export default function ValueProposition() {
  return (
    <section className="py-20 lg:py-32 bg-white/10 backdrop-blur-sm relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[#8C52FF]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-[#A2B52A]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#A2B52A]/10 rounded-full mb-4">
            <span className="w-2 h-2 bg-[#A2B52A] rounded-full animate-pulse" />
            <span className="text-sm font-medium text-[#A2B52A]">Why Choose Us</span>
          </div>
          
          {/* H2 in Green */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#3A3A3A] mb-6">
            Why <span className="text-[#A2B52A]">Zayvora Tech</span>?
          </h2>
          
          <p className="text-lg text-[#3A3A3A]/70 max-w-2xl mx-auto">
            We combine cutting-edge technology with creative expertise to deliver exceptional results for your business.
          </p>
        </div>

        {/* Value Props Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {valueProps.map((prop, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-6 text-center hover:shadow-xl hover:shadow-[#8C52FF]/10 transition-all duration-300 group"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-[#8C52FF] to-[#AB80FF] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <i className={`fas ${prop.icon} text-white text-2xl`}></i>
              </div>
              
              {/* Title - Purple */}
              <h3 className="text-xl font-bold text-[#8C52FF] mb-3">
                {prop.title}
              </h3>
              
              {/* Description */}
              <p className="text-[#3A3A3A]/70 text-sm leading-relaxed">
                {prop.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* Stats Banner */}
        <div className="mt-16 bg-gradient-to-r from-[#8C52FF] to-[#AB80FF] rounded-3xl p-8 md:p-12">
          <div className="grid md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">500+</div>
              <div className="text-white/80">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">200+</div>
              <div className="text-white/80">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">5+</div>
              <div className="text-white/80">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">50+</div>
              <div className="text-white/80">Team Members</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

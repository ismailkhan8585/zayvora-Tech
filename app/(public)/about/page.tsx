'use client'

import ScrollReveal from '@/components/home/ScrollReveal'
import Image from 'next/image'
import Link from 'next/link'

export default function AboutPage() {
  const stats = [
    { number: '5+', label: 'Years Experience' },
    { number: '500+', label: 'Projects Completed' },
    { number: '200+', label: 'Happy Clients' },
    { number: '24/7', label: 'Customer Support' },
  ]

  const values = [
    {
      icon: 'fas fa-rocket',
      title: 'Innovation',
      description: 'We stay ahead of technology trends to deliver cutting-edge solutions that give your business a competitive edge.',
    },
    {
      icon: 'fas fa-users',
      title: 'Customer Focus',
      description: 'Your success is our priority. We build lasting relationships through exceptional service and dedicated support.',
    },
    {
      icon: 'fas fa-award',
      title: 'Excellence',
      description: 'We strive for excellence in every project, delivering results that exceed expectations and industry standards.',
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Reliability',
      description: 'Count on us for dependable solutions and consistent performance. We deliver what we promise, on time.',
    },
    {
      icon: 'fas fa-lightbulb',
      title: 'Creativity',
      description: 'We bring fresh ideas and innovative approaches to solve complex challenges and transform your vision into reality.',
    },
    {
      icon: 'fas fa-handshake',
      title: 'Partnership',
      description: 'We work as an extension of your team, fostering collaborative partnerships that drive mutual success.',
    },
  ]

  const whyChooseUs = [
    {
      icon: 'fas fa-laptop-code',
      title: 'Expert Developers',
      description: 'Our skilled team has expertise across modern technologies and frameworks.',
    },
    {
      icon: 'fas fa-clock',
      title: 'On-Time Delivery',
      description: 'We value your time and deliver projects within agreed timelines without compromising quality.',
    },
    {
      icon: 'fas fa-headset',
      title: 'Dedicated Support',
      description: 'Our support team is available around the clock to assist you with any questions or issues.',
    },
    {
      icon: 'fas fa-lock',
      title: 'Secure Solutions',
      description: 'We prioritize security in every solution, protecting your data and business assets.',
    },
  ]



  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      {/* Hero Section */}
      <section
        className="relative min-h-[60vh] bg-cover bg-center bg-no-repeat flex items-center justify-center overflow-hidden"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#8C52FF]/90 to-[#AB80FF]/80"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#0D1B3E]/30 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white py-8 md:py-12">
          <div className="animate-in fade-in duration-700">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">About Zayvora Tech</h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-white/90 leading-relaxed">
              A leading IT company delivering innovative software solutions and digital transformation services to businesses worldwide.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 justify-center">
              <a
                href={`https://wa.me/923251851838?text=${encodeURIComponent('Hello Zayvora Tech, I would like to know more about your services.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-6 py-3 bg-gradient-to-r from-[#25D366] to-[#1EBEA5] text-white font-bold rounded-xl hover:scale-[1.02] transition-all duration-300 shadow-lg flex items-center"
              >
                <i className="fab fa-whatsapp text-xl mr-2"></i>
                <span>WhatsApp</span>
              </a>

              <a
                href="/contact"
                className="group relative px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold rounded-xl hover:scale-[1.02] transition-all duration-300 shadow-lg flex items-center"
              >
                <i className="fas fa-envelope text-xl mr-2"></i>
                <span>Contact us</span>
              </a>
            </div> 
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <ScrollReveal
                key={index}
                delay={index * 0.1}
              >
                <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-brand-purple mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <ScrollReveal direction="right">
              <div
                className="bg-white rounded-2xl p-8 shadow-lg h-full"
              >
              <div className="w-16 h-16 bg-brand-purple/10 rounded-xl flex items-center justify-center mb-6">
                <i className="fas fa-bullseye text-3xl text-brand-purple"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To empower businesses with innovative technology solutions that drive growth, efficiency, and digital transformation. We strive to be a trusted technology partner, delivering exceptional software solutions that help our clients stay ahead in the digital age.
              </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left">
              <div
                className="bg-white rounded-2xl p-8 shadow-lg h-full"
              >
              <div className="w-16 h-16 bg-brand-purple/10 rounded-xl flex items-center justify-center mb-6">
                <i className="fas fa-eye text-3xl text-brand-purple"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become a globally recognized IT company known for delivering cutting-edge solutions that transform businesses and improve lives. We envision a future where technology enables businesses of all sizes to achieve their full potential.
              </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-brand-purple">Core Values</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {values.map((value, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div
                  className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300 h-full"
                >
                <div className="w-14 h-14 bg-brand-purple/10 rounded-xl flex items-center justify-center mb-4">
                  <i className={`${value.icon} text-2xl text-brand-purple`}></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-brand-purple">Zayvora Tech</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              What sets us apart from the rest
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow h-full"
                >
                <div className="w-12 h-12 bg-brand-purple/10 rounded-lg flex items-center justify-center mb-4">
                  <i className={`${item.icon} text-xl text-brand-purple`}></i>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-purple">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-white/80 mb-8 text-lg">
            Let's discuss how we can help transform your business with our IT solutions.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 bg-brand-lime text-gray-900 font-bold rounded-xl hover:scale-105 transition-transform"
            >
              Get Started
            </Link>
            <a
              href="/services"
              className="px-8 py-4 bg-white/10 border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition-colors"
            >
              Our Services
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}


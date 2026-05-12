'use client'

import ScrollReveal from '@/components/home/ScrollReveal'
import Link from 'next/link'
import { Rocket, Briefcase, Handshake, Zap, Target, Eye, Monitor, Clock, Headphones, Shield } from 'lucide-react'

export default function AboutPage() {
  const stats = [
    { number: '5+', label: 'Years Experience', icon: Rocket },
    { number: '500+', label: 'Projects Completed', icon: Briefcase },
    { number: '200+', label: 'Happy Clients', icon: Handshake },
    { number: '24/7', label: 'Customer Support', icon: Zap },
  ]

  const values = [
    {
      icon: Rocket,
      title: 'Innovation',
      description:
        'We build future-ready digital solutions with modern technologies and smart business strategies.',
    },
    {
      icon: Handshake,
      title: 'Customer Focus',
      description:
        'Your growth and satisfaction are always our top priorities in every project.',
    },
    {
      icon: Target,
      title: 'Excellence',
      description:
        'We deliver premium quality work for attention to detail and high performance.',
    },
    {
      icon: Shield,
      title: 'Reliability',
      description:
        'Businesses trust us because we provide dependable and scalable solutions.',
    },
    {
      icon: Eye,
      title: 'Creativity',
      description:
        'We transform unique ideas into engaging digital experiences that stand out.',
    },
    {
      icon: Zap,
      title: 'Growth',
      description:
        'Our goal is to help businesses grow faster through smart digital transformation.',
    },
  ]

  const whyChooseUs = [
    {
      icon: Monitor,
      title: 'Expert Developers',
      description:
        'Professional developers with modern tech expertise and real-world experience.',
    },
    {
      icon: Clock,
      title: 'On-Time Delivery',
      description:
        'We deliver high-quality projects on time without compromising performance.',
    },
    {
      icon: Headphones,
      title: 'Dedicated Support',
      description:
        'Friendly support team available to guide and help you anytime.',
    },
    {
      icon: Shield,
      title: 'Secure Solutions',
      description:
        'Security-focused systems that protect your business and customer data.',
    },
  ]

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#050507] text-white">

      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[85vh] items-center justify-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2070&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/70" />

        {/* GLOW EFFECTS */}
        <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-[#B5CC00]/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-[#7B2FBE]/30 blur-[140px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-5 py-2 text-sm font-medium text-[#B5CC00] backdrop-blur-xl">
              About Zayvora Tech
            </div>

            <h1 className="mt-6 text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Building The Future With{' '}
              <span className="bg-gradient-to-r from-[#B5CC00] to-[#8C52FF] bg-clip-text text-transparent">
                Smart Digital Solutions
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/70">
              We help businesses transform ideas into scalable digital experiences through modern technology, innovation, and growth-focused solutions.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href="https://wa.me/923235517140"
                target="_blank"
                className="rounded-2xl bg-gradient-to-r from-[#25D366] to-[#1EBEA5] px-8 py-4 font-bold text-white shadow-2xl transition-all duration-300 hover:scale-105"
              >
                WhatsApp Us
              </a>

              <Link
                href="/contact"
                className="rounded-2xl border border-white/10 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/20"
              >
                Contact Us
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* STATS */}
      <section className="relative py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 md:grid-cols-4">
          {stats.map((stat, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#B5CC00]/40 hover:bg-white/10">
                <stat.icon className="mx-auto mb-3 h-10 w-10 text-[#B5CC00]" />
                <div className="text-4xl font-black text-[#B5CC00]">
                  {stat.number}
                </div>
                <div className="mt-2 text-sm uppercase tracking-wide text-white/60">
                  {stat.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="relative py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-2">

          <ScrollReveal direction="right">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl transition-all duration-300 hover:border-[#B5CC00]/30">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#B5CC00]/10">
                <Target className="h-10 w-10 text-[#B5CC00]" />
              </div>

              <h2 className="mb-5 text-4xl font-black">
                Our Mission
              </h2>

              <p className="text-lg leading-8 text-white/70">
                Our mission is to empower businesses with innovative digital solutions that improve growth, efficiency, and online success through modern technology and smart strategies.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl transition-all duration-300 hover:border-[#8C52FF]/30">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#8C52FF]/10">
                <Eye className="h-10 w-10 text-[#8C52FF]" />
              </div>

              <h2 className="mb-5 text-4xl font-black">
                Our Vision
              </h2>

              <p className="text-lg leading-8 text-white/70">
                We envision a future where businesses of every size can leverage technology to unlock their full potential and create long-lasting digital impact.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* VALUES */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-4">

          <div className="mb-16 text-center">
            <h2 className="text-5xl font-black">
              Our{' '}
              <span className="bg-gradient-to-r from-[#B5CC00] to-[#8C52FF] bg-clip-text text-transparent">
                Core Values
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/60">
              The principles that drive our innovation and commitment to client success.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#B5CC00]/40 hover:bg-white/10">

                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-[#B5CC00]/20 to-[#8C52FF]/20">
                    <value.icon className="h-8 w-8 text-[#B5CC00]" />
                  </div>

                  <h3 className="mb-3 text-2xl font-bold">
                    {value.title}
                  </h3>

                  <p className="leading-7 text-white/65">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-4">

          <div className="mb-16 text-center">
            <h2 className="text-5xl font-black">
              Why Choose{' '}
              <span className="text-[#B5CC00]">Zayvora Tech</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/60">
              We combine innovation, creativity, and technical excellence to deliver premium digital experiences.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#8C52FF]/40 hover:bg-white/10">

                  <item.icon className="mb-5 h-12 w-12 text-[#8C52FF]" />

                  <h3 className="mb-3 text-2xl font-bold">
                    {item.title}
                  </h3>

                  <p className="leading-7 text-white/65">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-gradient-to-r from-[#7B2FBE] to-[#B5CC00]" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">

          <h2 className="text-5xl font-black text-white">
            Ready To Build Something Amazing?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/80">
            Let’s create powerful digital solutions that grow your business and help you stand out online.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <Link
              href="/contact"
              className="rounded-2xl bg-black px-8 py-4 font-bold text-white transition-all duration-300 hover:scale-105"
            >
              Get Started
            </Link>

            <Link
              href="/services"
              className="rounded-2xl border border-white/20 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/20"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}


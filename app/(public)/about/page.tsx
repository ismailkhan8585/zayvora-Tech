'use client'

import ScrollReveal from '@/components/home/ScrollReveal'
import Link from 'next/link'
import { Rocket, Briefcase, Handshake, Zap, Target, Eye, Monitor, Clock, Headphones, Shield } from 'lucide-react'

export default function AboutPage() {
  const stats = [
    { number: '5+', label: 'Years of Proven Results', icon: Rocket },
    { number: '500+', label: 'Projects Delivered On Time', icon: Briefcase },
    { number: '200+', label: 'Businesses Still Growing With Us', icon: Handshake },
    { number: '24/7', label: "Support — Because Business Doesn't Sleep", icon: Zap },
  ]

  const values = [
    {
      icon: Rocket,
      title: 'Innovation',
      description:
        "We Never Use Yesterday's Strategy — Technology evolves every 6 months. We stay ahead so your business always has the edge — not the catch-up.",
    },
    {
      icon: Handshake,
      title: 'Customer Focus',
      description:
        "Your Win Is Our Only Goal — We don't celebrate finishing a project. We celebrate when your sales go up and your business thrives.",
    },
    {
      icon: Target,
      title: 'Excellence',
      description:
        "Good Enough Is Never Enough — Every design, every post, every line of code passes our quality filter. If we wouldn't be proud to show it — you won't see it.",
    },
    {
      icon: Shield,
      title: 'Reliability',
      description:
        'We Do What We Say — Every Single Time — Deadlines are not suggestions. When we commit to something, consider it done.',
    },
    {
      icon: Eye,
      title: 'Creativity',
      description:
        "We Don't Copy Trends — We Start Them — Your brand deserves original thinking. We bring fresh, custom ideas to every brief.",
    },
    {
      icon: Zap,
      title: 'Growth',
      description:
        "We Think Like Your Co-Founder — We're not a vendor you email once a month. We are embedded in your growth — proactive, invested, and committed.",
    },
  ]

  const whyChooseUs = [
    {
      icon: Monitor,
      title: "A Team That's Done This 500+ Times",
      description:
        'Our developers, designers, and marketers have delivered across every industry. Your project is in expert hands from day one.',
    },
    {
      icon: Clock,
      title: 'Deadlines Are Sacred Here',
      description:
        "We've delivered 500+ projects. We know how to plan, execute, and deliver — without last-minute excuses or surprises.",
    },
    {
      icon: Headphones,
      title: 'Someone Who Actually Picks Up',
      description:
        'Your dedicated account manager knows your business. One call or WhatsApp message — and a real person who knows the answer responds.',
    },
    {
      icon: Shield,
      title: 'Your Business Data Is Safe With Us',
      description:
        'Enterprise-level security protocols on every website, app, and platform we build or manage. Non-negotiable.',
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
              The Digital Growth Partner Businesses Actually Stay With
            </div>

            <h1 className="mt-6 text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              We&apos;re Not Just Another Agency.{' '}
              <span className="bg-gradient-to-r from-[#B5CC00] to-[#8C52FF] bg-clip-text text-transparent">
                We&apos;re Your Digital Department.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/70">
              Founded by Jawad Khan, Zayvora Tech was built with one mission: to make sure no great business ever fails
              because of a weak online presence.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href="https://wa.me/923235517140"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-gradient-to-r from-[#25D366] to-[#1EBEA5] px-8 py-4 font-bold text-white shadow-2xl transition-all duration-300 hover:scale-105"
              >
                Say Hello on WhatsApp
              </a>

              <Link
                href="/contact"
                className="rounded-2xl border border-white/10 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/20"
              >
                Talk to Our Team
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
                To eliminate every digital obstacle standing between great entrepreneurs and their customers — so they can
                focus on building, while we handle the world seeing them.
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
                A world where no entrepreneur loses sleep over digital marketing, broken websites, dead stores, or
                invisible social media — because Zayvora Tech handles all of it. Permanently.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* VALUES */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-4">

          <div className="mb-16 text-center">
            <h2 className="text-3xl font-black sm:text-4xl lg:text-5xl">
              The Standards We Hold Ourselves To —{' '}
              <span className="bg-gradient-to-r from-[#B5CC00] to-[#8C52FF] bg-clip-text text-transparent">
                Every Project. Every Client. Every Day.
              </span>
            </h2>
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
              What You Actually Get When You{' '}
              <span className="text-[#B5CC00]">Work With Us</span>
            </h2>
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

          <h2 className="text-4xl font-black text-white sm:text-5xl">
            Let&apos;s Build Something That Actually Grows Your Business.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/80">
            You&apos;ve read about who we are. Now let&apos;s talk about what we can do for you — specifically.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <Link
              href="/contact"
              className="rounded-2xl bg-black px-8 py-4 font-bold text-white transition-all duration-300 hover:scale-105"
            >
              Get My Free Strategy Session
            </Link>

            <Link
              href="/services"
              className="rounded-2xl border border-white/20 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/20"
            >
              See Our Services →
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}


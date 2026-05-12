'use client'

import { useEffect, useState } from 'react'
import {
  BriefcaseBusiness,
  ShoppingBag,
  Share2,
  Megaphone,
  Code2,
  Wrench,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react'

const platformGroups = [
  {
    title: 'Business Profile',
    icon: BriefcaseBusiness,
    platforms: ['Company Website', 'Business Portfolio', 'Client Portal'],
  },
  {
    title: 'E-Commerce',
    icon: ShoppingBag,
    platforms: [
      'Daraz',
      'AliExpress / Alibaba',
      'Amazon',
      'Etsy',
      'eBay',
      'Facebook Shop',
      'TikTok Shop',
      'Shopify Stores',
    ],
  },
  {
    title: 'Social Media',
    icon: Share2,
    platforms: [
      'Facebook',
      'Instagram',
      'TikTok',
      'YouTube',
      'LinkedIn',
      'Twitter/X',
      'Pinterest',
      'Snapchat',
    ],
  },
  {
    title: 'Advertising',
    icon: Megaphone,
    platforms: ['Meta Ads Manager', 'TikTok Ads Manager', 'Google Ads', 'YouTube Ads'],
  },
  {
    title: 'Development',
    icon: Code2,
    platforms: ['WordPress', 'Shopify', 'WooCommerce', 'Next.js', 'React', 'Node.js', 'PHP / Laravel'],
  },
  {
    title: 'Business Tools',
    icon: Wrench,
    platforms: ['Zoom', 'Canva / Adobe', 'Meta Business Suite', 'Google Analytics', 'Seller Dashboards'],
  },
]

const stats = [
  ['50+', 'Platforms Mastered'],
  ['15+', 'E-Commerce Platforms'],
  ['8+', 'Social Networks'],
  ['7+', 'Tech Stacks'],
]

const PlatformsSection = () => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <section className="relative overflow-hidden bg-[#0A0A0F] py-16 md:py-24 lg:py-28">
      <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-[#B5CC00]/20 blur-[120px]" />
      <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-[#7B2FBE]/25 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <div className="mb-4 inline-flex rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-bold text-[#B5CC00] backdrop-blur-md">
            50+ Platforms We Handle
          </div>

          <h2 className="text-3xl font-black tracking-[-0.04em] text-white md:text-5xl">
            Platforms{' '}
            <span className="bg-gradient-to-r from-[#B5CC00] to-[#E8FF5A] bg-clip-text text-transparent">
              We Work On
            </span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-white/70 md:text-lg">
            We work across e-commerce, social media, advertising, development, and business tools to
            deliver complete digital solutions for modern brands.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {platformGroups.map((group, groupIndex) => {
            const Icon = group.icon

            return (
              <div
                key={group.title}
                className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.06] p-[1px] shadow-[0_20px_60px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#B5CC00]/40 hover:shadow-[0_28px_80px_rgba(181,204,0,0.12)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#B5CC00]/15 via-transparent to-[#7B2FBE]/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative flex h-full flex-col rounded-[27px] bg-[#11111A]/90 p-6">
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#B5CC00] to-[#D9F900] text-black shadow-[0_14px_35px_rgba(181,204,0,0.22)] transition-transform duration-300 group-hover:rotate-[-4deg] group-hover:scale-105">
                        <Icon className="h-7 w-7" />
                      </div>

                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/35">
                          Category 0{groupIndex + 1}
                        </p>
                        <h3 className="mt-1 text-xl font-black text-white">
                          {group.title}
                        </h3>
                      </div>
                    </div>

                    <ArrowUpRight className="h-5 w-5 text-white/30 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#B5CC00]" />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {group.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 text-center text-xs font-bold text-white/75 transition-all duration-200 hover:border-[#B5CC00]/40 hover:bg-[#B5CC00]/10 hover:text-white"
                        title={platform}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#B5CC00]" />
                        <span className="truncate">{platform}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-16 rounded-[30px] border border-white/10 bg-white/[0.06] p-5 shadow-[0_25px_70px_rgba(0,0,0,0.25)] backdrop-blur-xl md:p-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map(([number, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-[#0A0A0F]/60 p-5 text-center"
              >
                <div className="text-3xl font-black text-[#B5CC00] md:text-4xl">
                  {number}
                </div>
                <div className="mt-1 text-xs font-semibold text-white/55 md:text-sm">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PlatformsSection
'use client'

import Link from 'next/link'
import { ChevronRight, Sparkles } from 'lucide-react'

export default function ServicesPageHero() {
  return (
    <section className="relative min-h-[85vh] overflow-hidden bg-[#0A0A0F] lg:min-h-[78vh]">
      <div className="absolute left-6 top-20 hidden h-[320px] w-[320px] rounded-full bg-[#B5CC00]/15 blur-[100px] lg:block" />
      <div className="absolute bottom-10 right-6 hidden h-[400px] w-[400px] rounded-full bg-[#7B2FBE]/25 blur-[120px] lg:block" />

      <div className="relative z-10 mx-auto flex max-w-7xl min-h-[85vh] flex-col justify-center px-6 py-28 lg:min-h-[78vh] lg:py-24">
        <div className="max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold text-[#B5CC00] backdrop-blur-md sm:text-sm">
            <Sparkles className="h-4 w-4" />
            Every Service. One Team. Zero Gaps.
          </div>

          <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Every Digital Service Your Business Needs to Win Online — All Under One Roof.
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/75 sm:text-xl">
            We don&apos;t do one thing and do it okay. We do everything — exceptionally. From your first logo to your
            ten-thousandth online sale, Zayvora Tech is your complete digital team.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#B5CC00] px-8 py-4 font-bold text-black transition hover:bg-[#d3ec00]"
            >
              Get My Free Service Consultation
              <ChevronRight className="h-4 w-4" />
            </Link>
            <a
              href="#services-grid"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-8 py-4 font-bold text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              See All Services ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

'use client'

import { Sparkles } from 'lucide-react'

export default function ProjectsPageHero() {
  return (
    <section className="relative overflow-hidden bg-[#0A0A0F] py-24 lg:py-28">
      <div className="absolute left-10 top-16 h-64 w-64 rounded-full bg-[#B5CC00]/15 blur-[90px]" />
      <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-[#7B2FBE]/20 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-8">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold text-[#B5CC00] backdrop-blur-md sm:text-sm">
          <Sparkles className="h-4 w-4" />
          500+ Projects. Every One Delivered.
        </div>
        <h1 className="text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
          Real Work. Real Results. Real Clients.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
          We don&apos;t show you mockups and concept designs. We show you actual work delivered — for businesses exactly
          like yours.
        </p>
      </div>
    </section>
  )
}

'use client'

import { FormEvent, useState } from 'react'

export default function BlogNewsletter() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    const subject = encodeURIComponent('Weekly growth playbook signup')
    const body = encodeURIComponent(`Please add this email to the weekly playbook: ${email.trim()}`)
    window.location.href = `mailto:hello@zayvoratech.com?subject=${subject}&body=${body}`
  }

  return (
    <section className="mt-16 rounded-3xl border border-white/10 bg-gradient-to-br from-[#7B2FBE]/25 via-[#0A0A0F] to-[#B5CC00]/20 p-8 sm:p-10 md:p-12">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-black text-white sm:text-3xl md:text-4xl leading-tight">
          Get the Growth Tactics We Use for Our Own Clients — Free, Every Week.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
          Join 5,000+ entrepreneurs and business owners who get our weekly digital growth playbook — strategies, tools,
          and case studies delivered to your inbox.
        </p>
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch sm:justify-center">
          <label htmlFor="newsletter-email" className="sr-only">
            Your best email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(ev) => setEmail(ev.target.value)}
            placeholder="Your best email address"
            className="min-h-[52px] w-full rounded-2xl border border-white/15 bg-white/10 px-5 py-3 text-white placeholder:text-white/40 outline-none ring-0 focus:border-[#B5CC00] sm:max-w-md"
            required
          />
          <button
            type="submit"
            className="min-h-[52px] rounded-2xl bg-[#B5CC00] px-8 py-3 font-bold text-black transition hover:bg-[#d3ec00] sm:whitespace-nowrap"
          >
            Send Me the Playbook →
          </button>
        </form>
        <p className="mt-4 text-sm text-white/55">
          No spam. Unsubscribe in one click. We hate cluttered inboxes too.
        </p>
      </div>
    </section>
  )
}

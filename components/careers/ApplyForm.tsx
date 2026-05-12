'use client'

import { useState } from 'react'
import { useNotification } from '@/context/NotificationContext'

const APPLICATIONS_API = '/api/careers/applications'

interface ApplyFormProps {
  jobId: string | number
  jobTitle: string
}

interface ApplicationForm {
  name: string
  phone: string
  email: string
  facebook: string
  linkedin: string
  portfolio: string
  github: string
  description: string
  intro: string
  address: string
}

const initialForm: ApplicationForm = {
  name: '',
  phone: '',
  email: '',
  facebook: '',
  linkedin: '',
  portfolio: '',
  github: '',
  description: '',
  intro: '',
  address: '',
}

export default function ApplyForm({ jobId, jobTitle }: ApplyFormProps) {
  const [form, setForm] = useState<ApplicationForm>(initialForm)
  const [loading, setLoading] = useState(false)
  const { success, error: showError } = useNotification()

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.address.trim()) {
      showError('Please complete all required fields before submitting.')
      return
    }

    if (!validateEmail(form.email.trim())) {
      showError('Please enter a valid email address.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(APPLICATIONS_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          jobId: Number(jobId) || jobId,
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          facebook: form.facebook.trim(),
          linkedin: form.linkedin.trim(),
          portfolio: form.portfolio.trim(),
          github: form.github.trim(),
          description: form.description.trim(),
          intro: form.intro.trim(),
          address: form.address.trim(),
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result?.message || 'Failed to send application.')
      }

      setForm(initialForm)
      success('Application submitted successfully! We will review it shortly.')
    } catch (submitError) {
      const message = submitError instanceof Error ? submitError.message : 'Application submission failed.'
      showError(message)
      console.error('ApplyForm submit error:', submitError)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Apply for this role</h2>
        <p className="mt-2 text-sm text-slate-600">Complete the form below and our recruitment team will get in touch.</p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Full name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Muhammad Abdullah"
              className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Phone</span>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+923235517140"
              className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20"
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="abdullah032518@gmail.com"
              className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Address</span>
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="UMT, Johar Town, Lahore"
              className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20"
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">LinkedIn</span>
            <input
              type="text"
              name="linkedin"
              value={form.linkedin}
              onChange={handleChange}
              placeholder="linkedin.com/in/your-profile"
              className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">GitHub</span>
            <input
              type="text"
              name="github"
              value={form.github}
              onChange={handleChange}
              placeholder="github.com/yourhandle"
              className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20"
            />
          </label>
        </div>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">Portfolio</span>
          <input
            type="text"
            name="portfolio"
            value={form.portfolio}
            onChange={handleChange}
            placeholder="portfolio.zayvoratech.com"
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">Facebook</span>
          <input
            type="text"
            name="facebook"
            value={form.facebook}
            onChange={handleChange}
            placeholder="facebook.com/yourprofile"
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">Short introduction</span>
          <textarea
            name="intro"
            value={form.intro}
            onChange={handleChange}
            rows={3}
            placeholder="Tell us why you are a great fit for this role"
            className="mt-2 w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">Application details</span>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            placeholder="Add any experience, availability, or additional context for the hiring team"
            className="mt-2 w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20"
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center rounded-full bg-[#8C52FF] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#7B2FBE] disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {loading ? 'Submitting application...' : `Apply for ${jobTitle}`}
        </button>
      </form>
    </div>
  )
}

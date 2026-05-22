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
    <form className="space-y-6" onSubmit={handleSubmit}>
      {/* Required Fields */}
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Full name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Muhammad Abdullah"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20 hover:border-slate-400"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+923235517140"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20 hover:border-slate-400"
              required
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="abdullah032518@gmail.com"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20 hover:border-slate-400"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Address <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="UMT, Johar Town, Lahore"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20 hover:border-slate-400"
              required
            />
          </div>
        </div>
      </div>

      {/* Optional Fields */}
      <div className="space-y-4 border-t border-slate-200 pt-6">
        <p className="text-sm font-medium text-slate-700">Professional Links (Optional)</p>
        
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-600">LinkedIn</label>
            <input
              type="url"
              name="linkedin"
              value={form.linkedin}
              onChange={handleChange}
              placeholder="linkedin.com/in/your-profile"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20 hover:border-slate-400"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-600">GitHub</label>
            <input
              type="url"
              name="github"
              value={form.github}
              onChange={handleChange}
              placeholder="github.com/yourhandle"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20 hover:border-slate-400"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-600">Portfolio</label>
          <input
            type="url"
            name="portfolio"
            value={form.portfolio}
            onChange={handleChange}
            placeholder="portfolio.zayvoratech.com"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20 hover:border-slate-400"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-600">Facebook</label>
          <input
            type="url"
            name="facebook"
            value={form.facebook}
            onChange={handleChange}
            placeholder="facebook.com/yourprofile"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20 hover:border-slate-400"
          />
        </div>
      </div>

      {/* Text Areas */}
      <div className="space-y-4 border-t border-slate-200 pt-6">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Tell us about yourself</label>
          <textarea
            name="intro"
            value={form.intro}
            onChange={handleChange}
            rows={3}
            placeholder="Tell us why you are a great fit for this role"
            className="w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20 hover:border-slate-400"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Additional information</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            placeholder="Add any experience, availability, or additional context for the hiring team"
            className="w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20 hover:border-slate-400"
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#8C52FF] to-[#A2B52A] px-6 py-4 text-sm font-semibold text-white transition-all hover:from-[#7B2FBE] hover:to-[#91A02A] hover:scale-[1.02] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none"
      >
        {loading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Submitting application...
          </>
        ) : (
          `Apply for ${jobTitle}`
        )}
      </button>
    </form>
  )
}

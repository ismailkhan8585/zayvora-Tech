'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import ApplyForm from './ApplyForm'

const JOBS_API = '/api/careers/jobs'

export interface JobDetails {
  id: string | number
  title: string
  department?: string | null
  location?: string | null
  type?: string | null
  shortDescription?: string | null
  description?: string | null
  remote?: boolean | null
  responsibilities?: string[] | null
  requirements?: string[] | null
  benefits?: string[] | null
  postedDate?: string | null
}

interface CareerJobDetailProps {
  jobId: string
}

function normalizeJob(data: any, jobId: string): JobDetails | null {
  if (!data) return null
  if (Array.isArray(data)) {
    const found = data.find((item) => `${item.id}` === `${jobId}`)
    return found ? normalizeJob(found, jobId) : null
  }

  return {
    id: data.id,
    title: data.title || 'Open Role',
    department: data.department || data.team || 'General',
    location: data.location || data.city || 'Remote',
    type: data.type || data.jobType || 'Full-time',
    shortDescription: data.shortDescription || data.summary || null,
    description: data.description || data.longDescription || null,
    remote: data.remote ?? false,
    responsibilities: Array.isArray(data.responsibilities) ? data.responsibilities : data.responsibilities?.split('\n').filter(Boolean) || null,
    requirements: Array.isArray(data.requirements) ? data.requirements : data.requirements?.split('\n').filter(Boolean) || null,
    benefits: Array.isArray(data.benefits) ? data.benefits : data.benefits?.split('\n').filter(Boolean) || null,
    postedDate: data.postedDate || null,
  }
}

export default function CareerJobDetail({ jobId }: CareerJobDetailProps) {
  const [job, setJob] = useState<JobDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const fetchJob = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(`${JOBS_API}/${jobId}`, { signal: controller.signal })

        if (!response.ok) {
          const errorData = await response.json().catch(() => null)
          const message = errorData?.error || `Unable to load job details, status ${response.status}`
          throw new Error(message)
        }

        const data = await response.json()
        setJob(normalizeJob(data, jobId))
      } catch (fetchError) {
        if (!controller.signal.aborted) {
          setError(fetchError instanceof Error ? fetchError.message : 'Unable to load job details.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchJob()
    return () => controller.abort()
  }, [jobId])

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-lg">
            <div className="h-8 w-60 rounded-full bg-slate-200" />
            <div className="mt-6 h-5 w-1/2 rounded-full bg-slate-200" />
            <div className="mt-10 space-y-4">
              <div className="h-4 rounded-full bg-slate-200" />
              <div className="h-4 w-5/6 rounded-full bg-slate-200" />
              <div className="h-4 w-3/4 rounded-full bg-slate-200" />
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.5fr_0.9fr]">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-lg">
              <div className="h-5 w-48 rounded-full bg-slate-200" />
              <div className="mt-6 space-y-4">
                <div className="h-4 rounded-full bg-slate-200" />
                <div className="h-4 rounded-full bg-slate-200" />
                <div className="h-4 w-3/4 rounded-full bg-slate-200" />
              </div>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-lg">
              <div className="h-5 w-32 rounded-full bg-slate-200" />
              <div className="mt-6 space-y-3">
                <div className="h-4 rounded-full bg-slate-200" />
                <div className="h-4 rounded-full bg-slate-200" />
                <div className="h-4 rounded-full bg-slate-200" />
              </div>
            </div>
          </div>
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="min-h-screen bg-slate-50 py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-red-200 bg-white p-10 text-center shadow-lg">
          <span className="mb-4 inline-flex rounded-full bg-red-100 px-3 py-2 text-sm font-semibold text-red-700">
            <i className="fas fa-exclamation-triangle"></i>
            API error
          </span>
          <h1 className="text-3xl font-bold text-slate-900">Unable to load job details</h1>
          <p className="mt-4 text-slate-600">{error}</p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-full bg-[#8C52FF] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#7B2FBE]"
            >
              Retry
            </button>
            <Link href="/careers" className="rounded-full border border-slate-300 px-7 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
              Back to openings
            </Link>
          </div>
        </div>
      </main>
    )
  }

  if (!job) {
    return (
      <main className="min-h-screen bg-slate-50 py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-lg">
          <h1 className="text-3xl font-bold text-slate-900">Job not found</h1>
          <p className="mt-4 text-slate-600">The position you are looking for is not currently available.</p>
          <Link href="/careers" className="mt-8 inline-flex rounded-full border border-slate-300 px-7 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
            Back to careers
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 rounded-[2rem] bg-gradient-to-r from-[#8C52FF] to-[#A2B52A] p-10 text-white shadow-2xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/80">Career opportunity</p>
              <h1 className="mt-4 text-4xl font-bold leading-tight lg:text-5xl">{job.title}</h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/90">
                {job.shortDescription || job.description || 'Apply today to join our growing team at Zayvora Tech.'}
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-3xl bg-white/10 p-5 text-sm text-white shadow-xl backdrop-blur-md">
                <p className="font-semibold">Department</p>
                <p className="mt-2 text-lg">{job.department || 'General'}</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-5 text-sm text-white shadow-xl backdrop-blur-md">
                <p className="font-semibold">Location</p>
                <p className="mt-2 text-lg">{job.location || 'Remote'}</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-5 text-sm text-white shadow-xl backdrop-blur-md">
                <p className="font-semibold">Job Type</p>
                <p className="mt-2 text-lg">{job.type || 'Full-time'}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 inline-flex items-center gap-3 text-sm text-white/80">
            <i className="fas fa-calendar-alt"></i>
            <span>{job.postedDate ? `Posted ${job.postedDate}` : 'Posted recently'}</span>
          </div>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.4fr_0.9fr]">
          <section className="space-y-10">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-lg">
              <div className="mb-6 flex flex-wrap items-center gap-4">
                <span className="rounded-full bg-[#8C52FF]/10 px-4 py-2 text-sm font-semibold text-[#8C52FF]">
                  {job.type || 'Full-time'} role
                </span>
                <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                  {job.location || 'Remote'}
                </span>
              </div>
              <h2 className="text-2xl font-semibold text-slate-900">Role summary</h2>
              <p className="mt-4 text-slate-600 leading-relaxed">{job.description || 'This role is designed for ambitious professionals who want to build impactful solutions with Zayvora Tech.'}</p>
            </div>

            {job.responsibilities?.length ? (
              <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-lg">
                <h2 className="text-2xl font-semibold text-slate-900">Responsibilities</h2>
                <ul className="mt-6 space-y-3 text-slate-600">
                  {job.responsibilities.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-2.5 w-2.5 flex-shrink-0 rounded-full bg-[#8C52FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {job.requirements?.length ? (
              <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-lg">
                <h2 className="text-2xl font-semibold text-slate-900">Requirements</h2>
                <ul className="mt-6 space-y-3 text-slate-600">
                  {job.requirements.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-2.5 w-2.5 flex-shrink-0 rounded-full bg-[#A2B52A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {job.benefits?.length ? (
              <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-lg">
                <h2 className="text-2xl font-semibold text-slate-900">What we offer</h2>
                <ul className="mt-6 space-y-3 text-slate-600">
                  {job.benefits.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-2.5 w-2.5 flex-shrink-0 rounded-full bg-[#B5CC00]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>

          <aside className="space-y-8">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg">
              <div className="mb-6 flex items-center gap-3">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8C52FF]/10 text-[#8C52FF]">
                  <i className="fas fa-clipboard-list text-lg"></i>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Hiring for</p>
                  <p className="text-lg font-semibold text-slate-900">{job.title}</p>
                </div>
              </div>
              <div className="space-y-4 text-sm text-slate-600">
                <div className="flex items-center justify-between gap-2 rounded-3xl bg-slate-50 px-4 py-4">
                  <span className="font-medium text-slate-800">Department</span>
                  <span>{job.department || 'General'}</span>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-3xl bg-slate-50 px-4 py-4">
                  <span className="font-medium text-slate-800">Location</span>
                  <span>{job.location || 'Remote'}</span>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-3xl bg-slate-50 px-4 py-4">
                  <span className="font-medium text-slate-800">Job type</span>
                  <span>{job.type || 'Full-time'}</span>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-3xl bg-slate-50 px-4 py-4">
                  <span className="font-medium text-slate-800">Remote</span>
                  <span>{job.remote ? 'Available' : 'Not available'}</span>
                </div>
              </div>
            </div>

            <ApplyForm jobId={job.id} jobTitle={job.title} />
          </aside>
        </div>
      </div>
    </main>
  )
}

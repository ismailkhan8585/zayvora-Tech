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
      <main className="min-h-screen bg-white/10 py-24 px-4 sm:px-6 lg:px-8">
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
      <div className="mx-auto max-w-6xl">
        {/* Hero Section */}
        <div className="mb-12 rounded-[2rem] bg-gradient-to-r from-[#8C52FF] to-[#A2B52A] p-8 text-white shadow-2xl sm:p-12">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/80">Apply for this position</p>
            <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{job.title}</h1>
            <p className="mt-4 max-w-2xl mx-auto text-base leading-7 text-white/90">
              {job.shortDescription || job.description || 'Join our team and help build the future of digital solutions.'}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
                <i className="fas fa-suitcase"></i>
                {job.department || 'General'}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
                <i className="fas fa-map-marker-alt"></i>
                {job.location || 'Remote'}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
                <i className="fas fa-clock"></i>
                {job.type || 'Full-time'}
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          {/* Job Details */}
          <section className="space-y-6">
            {job.description ? (
              <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg">
                <h2 className="text-xl font-semibold text-slate-900 mb-4">About this role</h2>
                <p className="text-slate-600 leading-relaxed">{job.description}</p>
              </div>
            ) : null}

            {job.requirements?.length ? (
              <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg">
                <h2 className="text-xl font-semibold text-slate-900 mb-6">Requirements</h2>
                <ul className="space-y-3 text-slate-600">
                  {job.requirements.slice(0, 5).map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-[#A2B52A]" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {job.benefits?.length ? (
              <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg">
                <h2 className="text-xl font-semibold text-slate-900 mb-6">What we offer</h2>
                <ul className="space-y-3 text-slate-600">
                  {job.benefits.slice(0, 4).map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-[#8C52FF]" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>

          {/* Application Form */}
          <aside className="lg:sticky lg:top-8">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl">
              <div className="mb-6 text-center">
                <h2 className="text-2xl font-bold text-slate-900">Apply now</h2>
                <p className="mt-2 text-sm text-slate-600">Fill out the form below to submit your application</p>
              </div>
              <ApplyForm jobId={job.id} jobTitle={job.title} />
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}

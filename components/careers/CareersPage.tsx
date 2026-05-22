'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import JobCard, { Job } from './JobCard'
import JobSkeleton from './JobSkeleton'

const JOBS_API = '/api/careers/jobs'

const placeholderHeroBackground = 'linear-gradient(180deg, rgba(140,82,255,0.16), rgba(162,181,42,0.16)), radial-gradient(circle at top left, rgba(140,82,255,0.16), transparent 42%), radial-gradient(circle at bottom right, rgba(162,181,42,0.12), transparent 36%)'

export default function CareersPage() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [filtered, setFiltered] = useState<Job[]>([])
  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('All')
  const [location, setLocation] = useState('All')
  const [jobType, setJobType] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchJobs = async () => {
    const controller = new AbortController()
    try {
      setLoading(true)
      setError('')
      const response = await fetch(JOBS_API, { signal: controller.signal })
      if (!response.ok) {
        const errorData = await response.json().catch(() => null)
        const statusMessage = errorData?.error || `Unable to load jobs, status ${response.status}`
        throw new Error(statusMessage)
      }
      const data = await response.json()
      if (!Array.isArray(data)) throw new Error('Unexpected jobs response format')
      setJobs(data)
    } catch (fetchError) {
      if (!controller.signal.aborted) {
        const message = fetchError instanceof Error ? fetchError.message : 'Unable to load job listings.'
        setError(message)
      }
    } finally {
      if (!controller.signal.aborted) setLoading(false)
    }
  }

  useEffect(() => { fetchJobs() }, [])

  const departments = useMemo(() => {
    const values = jobs.map((job) => job.department?.trim()).filter(Boolean) as string[]
    return ['All', ...Array.from(new Set(values))]
  }, [jobs])

  const locations = useMemo(() => {
    const values = jobs.map((job) => job.location?.trim()).filter(Boolean) as string[]
    return ['All', ...Array.from(new Set(values))]
  }, [jobs])

  const jobTypes = useMemo(() => {
    const values = jobs.map((job) => job.type?.trim()).filter(Boolean) as string[]
    return ['All', ...Array.from(new Set(values))]
  }, [jobs])

  useEffect(() => {
    const term = search.trim().toLowerCase()
    const filteredJobs = jobs.filter((job) => {
      const matchesSearch =
        !term ||
        job.title.toLowerCase().includes(term) ||
        job.department?.toLowerCase().includes(term) ||
        job.location?.toLowerCase().includes(term) ||
        job.type?.toLowerCase().includes(term) ||
        job.shortDescription?.toLowerCase().includes(term) ||
        job.description?.toLowerCase().includes(term)
      const matchesDepartment = department === 'All' || job.department === department
      const matchesLocation = location === 'All' || job.location === location
      const matchesType = jobType === 'All' || job.type === jobType
      return matchesSearch && matchesDepartment && matchesLocation && matchesType
    })
    setFiltered(filteredJobs)
  }, [jobs, search, department, location, jobType])

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden bg-slate-950 text-white"
        style={{ backgroundImage: placeholderHeroBackground }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(140,82,255,0.35),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(162,181,42,0.35),_transparent_30%)] opacity-90" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-12 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-8">
              <p className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/95 shadow-sm backdrop-blur-sm transition-all hover:bg-white/20">
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#A2B52A] animate-pulse" />
                We&apos;re Hiring — And We&apos;re Picky About It
              </p>
              <div className="space-y-5">
                <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
                  Don&apos;t Just Find a Job. <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A2B52A] to-[#8C52FF]">Build a Career</span> That Matters.
                </h1>
                <p className="max-w-2xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
                  At Zayvora Tech, you don&apos;t join a company — you join a mission. We&apos;re building Pakistan&apos;s
                  most complete digital growth agency, and we want builders, creators, and obsessives to do it with us.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="#jobs"
                  className="inline-flex items-center justify-center rounded-full bg-[#A2B52A] px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-xl shadow-[#A2B52A]/30 transition-all hover:bg-[#b6d832] hover:scale-105 hover:shadow-2xl"
                >
                  Browse open roles
                  <i className="fas fa-arrow-down ml-2 text-xs"></i>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/20 hover:scale-105 backdrop-blur-sm"
                >
                  Contact recruiting
                </Link>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/10 backdrop-blur-xl sm:p-8 transition-all hover:bg-white/10 hover:border-white/20">
              <p className="text-lg font-bold text-white">Why Join Us</p>
              <ul className="mt-5 space-y-3 text-sm font-semibold text-slate-200">
                <li className="flex items-center gap-2 transition-all hover:translate-x-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A2B52A]" />
                  You Learn Faster Here
                </li>
                <li className="flex items-center gap-2 transition-all hover:translate-x-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A2B52A]" />
                  You Grow With the Company
                </li>
                <li className="flex items-center gap-2 transition-all hover:translate-x-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A2B52A]" />
                  You Work on Real Impact
                </li>
                <li className="flex items-center gap-2 transition-all hover:translate-x-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A2B52A]" />
                  You&apos;re Treated Like an Adult
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Join Us ── */}
      <section id="why-join-us" className="border-t border-white/10 bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <h2 className="text-center text-2xl font-extrabold sm:text-3xl lg:text-4xl">Why Join Us</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {[
              {
                title: 'You Learn Faster Here',
                body: "You'll work across real client accounts, real platforms, and real results — not theoretical projects.",
              },
              {
                title: 'You Grow With the Company',
                body: 'We promote from within. The people who joined us first are managing teams today.',
              },
              {
                title: 'You Work on Real Impact',
                body: 'Our clients are manufacturers, entrepreneurs, and business owners trying to build something real. Your work changes their lives.',
              },
              {
                title: "You're Treated Like an Adult",
                body: 'Flexible work, honest feedback, and a culture where good ideas win — regardless of seniority.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition hover:border-[#A2B52A]/40 sm:p-8"
              >
                <h3 className="text-lg font-bold text-[#A2B52A] sm:text-xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Jobs ── */}
      <section id="jobs" className="py-16 px-4 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 sm:text-sm">
                Open positions
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl">
                Find your perfect career match.
              </h2>
            </div>
            <div className="self-start rounded-full bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm sm:self-auto">
              {loading
                ? 'Fetching roles...'
                : `${filtered.length} ${filtered.length === 1 ? 'role' : 'roles'} available`}
            </div>
          </div>

          {/* Filters */}
          <div className="mb-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Search</label>
                <input
                  type="text"
                  placeholder="Search roles..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#8C52FF] focus:bg-white focus:ring-2 focus:ring-[#8C52FF]/20"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Department</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#8C52FF] focus:bg-white focus:ring-2 focus:ring-[#8C52FF]/20"
                >
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Location</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#8C52FF] focus:bg-white focus:ring-2 focus:ring-[#8C52FF]/20"
                >
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Job Type</label>
                <select
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#8C52FF] focus:bg-white focus:ring-2 focus:ring-[#8C52FF]/20"
                >
                  {jobTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <JobSkeleton key={index} />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-[2rem] border border-red-200 bg-red-50 p-8 text-center text-slate-900 shadow-sm">
              <p className="text-lg font-semibold">Unable to load jobs</p>
              <p className="mt-3 text-sm text-slate-700">{error}</p>
              <button
                type="button"
                onClick={fetchJobs}
                className="mt-6 inline-flex rounded-full bg-[#8C52FF] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#7B2FBE]"
              >
                Retry loading jobs
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900 sm:text-2xl">No matching roles found</h3>
              <p className="mt-3 text-sm text-slate-600">
                Try adjusting your search or filter options to discover more opportunities.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((job) => (
                <JobCard key={`${job.id}`} job={job} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="border-t border-slate-200 bg-gradient-to-br from-[#8C52FF]/10 via-slate-50 to-[#A2B52A]/10 py-16 px-4 sm:px-6 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl lg:text-4xl">
            Think You Have What It Takes?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-700 sm:mt-5 sm:text-lg">
            We don&apos;t just hire skills — we hire people who want to build something extraordinary. If that&apos;s
            you, we want to hear from you.
          </p>
          <Link
            href="#jobs"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#8C52FF] to-[#A2B52A] px-8 py-4 text-sm font-bold text-white shadow-lg transition-all hover:from-[#7B2FBE] hover:to-[#91A02A] hover:scale-105 hover:shadow-xl sm:mt-10 sm:px-10 sm:text-base"
          >
            Apply Now — Show Us What You&apos;ve Got
            <i className="fas fa-arrow-right ml-2 text-xs transition-transform hover:translate-x-1"></i>
          </Link>
        </div>
      </section>

    </main>
  )
}

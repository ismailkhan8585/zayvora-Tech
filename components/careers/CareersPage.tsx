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

      const response = await fetch(JOBS_API, {
        signal: controller.signal,
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => null)
        const statusMessage = errorData?.error || `Unable to load jobs, status ${response.status}`
        throw new Error(statusMessage)
      }

      const data = await response.json()

      if (!Array.isArray(data)) {
        throw new Error('Unexpected jobs response format')
      }

      setJobs(data)
    } catch (fetchError) {
      if (!controller.signal.aborted) {
        const message = fetchError instanceof Error ? fetchError.message : 'Unable to load job listings.'
        setError(message)
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false)
      }
    }
  }

  useEffect(() => {
    fetchJobs()
  }, [])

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
      <section
        className="relative overflow-hidden bg-slate-950 text-white"
        style={{ backgroundImage: placeholderHeroBackground }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(140,82,255,0.35),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(162,181,42,0.35),_transparent_30%)] opacity-90" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-8">
              <p className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.26em] text-white/85 shadow-sm">
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#A2B52A]" />
                Join the Zayvora Tech team
              </p>
              <div className="space-y-6">
                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Build your career at the forefront of digital innovation.
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl">
                  Explore open roles, connect with our talent team, and submit your application with a single modern experience crafted to reflect Zayvora Tech’s premium brand.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  href="#jobs"
                  className="inline-flex items-center justify-center rounded-full bg-[#A2B52A] px-8 py-4 text-sm font-semibold text-slate-950 shadow-xl shadow-[#A2B52A]/30 transition hover:bg-[#b6d832]"
                >
                  Browse open roles
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  Contact recruiting
                </Link>
              </div>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/10 backdrop-blur-xl">
              <div className="space-y-4">
                <div className="text-sm uppercase tracking-[0.28em] text-white/70">Why Zayvora Tech</div>
                <div className="space-y-4 text-slate-200">
                  <p>Grow with a team that builds enterprise-grade products, cloud-first platforms, and award-winning digital experiences.</p>
                  <p>Enjoy a hybrid-friendly work culture, strong mentorship, and hands-on access to modern engineering and design systems.</p>
                </div>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {['Global teams', 'Flexible work', 'Competitive pay', 'Continuous learning'].map((item) => (
                  <div key={item} className="rounded-3xl bg-white/10 px-5 py-4 text-sm text-white/90">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="jobs" className="py-16 px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Open positions</p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">Find your perfect career match.</h2>
              <p className="mt-3 max-w-2xl text-slate-600">Search available roles by department, location, or job type and explore the responsibilities, requirements, and application details.</p>
            </div>
            <div className="rounded-full bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm">
              {loading ? 'Fetching roles...' : `${filtered.length} ${filtered.length === 1 ? 'role' : 'roles'} available`}
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.5fr_0.9fr]">
            <div className="grid gap-4">
              <div className="grid gap-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Search</span>
                  <input
                    type="text"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search titles, skills, or keywords"
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Department</span>
                  <select
                    value={department}
                    onChange={(event) => setDepartment(event.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20"
                  >
                    {departments.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Location</span>
                  <select
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20"
                  >
                    {locations.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Job type</span>
                  <select
                    value={jobType}
                    onChange={(event) => setJobType(event.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#8C52FF] focus:ring-2 focus:ring-[#8C52FF]/20"
                  >
                    {jobTypes.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid gap-5">
                {loading ? (
                  Array.from({ length: 6 }).map((_, index) => <JobSkeleton key={index} />)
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
                    <span className="inline-flex items-center justify-center rounded-full bg-[#8C52FF]/10 px-3 py-2 text-sm font-semibold text-[#8C52FF]">
                      <i className="fas fa-search"></i>
                    </span>
                    <h3 className="mt-6 text-2xl font-semibold text-slate-900">No matching roles found</h3>
                    <p className="mt-3 text-sm text-slate-600">Try adjusting your search or filter options to discover more opportunities.</p>
                  </div>
                ) : (
                  <div className="grid gap-5 md:grid-cols-2">
                    {filtered.map((job) => (
                      <JobCard key={`${job.id}`} job={job} />
                    ))}
                  </div>
                )}
              </div>
            </div>

            <aside className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-900">Jumpstart your application</h3>
                <p className="text-sm leading-6 text-slate-600">Select a role to view details and send your application with the integrated form on the job page.</p>
              </div>
              <div className="rounded-[2rem] bg-slate-50 p-6 text-sm text-slate-700">
                <p className="font-semibold text-slate-900">Top hiring categories</p>
                <ul className="mt-4 space-y-3">
                  {['Engineering', 'Design', 'Product', 'Operations'].map((section) => (
                    <li key={section} className="flex items-center gap-3">
                      <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#8C52FF]" />
                      {section}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[2rem] bg-gradient-to-br from-[#8C52FF]/10 to-[#A2B52A]/10 p-6 text-slate-700">
                <p className="text-sm font-semibold">New roles added weekly.</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">Stay current with fresh opportunities across our engineering, cloud, and design teams.</p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  )
}

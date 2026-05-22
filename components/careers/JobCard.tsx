'use client'

import Link from 'next/link'

export interface Job {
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
  postedDate?: string | null
}

interface JobCardProps {
  job: Job
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-[#8C52FF]/20">
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 transition-colors group-hover:bg-[#8C52FF]/10 group-hover:text-[#8C52FF]">
          <i className="fas fa-suitcase text-slate-400 transition-colors group-hover:text-[#8C52FF]"></i>
          {job.department || 'General'}
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 transition-colors group-hover:bg-[#A2B52A]/10 group-hover:text-[#A2B52A]">
          <i className="fas fa-map-marker-alt text-slate-400 transition-colors group-hover:text-[#A2B52A]"></i>
          {job.location || 'Remote'}
        </span>
      </div>

      <h3 className="text-xl font-semibold text-slate-900 transition-colors duration-300 group-hover:text-[#8C52FF]">
        {job.title}
      </h3>

      <div className="mt-3 flex flex-wrap gap-2 text-sm text-slate-500">
        <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-medium transition-colors group-hover:border-[#8C52FF]/30 group-hover:bg-[#8C52FF]/5">
          {job.type || 'Full-time'}
        </span>
        {job.remote ? (
          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-medium transition-colors group-hover:border-[#A2B52A]/30 group-hover:bg-[#A2B52A]/5">
            Remote
          </span>
        ) : null}
      </div>

      <p className="mt-5 text-sm leading-relaxed text-slate-600 min-h-[72px]">
        {job.shortDescription || job.description || 'No description available for this position.'}
      </p>

      <div className="mt-6 flex items-center justify-between gap-4">
        <Link
          href={`/careers/${job.id}`}
          className="text-sm font-semibold text-[#8C52FF] transition-all hover:text-[#7B2FBE] hover:scale-105"
        >
          View details
        </Link>

        <Link
          href={`/careers/${job.id}`}
          className="inline-flex items-center rounded-full bg-[#8C52FF] px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-[#7B2FBE] hover:scale-105 hover:shadow-lg"
        >
          Apply now
          <i className="fas fa-arrow-right ml-2 text-xs transition-transform group-hover:translate-x-1"></i>
        </Link>
      </div>
    </article>
  )
}

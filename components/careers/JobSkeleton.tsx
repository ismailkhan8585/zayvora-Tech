'use client'

export default function JobSkeleton() {
  return (
    <div className="animate-pulse rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg">
      <div className="h-4 w-32 rounded-full bg-slate-200" />
      <div className="mt-4 h-6 w-3/4 rounded-full bg-slate-200" />
      <div className="mt-4 flex flex-wrap gap-2">
        <div className="h-8 w-20 rounded-full bg-slate-200" />
        <div className="h-8 w-24 rounded-full bg-slate-200" />
      </div>
      <div className="mt-5 space-y-3">
        <div className="h-3 rounded-full bg-slate-200" />
        <div className="h-3 rounded-full bg-slate-200 w-5/6" />
      </div>
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="h-10 w-24 rounded-full bg-slate-200" />
        <div className="h-10 w-32 rounded-full bg-slate-200" />
      </div>
    </div>
  )
}

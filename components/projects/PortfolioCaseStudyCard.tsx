export interface CaseStudy {
  industry: string
  problem: string
  whatWeDid: string
  result: string
}

export default function PortfolioCaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-md transition hover:border-[#B5CC00]/40 hover:shadow-lg md:p-8">
      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Client industry</p>
      <p className="mt-1 text-sm font-semibold text-[#7B2FBE]">{study.industry}</p>
      <h3 className="mt-4 text-xs font-bold uppercase tracking-wide text-slate-900">The problem</h3>
      <p className="mt-1 text-sm leading-relaxed text-slate-600">{study.problem}</p>
      <h3 className="mt-4 text-xs font-bold uppercase tracking-wide text-slate-900">What we did</h3>
      <p className="mt-1 text-sm leading-relaxed text-slate-600">{study.whatWeDid}</p>
      <h3 className="mt-4 text-xs font-bold uppercase tracking-wide text-[#b5cc00]">The result</h3>
      <p className="mt-1 text-sm font-semibold leading-relaxed text-slate-800">{study.result}</p>
    </article>
  )
}

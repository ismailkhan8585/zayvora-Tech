import Link from 'next/link'

export const metadata = {
  title: 'Case Studies & Results | Zayvora Tech',
  description:
    'Real results from real clients — see how Zayvora Tech grew businesses across Pakistan with e-commerce, social media, websites, and paid ads. Specific numbers. Zero fluff.',
}

const caseStudies = [
  {
    client: 'Fashion Brand — Lahore, Pakistan',
    problem: 'No online presence, selling only through local retailers.',
    solution:
      'Built Shopify store, set up Daraz page, ran Meta ads, managed daily social content.',
    result: '47% increase in online sales in 90 days. 6x ROAS on ad spend.',
    quote:
      'Zayvora Tech turned our dead Facebook page into our biggest sales channel.',
  },
  {
    client: 'Industrial Supplier — Faisalabad, Pakistan',
    problem: 'Website traffic was low and inquiries were inconsistent.',
    solution:
      'Rebuilt the site with conversion-focused copy, launched Google Search ads, and optimized product listings for B2B buyers.',
    result: '73% more qualified leads in 60 days. 4x increase in quote requests.',
    quote:
      'They gave our website a sales engine instead of a brochure.',
  },
  {
    client: 'Food Packaging Company — Karachi, Pakistan',
    problem: 'No digital sales funnel and weak brand recall online.',
    solution:
      'Designed a strong brand story, launched Instagram and LinkedIn campaigns, and created targeted remarketing funnels.',
    result: 'Lead conversion improved by 32%. New client meetings grew 5x.',
    quote:
      'Every campaign made us more visible to the customers we actually need.',
  },
  {
    client: 'IT Service Provider — Islamabad, Pakistan',
    problem: 'Strong service offering, but no reliable way to book calls.',
    solution:
      'Built a high-performance website, added a booking workflow, and ran paid ads to promote high-value packages.',
    result: 'Booked calls increased by 210% in 90 days. Website engagement doubled.',
    quote:
      'Their work changed how we attract clients — fewer cold calls, more quality meetings.',
  },
]

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-[#050507] text-white">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(181,204,0,0.18),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(123,47,190,0.2),_transparent_28%),#050507] px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="mb-4 inline-flex rounded-full border border-[#B5CC00]/20 bg-[#B5CC00]/10 px-4 py-2 text-sm font-semibold text-[#B5CC00]">
              Real Clients. Real Numbers. Real Results.
            </p>
            <h1 className="text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">
              Real Clients. Real Numbers. Real Results.
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/70 sm:text-xl">
              We don't ask you to take our word for it. We show you the exact results we generated — industry by industry, service by service.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#06060d] px-6 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl grid gap-6 md:grid-cols-2">
          {caseStudies.map((study) => (
            <article key={study.client} className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-xl shadow-black/10 transition hover:-translate-y-1">
              <div className="text-[#B5CC00] text-sm font-semibold uppercase tracking-[0.24em]">{study.client}</div>
              <div className="mt-4 text-sm uppercase tracking-[0.24em] text-white/50">Problem</div>
              <p className="mt-2 text-lg font-semibold text-white">{study.problem}</p>

              <div className="mt-6 text-sm uppercase tracking-[0.24em] text-white/50">Our Solution</div>
              <p className="mt-2 leading-7 text-white/70">{study.solution}</p>

              <div className="mt-6 text-sm uppercase tracking-[0.24em] text-white/50">The Result</div>
              <p className="mt-2 text-lg font-semibold text-white">{study.result}</p>

              <blockquote className="mt-6 rounded-3xl border border-white/10 bg-[#0f0f14] p-6 text-white/80">
                “{study.quote}”
              </blockquote>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#07070d] px-6 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl rounded-[32px] border border-white/10 bg-white/5 p-10 text-center shadow-2xl shadow-black/10">
          <h2 className="text-3xl font-black sm:text-4xl">Want Results Like These?</h2>
          <p className="mt-4 text-lg leading-8 text-white/70">
            If your business needs the same clarity, growth, and measurable momentum, we have a strategy ready to begin.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex rounded-full bg-gradient-to-r from-[#b5cc00] to-[#7b2fbe] px-8 py-4 text-base font-bold text-black transition hover:opacity-95"
          >
            Get Your Free Digital Audit →
          </Link>
        </div>
      </section>
    </main>
  )
}

import Link from 'next/link'

export const metadata = {
  title: 'Testimonials & Reviews | Zayvora Tech',
  description:
    'See what 200+ businesses say about working with Zayvora Tech. Real client reviews with real names, real businesses, and real results from across Pakistan.',
}

const testimonials = [
  {
    name: 'Ayesha Malik',
    business: 'Areeba Textiles',
    city: 'Lahore',
    quote:
      'Before Zayvora Tech, we had a great product and zero online customers. Within 90 days they had our Daraz store live, our social growing daily, and our first international inquiry. They changed our business.',
  },
  {
    name: 'Fahad Shah',
    business: 'K-tech Packaging',
    city: 'Karachi',
    quote:
      'In the first 60 days they increased our qualified leads by 3x and helped us sign two clients with higher-margin contracts. Their team is the reason our sales pipeline is full.',
  },
  {
    name: 'Saba Rehman',
    business: 'Nature & Co Foods',
    city: 'Islamabad',
    quote:
      'Our website used to be invisible. Zayvora Tech rebuilt it, started ads, and delivered a 68% growth in traffic and a 52% rise in orders in just three months.',
  },
  {
    name: 'Waseem Ahmed',
    business: 'Elite Logistics',
    city: 'Faisalabad',
    quote:
      'Their growth team made our brand visible on every platform that mattered. We now win larger contracts with confidence and measurable ROI every month.',
  },
]

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-[#050507] text-white">
      <section className="overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(181,204,0,0.18),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(123,47,190,0.2),_transparent_28%),#050507] px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl text-center">
          <span className="inline-flex rounded-full border border-[#B5CC00]/20 bg-[#B5CC00]/10 px-4 py-2 text-sm font-semibold text-[#B5CC00]">
            500+ Businesses Trust Zayvora Tech
          </span>
          <h1 className="mt-6 text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">
            500+ Businesses Trust Zayvora Tech. Here&apos;s What They Say.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/70">
            Real client reviews with real names, real businesses, and real results from across Pakistan.
          </p>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid gap-6 lg:grid-cols-2">
          {testimonials.map((item) => (
            <div key={item.name} className="rounded-[32px] border border-white/10 bg-[#0f0f14] p-8 shadow-xl shadow-black/20 transition hover:-translate-y-1">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B5CC00]/10 text-xl font-bold text-[#B5CC00]">
                  {item.name.split(' ').map((word) => word[0]).join('')}
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-white">{item.name}</h2>
                  <p className="text-sm text-white/60">
                    {item.business} — {item.city}
                  </p>
                </div>
              </div>
              <div className="mt-6 text-xl leading-9 text-white/90">★★★★★</div>
              <p className="mt-6 text-base leading-8 text-white/70">“{item.quote}”</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#07070d] px-6 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl rounded-[32px] border border-white/10 bg-white/5 p-10 text-center shadow-2xl shadow-black/10">
          <h2 className="text-3xl font-black sm:text-4xl">Join 200+ Growing Businesses.</h2>
          <p className="mt-4 text-lg leading-8 text-white/70">
            Book a quick call and we&apos;ll show you how your business can achieve the same growth with a tested digital system.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex rounded-full bg-gradient-to-r from-[#b5cc00] to-[#7b2fbe] px-8 py-4 text-base font-bold text-black transition hover:opacity-95"
          >
            Get Your Free Strategy Call →
          </Link>
        </div>
      </section>
    </main>
  )
}

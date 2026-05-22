import Link from 'next/link'

export const metadata = {
  title: 'Pricing | Zayvora Tech',
  description:
    'Zayvora Tech pricing plans — Starter PKR 25,000/mo to Enterprise custom. No hidden fees. No lock-in. Real human specialists on every plan. See what\'s included.',
}

const pricingPlans = [
  {
    name: 'Starter',
    price: 'PKR 25,000/mo',
    tagline: 'Launch Your Digital Presence',
    description:
      'Perfect for new businesses, solo founders, and small brands ready to get online.',
    features: [
      'Website or landing page setup',
      'Basic social media management',
      'Month 1 growth strategy',
      'Monthly performance report',
    ],
  },
  {
    name: 'Growth',
    price: 'PKR 55,000/mo',
    tagline: 'Scale What\'s Working',
    badge: 'MOST POPULAR — 60% of our clients choose this',
    description:
      'For businesses ready to grow fast with paid ads, better branding, and stronger digital reach.',
    features: [
      'Advanced website optimization',
      'Paid media strategy & management',
      'Weekly content and engagement',
      'Dedicated growth manager',
    ],
  },
  {
    name: 'Professional',
    price: 'PKR 100,000/mo',
    tagline: 'Dominate Your Market',
    description:
      'For serious brands ready to become the undisputed #1 in their niche.',
    features: [
      'Full digital growth stack',
      'Conversion and CRO campaigns',
      'Priority support and weekly reviews',
      'Multi-platform growth execution',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    tagline: 'Built Around Your Business',
    description:
      'Custom strategies for multi-brand companies and international scaling.',
    features: [
      'Custom growth roadmap',
      'Dedicated enterprise team',
      'Advanced analytics & reporting',
      'Global-scale campaign execution',
    ],
    isEnterprise: true,
  },
]

const comparisonRows = [
  { label: 'Cost', internal: 'Fixed monthly plan', inHouse: 'Salary + benefits + overhead' },
  { label: 'Time to Deploy', internal: 'Ready in days, not months', inHouse: 'Hiring and onboarding takes weeks' },
  { label: 'Platforms Covered', internal: 'Web, social, ads, stores, branding', inHouse: 'Limited to one or two specialists' },
  { label: 'Accountability', internal: 'One team, one fee, one owner', inHouse: 'Split responsibility, unclear ownership' },
  { label: 'Scalability', internal: 'Flexible plans and fast ramp-up', inHouse: 'Slow growth and higher payroll risk' },
]

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[#050507] text-white">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(181,204,0,0.18),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(123,47,190,0.2),_transparent_28%),#050507] px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl text-center">
          <span className="inline-flex rounded-full border border-[#B5CC00]/20 bg-[#B5CC00]/10 px-4 py-2 text-sm font-semibold text-[#B5CC00]">
            Pricing with No Hidden Fees
          </span>
          <h1 className="mt-6 text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">
            Pick Your Growth Plan — No Hidden Fees. Ever.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/70 sm:text-xl">
            Every plan includes real human specialists — not bots, not interns, not templates. Professionals who are accountable for your results.
          </p>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid gap-6 lg:grid-cols-4">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-[32px] border border-white/10 bg-[#0f0f14] p-8 shadow-xl shadow-black/20 transition hover:-translate-y-1 ${plan.badge ? 'ring-2 ring-[#B5CC00]/40' : ''}`}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black text-white">{plan.name}</h2>
                  <p className="mt-2 text-sm uppercase tracking-[0.24em] text-white/50">{plan.tagline}</p>
                </div>
                {plan.badge ? (
                  <span className="rounded-full bg-[#B5CC00]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B5CC00]">
                    {plan.badge}
                  </span>
                ) : null}
              </div>

              <div className="mt-8">
                <p className="text-4xl font-black text-white">{plan.price}</p>
                <p className="mt-3 text-base leading-7 text-white/60">{plan.description}</p>
              </div>

              <ul className="mt-8 space-y-3 text-sm text-white/70">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-1 block h-2.5 w-2.5 rounded-full bg-[#B5CC00]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                {plan.isEnterprise ? (
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-bold text-[#111111] transition hover:opacity-95"
                  >
                    Let&apos;s Talk →
                  </Link>
                ) : (
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#b5cc00] to-[#7b2fbe] px-5 py-3 text-sm font-bold text-black transition hover:opacity-95"
                  >
                    Choose {plan.name}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#06060c] px-6 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl rounded-[32px] border border-white/10 bg-white/5 p-10 shadow-2xl shadow-black/10">
          <h2 className="text-3xl font-black sm:text-4xl">Zayvora Tech vs. Hiring In-House</h2>
          <div className="mt-8 overflow-x-auto rounded-[28px] border border-white/10 bg-[#050507]
            text-sm text-white/80 shadow-inner shadow-black/20">
            <table className="min-w-full divide-y divide-white/10 text-left">
              <thead>
                <tr>
                  <th className="px-6 py-4 text-sm font-semibold uppercase tracking-[0.24em] text-white/60">What</th>
                  <th className="px-6 py-4 text-sm font-semibold uppercase tracking-[0.24em] text-white/60">Zayvora Tech</th>
                  <th className="px-6 py-4 text-sm font-semibold uppercase tracking-[0.24em] text-white/60">Hiring In-House</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="border-t border-white/5 last:border-b-0">
                    <td className="px-6 py-5 font-semibold text-white">{row.label}</td>
                    <td className="px-6 py-5 text-white/70">{row.internal}</td>
                    <td className="px-6 py-5 text-white/70">{row.inHouse}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl rounded-[32px] border border-white/10 bg-[#0f0f14] p-10 shadow-2xl shadow-black/10">
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <h3 className="text-3xl font-black">No lock-in. No surprises.</h3>
              <p className="mt-4 text-lg leading-8 text-white/70">
                No long-term lock-in on Starter plans. Cancel anytime with 30 days notice. Not sure which plan? WhatsApp us — we&apos;ll tell you exactly what you need. Honestly.
              </p>
            </div>
            <div className="flex items-center justify-center">
              <Link
                href="https://wa.me/923235517140"
                className="inline-flex rounded-full bg-gradient-to-r from-[#25D366] to-[#1EBEA5] px-8 py-4 text-base font-bold text-black transition hover:opacity-95"
              >
                WhatsApp Us for Plan Advice
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

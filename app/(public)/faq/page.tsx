import Link from 'next/link'

export const metadata = {
  title: 'FAQ | Zayvora Tech',
  description:
    'Answers to the most common questions about working with Zayvora Tech — pricing, results timeline, contracts, account management, and what makes us different.',
}

const faqs = [
  {
    question: 'How quickly will I see results?',
    answer:
      'Most clients see visible activity — content live, store launched, ads running — within the first 7 days. Measurable growth in traffic and followers typically appears within 30 days. Revenue growth varies by industry but most clients see meaningful improvement within 60–90 days.',
  },
  {
    question: 'Do I have to sign a long contract?',
    answer:
      'No. Our Starter and Growth plans operate on a rolling monthly basis. You can cancel with 30 days notice. We don’t lock you in because we don’t need to — our results keep clients with us.',
  },
  {
    question: 'What makes Zayvora Tech different from other agencies?',
    answer:
      'Most agencies do one or two things. We do everything — and we do it under one roof, with one fee, and one point of accountability. Plus we offer lifetime management, not just project delivery.',
  },
  {
    question: 'How does the dedicated account manager work?',
    answer:
      'From your first day as a client, one person is assigned to your account. They know your business, your products, your goals. They are reachable by WhatsApp, email, and phone during business hours — and they respond.',
  },
  {
    question: 'Will I get a dedicated team or just a single person?',
    answer:
      'You get a dedicated growth team led by one account manager. That means the person you speak with knows the entire strategy and coordinates design, content, ads, and web work on your behalf.',
  },
  {
    question: 'Can you work with an existing website or store?',
    answer:
      'Yes. We audit what you already have, keep what works, and fix what does not. If your site or store can be improved, we do it with minimal downtime and maximum impact.',
  },
  {
    question: 'How do you measure success for my business?',
    answer:
      'We measure success in the metrics that matter to you: revenue, qualified leads, repeat customers, traffic quality, and ad ROAS. Every month we review actual business outcomes, not vanity metrics.',
  },
]

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-[#050507] text-white">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(181,204,0,0.18),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(123,47,190,0.2),_transparent_28%),#050507] px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl text-center">
          <span className="inline-flex rounded-full border border-[#B5CC00]/20 bg-[#B5CC00]/10 px-4 py-2 text-sm font-semibold text-[#B5CC00]">
            Honest Answers, No Guesswork
          </span>
          <h1 className="mt-6 text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">
            Everything You Need to Know Before Working With Us — Answered Honestly.
          </h1>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid gap-6 lg:grid-cols-2">
          {faqs.map((item) => (
            <div key={item.question} className="rounded-[32px] border border-white/10 bg-[#0f0f14] p-8 shadow-xl shadow-black/20 transition hover:-translate-y-1">
              <h2 className="text-xl font-bold text-white">{item.question}</h2>
              <p className="mt-4 text-base leading-8 text-white/70">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#06060c] px-6 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl rounded-[32px] border border-white/10 bg-white/5 p-10 text-center shadow-2xl shadow-black/10">
          <h2 className="text-3xl font-black sm:text-4xl">Still Have a Question? Ask Us Directly.</h2>
          <p className="mt-4 text-lg leading-8 text-white/70">
            Our team answers questions fast, so you can decide quickly and start growing sooner.
          </p>
          <Link
            href="https://wa.me/923235517140"
            className="mt-8 inline-flex rounded-full bg-gradient-to-r from-[#25D366] to-[#1EBEA5] px-8 py-4 text-base font-bold text-black transition hover:opacity-95"
          >
            WhatsApp Your Question — We Answer Fast
          </Link>
        </div>
      </section>
    </main>
  )
}

import Link from 'next/link'

export const metadata = {
  title: "Founder\'s Message | Zayvora Tech",
  description:
    "A personal message from Jawad Khan, Founder & Chairman of Zayvora Tech — why he built Pakistan's most complete digital growth agency and what drives the team every day.",
}

export default function FounderPage() {
  return (
    <main className="min-h-screen bg-[#050507] text-white">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(181,204,0,0.16),_transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(123,47,190,0.18),_transparent_35%),#050507] px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl rounded-[32px] border border-white/10 bg-white/5 p-10 shadow-2xl backdrop-blur-xl sm:p-14">
          <div className="max-w-3xl">
            <div className="inline-flex rounded-full border border-[#B5CC00]/20 bg-[#B5CC00]/10 px-4 py-2 text-sm font-semibold text-[#B5CC00]">
              A Note from Our Founder
            </div>
            <h1 className="mt-8 text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              A Note from Our Founder — Jawad Khan
            </h1>
            <p className="mt-8 text-lg leading-8 text-white/75 sm:text-xl">
              I started Zayvora Tech because I watched brilliant manufacturers and business owners lose their customers every day — not because their products were weak, but because their digital presence was invisible.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="rounded-[28px] border border-white/10 bg-black/40 p-8 shadow-lg shadow-black/10">
              <h2 className="text-2xl font-bold text-white">Why I started Zayvora Tech</h2>
              <p className="mt-4 text-base leading-8 text-white/70">
                I have seen factories producing world-class goods, selling at local markets for a fraction of their value, while inferior products from competitors with better online presence were being exported globally. That gap — between great products and visible brands — became my mission to close.
              </p>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-black/40 p-8 shadow-lg shadow-black/10">
              <h2 className="text-2xl font-bold text-white">The promise we still keep</h2>
              <p className="mt-4 text-base leading-8 text-white/70">
                When I founded Zayvora Tech, I made one promise: we will never be a company that delivers a project and moves on. We will be the company that stays — permanently invested in your growth, your visibility, and your revenue.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-[32px] border border-white/10 bg-[#0f0f14]/80 p-8 text-white/80 shadow-2xl sm:p-10">
            <p className="text-xl leading-8 text-white/90">
              Every business we serve is an entrepreneur who trusted us with their livelihood. We take that seriously. Every single day.
            </p>
            <p className="mt-6 text-sm uppercase tracking-[0.25em] text-[#B5CC00]">— Jawad Khan, Founder & Chairman, Zayvora Tech</p>
          </div>

          <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#b5cc00] to-[#7b2fbe] px-6 py-3 text-base font-bold text-black transition hover:opacity-95"
            >
              Talk to Jawad's Team → Get My Free Strategy Call
            </Link>
            <p className="max-w-xl text-sm text-white/60">
              Speak with the team that built Zayvora Tech from the ground up — and asks the right questions first.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

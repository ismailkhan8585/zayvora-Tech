import Link from 'next/link'

export default function ServicesBottomCTA() {
  return (
    <section className="border-t border-[#8C52FF]/10 bg-gradient-to-br from-[#f8fafc] via-white to-[#F4EEFF]/40 py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-black text-[#0d0d0d] sm:text-4xl">Not Sure Which Service You Need?</h2>
        <p className="mt-6 text-lg leading-relaxed text-[#3A3A3A]/85">
          That is exactly why we offer a free 30-minute strategy call. We will look at your business, tell you what is
          missing, and recommend the exact services that will move the needle — with complete honesty and zero pressure.
        </p>
        <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#8C52FF] to-[#7B2FBE] px-8 py-4 font-bold text-white shadow-lg transition hover:opacity-95"
          >
            Book My Free Strategy Call
          </Link>
          <a
            href="https://wa.me/923235517140"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-2xl border-2 border-[#25D366] bg-white px-8 py-4 font-bold text-[#128C7E] transition hover:bg-[#25D366]/10"
          >
            WhatsApp Us Instead
          </a>
        </div>
      </div>
    </section>
  )
}

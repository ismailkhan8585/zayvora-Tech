import type { Metadata } from 'next'
import ContactSection from '@/components/home/ContactSection'

export const metadata: Metadata = {
  title: 'Talk to Us | Zayvora Tech',
  description:
    "Contact Zayvora Tech — Pakistan's complete digital growth agency. Get a free strategy call or WhatsApp us directly. We respond within 2–4 hours.",
  openGraph: {
    title: 'Talk to Us | Zayvora Tech',
    description:
      "Contact Zayvora Tech — Pakistan's complete digital growth agency. Get a free strategy call or WhatsApp us directly. We respond within 2–4 hours.",
    url: 'https://www.zayvoratech.com/contact',
    siteName: 'Zayvora Tech',
    locale: 'en_US',
    type: 'website',
  },
}

export default function ContactPage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      {/* Hero Section */}
      <section
        className="relative min-h-[60vh] bg-cover bg-center bg-no-repeat flex items-center justify-center overflow-hidden"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#8C52FF]/90 to-[#AB80FF]/80"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#0D1B3E]/30 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-8 md:py-12 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">Let&apos;s Talk About Growing Your Business.</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-white/90 leading-relaxed">
            You don&apos;t need to have everything figured out. Just tell us where you are today and where you want to
            be. We&apos;ll handle the rest.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 justify-center">
            <a
              href={`https://wa.me/923235517140?text=${encodeURIComponent('Hello Zayvora Tech, I would like to inquire about your services.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-6 py-3 bg-gradient-to-r from-[#25D366] to-[#1EBEA5] text-white font-bold rounded-xl hover:scale-[1.02] transition-all duration-300 shadow-lg flex items-center"
            >
              <i className="fab fa-whatsapp text-xl mr-2"></i>
              <span>WhatsApp</span>
            </a>

            <a
              href="tel:+923235517140"
              className="group relative px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold rounded-xl hover:scale-[1.02] transition-all duration-300 shadow-lg flex items-center"
            >
              <i className="fas fa-phone text-xl mr-2"></i>
              <span>+923235517140</span>
            </a>
          </div>
        </div>
      </section>

      <ContactSection variant="contact" />
    </main>
  )
}


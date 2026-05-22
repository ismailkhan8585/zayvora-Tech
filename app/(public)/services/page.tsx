import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import ServiceCard from '@/components/home/ServiceCard';
import ServicesPageHero from '@/components/services/ServicesPageHero';
import ServicesBottomCTA from '@/components/services/ServicesBottomCTA';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Services | Zayvora Tech — Full Digital Growth Stack',
  description:
    'Every digital service your business needs — social media, ads, websites, e-commerce, branding, apps, and more. One team. One fee. Zero gaps. Zayvora Tech Pakistan.',
  openGraph: {
    title: 'Services | Zayvora Tech',
    description:
      'Every digital service your business needs — social media, ads, websites, e-commerce, branding, apps, and more. One team. One fee. Zero gaps.',
    url: 'https://www.zayvoratech.com/services',
    siteName: 'Zayvora Tech',
    locale: 'en_US',
    type: 'website',
  },
};

export default async function ServicesPage() {
  let services: any[] = []

  try {
    services = await prisma.service.findMany({
      where: { active: true },
      orderBy: { order: 'asc' },
    })
  } catch (error) {
    console.error('ServicesPage: Database query failed', error)
  }

  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      <ServicesPageHero />

      <section id="services-grid" className="scroll-mt-24 py-20 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {services.length === 0 ? (
            <div className="bg-white rounded-xl shadow p-12 text-center">
              <i className="fas fa-inbox text-4xl text-gray-400 mb-4"></i>
              <p className="text-gray-600 text-lg">No services available yet. Please check back soon.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 lg:gap-8 mb-8">
              {services.map((s: any, i: number) => (
                <ServiceCard key={s.id} service={s} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      <ServicesBottomCTA />
    </main>
  );
}

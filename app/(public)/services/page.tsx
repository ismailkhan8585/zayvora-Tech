import { prisma } from '@/lib/prisma';
import ServiceCard from '@/components/home/ServiceCard';
import HeroNew from '@/components/home/HeroNew';
import { defaultServices } from '@/components/home/ServicesSection';

export const revalidate = 60;

export default async function ServicesPage() {
  let displayServices = defaultServices;

  try {
    const services = await prisma.service.findMany({
      where: { active: true },
      orderBy: { order: 'asc' },
    });
    displayServices = services && services.length > 0 ? services : defaultServices;
  } catch (error) {
    console.error('ServicesPage: Prisma query failed, using default service data', error);
    displayServices = defaultServices;
  }

  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      {/* Hero Section */}
      <HeroNew />

      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {displayServices.length === 0 ? (
            <div className="bg-white rounded-xl shadow p-12 text-center">
              <i className="fas fa-inbox text-4xl text-gray-400 mb-4"></i>
              <p className="text-gray-600 text-lg">No services available yet. Please check back soon.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayServices.map((s: any) => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
import dynamic from 'next/dynamic'
import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import HeroSection from '@/components/home/HeroSection'
import { SectionSeparator } from '@/components/home/ScrollReveal'

const AboutSection = dynamic(() => import('@/components/home/About'), {
  loading: () => <div className="min-h-[240px] bg-slate-100 animate-pulse rounded-3xl" />,
})

const PlatformsSection = dynamic(() => import('@/components/home/Platforms'), {
  loading: () => <div className="min-h-[240px] bg-slate-100 animate-pulse rounded-3xl" />,
})

const GlobalReachSection = dynamic(() => import('@/components/home/GlobalReachSection'), {
  loading: () => <div className="min-h-[240px] bg-slate-100 animate-pulse rounded-3xl" />,
})

const ServicesSection = dynamic(() => import('@/components/home/ServicesSection'), {
  loading: () => <div className="min-h-[320px] bg-slate-100 animate-pulse rounded-3xl" />,
})

const WhyChooseUs = dynamic(() => import('@/components/home/WhyChooseUs'), {
  loading: () => <div className="min-h-[320px] bg-slate-100 animate-pulse rounded-3xl" />,
})

const PricingSection = dynamic(() => import('@/components/home/PricingSection'), {
  loading: () => <div className="min-h-[320px] bg-slate-100 animate-pulse rounded-3xl" />,
})

const ContactSection = dynamic(() => import('@/components/home/ContactSection'), {
  loading: () => <div className="min-h-[320px] bg-slate-100 animate-pulse rounded-3xl" />,
})

const ReviewsSection = dynamic(() => import('@/components/home/ReviewsSection'), {
  loading: () => <div className="min-h-[280px] bg-slate-100 animate-pulse rounded-3xl" />,
})

export const revalidate = 60

export const metadata: Metadata = {
  title: "Zayvora Tech | Pakistan's #1 Digital Growth Partner — Websites, Ads & E-Commerce Stores",
  description:
    "Stop losing customers to competitors with inferior products. Zayvora Tech is Pakistan's complete digital growth team — websites, stores, ads, social media, branding & more. One team. One fee. Real results.",
  openGraph: {
    title: "Zayvora Tech | Pakistan's #1 Digital Growth Partner — Websites, Ads & E-Commerce Stores",
    description:
      "Stop losing customers to competitors with inferior products. Zayvora Tech is Pakistan's complete digital growth team — websites, stores, ads, social media, branding & more. One team. One fee. Real results.",
    url: 'https://www.zayvoratech.com',
    siteName: 'Zayvora Tech',
    locale: 'en_US',
    type: 'website',
  },
}

// Default team members
const defaultTeam = [
  {
    id: '1',
    name: 'Ahmed Al-Rashid',
    role: 'CEO & Founder',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80',
    phone: '+838923251851',
    whatsapp: '+923235517140',
  },
  {
    id: '2',
    name: 'Fatima Al-Saud',
    role: 'CTO',
    imageUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&h=400&q=80',
    phone: '+923235517140',
    whatsapp: '+923235517140',
  },
  {
    id: '3',
    name: 'Mohammed Al-Ghamdi',
    role: 'Lead Developer',
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&h=400&q=80',
    phone: '+923235517140',
    whatsapp: '+923235517140',
  },
  {
    id: '4',
    name: 'Sara Al-Otaibi',
    role: 'UI/UX Designer',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&h=400&q=80',
    phone: '+923235517140',
    whatsapp: '+923235517140',
  },
]

// Default projects
const defaultProjects = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce platform with payment integration, inventory management, and admin dashboard.',
    clientName: 'Retail Co.',
    category: 'E-commerce',
    technology: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example/project',
    featured: true,
    active: true,
    order: 1
  },
  {
    id: '2',
    title: 'Healthcare Management System',
    description: 'Comprehensive healthcare management system with patient records, appointment scheduling, and billing.',
    clientName: 'HealthPlus Clinic',
    category: 'Web Development',
    technology: ['React', 'Python', 'Django', 'PostgreSQL'],
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://example.com',
    githubUrl: null,
    featured: true,
    active: true,
    order: 2
  },
  {
    id: '3',
    title: 'Real Estate Portal',
    description: 'Modern real estate platform with property listings, advanced search, and virtual tours.',
    clientName: 'PropertyFinder',
    category: 'Web Development',
    technology: ['Next.js', 'TypeScript', 'MongoDB', 'AWS'],
    imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example/project',
    featured: true,
    active: true,
    order: 3
  },
]

export default async function HomePage() {
  let services: any[] = []
  let team = defaultTeam
  let projects = defaultProjects
  let testimonials: any[] = []

  // Fetch data from database
  try {
    const [dbServices, dbTeam, dbProjects, dbTestimonials] = await Promise.all([
      prisma.service.findMany({ 
        where: { active: true }, 
        include: {
          childServices: {
            where: { active: true },
            orderBy: { order: 'asc' }
          }
        },
        orderBy: { order: 'asc' } 
      }),
      prisma.teamMember.findMany({ where: { active: true }, orderBy: { order: 'asc' } }),
      prisma.project.findMany({ where: { active: true }, orderBy: { order: 'asc' } }),
      prisma.testimonial.findMany({ where: { active: true }, orderBy: { order: 'asc' } }),
    ])

    // Use database data if available
    if (dbServices && dbServices.length > 0) {
      services = dbServices as any
    }
    if (dbTeam && dbTeam.length > 0) {
      team = dbTeam as any
    }
    if (dbProjects && dbProjects.length > 0) {
      projects = dbProjects as any
    }
    if (dbTestimonials) {
      testimonials = dbTestimonials as any
    }
  } catch (error) {
    console.error('Database query error:', error)
  }

  return (
    <main className="min-h-screen w-full overflow-x-hidden relative">
      {/* Static Grid Background - covers entire page */}
      <div className="grid-bg" aria-hidden="true" />
      
      {/* Hero - No animation, it's the first section */}
      <HeroSection />
      
      {/* Content loads immediately without scroll animations */}
      <div className="relative">
        <AboutSection />
        <PlatformsSection/>
        <GlobalReachSection/>
        <ServicesSection services={services as any} />
        <SectionSeparator />
        
        
        <SectionSeparator />
      
        
        <WhyChooseUs />
        <PricingSection />
        <ReviewsSection
          reviews={
            testimonials.length > 0
              ? (testimonials as any[]).map((t) => ({
                  id: t.id,
                  name: t.name,
                  role: t.role,
                  company: t.company,
                  content: t.content,
                  imageUrl: t.imageUrl || '',
                  rating: t.rating ?? 5,
                }))
              : []
          }
        />
        <ContactSection />
        
      </div>
    </main>
  )
}

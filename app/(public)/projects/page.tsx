import type { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import ProjectCard from '@/components/home/ProjectCard'
import ProjectsPageHero from '@/components/projects/ProjectsPageHero'
import PortfolioCaseStudyCard from '@/components/projects/PortfolioCaseStudyCard'
import { portfolioCaseStudies } from '@/components/projects/portfolioCaseStudies'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Our Work & Case Highlights | Zayvora Tech',
  description:
    'See real work delivered by Zayvora Tech — websites, e-commerce stores, branding, social media, and app projects for businesses across Pakistan and globally.',
  openGraph: {
    title: 'Our Work | Zayvora Tech',
    description:
      'Real projects: websites, stores, ads, and growth work for businesses in Pakistan and worldwide.',
    url: 'https://www.zayvoratech.com/projects',
    siteName: 'Zayvora Tech',
    locale: 'en_US',
    type: 'website',
  },
}

export default async function ProjectsPage() {
  let displayProjects: any[] = []

  try {
    const projects = await prisma.project.findMany({
      where: { active: true },
      orderBy: { order: 'asc' },
    })
    displayProjects = projects && projects.length > 0 ? projects : []
  } catch (error) {
    console.error('ProjectsPage: Prisma query failed, falling back to empty array', error)
    displayProjects = []
  }

  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      <ProjectsPageHero />

      <section className="bg-[#f8fafc] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-2xl font-bold text-slate-900 md:text-3xl">
            Case studies &amp; delivered work
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            {portfolioCaseStudies.map((study, i) => (
              <PortfolioCaseStudyCard key={i} study={study} />
            ))}
          </div>
        </div>
      </section>

      {displayProjects.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">More from our portfolio</h2>
              <p className="mt-2 text-slate-600">Featured project highlights</p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {displayProjects.map((project: any) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-slate-200 bg-gradient-to-br from-[#371c52] to-[#1a0d28] py-16 text-white">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-black sm:text-4xl">Want Results Like These for Your Business?</h2>
          <p className="mt-5 text-lg text-white/80">
            Every project in this portfolio started with one conversation. Your results story starts the same way.
          </p>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-2xl bg-[#B5CC00] px-8 py-4 font-bold text-black transition hover:bg-[#d3ec00]"
            >
              Start My Project
            </Link>
            <a
              href="https://wa.me/923235517140"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-2xl border border-white/25 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur-sm transition hover:bg-white/15"
            >
              WhatsApp Us Now
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

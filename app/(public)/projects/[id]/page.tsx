import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export const revalidate = 60

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  try {
    const project = await prisma.project.findUnique({
      where: { id },
      select: { title: true, description: true, clientName: true, category: true },
    })
    if (!project) {
      return { title: 'Project | Zayvora Tech', description: 'Case study from Zayvora Tech.' }
    }
    const desc =
      project.description?.replace(/\s+/g, ' ').trim().slice(0, 155) ||
      `${project.title}${project.clientName ? ` for ${project.clientName}` : ''} — ${project.category ?? 'digital'} work by Zayvora Tech.`
    return {
      title: `${project.title} | Zayvora Tech Portfolio`,
      description: desc,
      openGraph: {
        title: `${project.title} | Zayvora Tech`,
        description: desc,
        url: `https://www.zayvoratech.com/projects/${id}`,
        siteName: 'Zayvora Tech',
        locale: 'en_US',
        type: 'website',
      },
    }
  } catch {
    return { title: 'Our Work | Zayvora Tech' }
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const { id } = await params
  
  try {
    // Fetch the main project by ID
    const project = await prisma.project.findUnique({
      where: { id }
    })

    if (!project) {
      notFound()
    }

    // Fetch related projects (same category, excluding current project)
    const relatedProjects = await prisma.project.findMany({
      where: {
        id: { not: id },
        category: project.category,
        active: true
      },
      take: 3,
      orderBy: { order: 'asc' }
    })

    // If not enough related projects by category, add more from other categories
    if (relatedProjects.length < 3) {
      const additionalProjects = await prisma.project.findMany({
        where: {
          id: { not: id, notIn: relatedProjects.map(p => p.id) },
          active: true
        },
        take: 3 - relatedProjects.length,
        orderBy: { order: 'asc' }
      })
      relatedProjects.push(...additionalProjects)
    }

    return (
      <main className="min-h-screen w-full overflow-x-hidden">
        {/* Hero Section - Same as Home Page Hero */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            {/* Grid Overlay */}
            <div className="absolute inset-0 z-10 bg-white/20"
              style={{
                backgroundImage: `linear-gradient(rgba(13, 27, 62, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(13, 27, 62, 0.08) 1px, transparent 1px)`,
                backgroundSize: '50px 50px'
              }}
            />
            {project.imageUrl && (
              <Image
                src={project.imageUrl}
                alt={project.title}
                fill
                className="object-cover scale-105"
                priority
              />
            )}
            {/* Gradient Overlay - Purple tint */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#3a324a]/80 via-[#3a324a]/70 to-[#AB80FF]/10 z-10" />
          </div>

          {/* Hero Content */}
          <div className="relative z-20 max-w-7xl mx-auto px-6 w-full text-center">
            <div className="max-w-4xl mx-auto flex flex-col gap-8">
              {/* Category Badge */}
              <span className="inline-block px-4 py-1.5 bg-[#b5cc00]/20 backdrop-blur-md text-[#b5cc00] text-sm font-medium rounded-full mx-auto border border-[#b5cc00]/30">
                {project.category}
              </span>
              
              {/* Project Title */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-white drop-shadow-lg">
                {project.title}
              </h1>
              
              {/* Short Description */}
              {project.shortDescription && (
                <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto drop-shadow-md font-medium">
                  {project.shortDescription}
                </p>
              )}
              
              {/* Client Info */}
              {(project.clientName || project.clientImage) && (
                <div className="flex items-center justify-center gap-3">
                  {project.clientImage && (
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#b5cc00]">
                      <Image
                        src={project.clientImage}
                        alt={project.clientName || 'Client'}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  {project.clientName && (
                    <span className="text-white text-lg font-medium drop-shadow-md">
                      {project.clientName}
                    </span>
                  )}
                </div>
              )}
              
              {/* Links */}
              <div className="flex flex-row items-center justify-center gap-2 sm:gap-3 pt-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-[#8C52FF] to-[#AB80FF] text-white px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 rounded-lg font-semibold text-xs sm:text-sm md:text-base shadow-lg hover:shadow-xl hover:shadow-[#8C52FF]/30 hover:scale-105 transition-all flex items-center gap-1.5 sm:gap-2"
                  >
                    <i className="fas fa-external-link-alt mr-1.5 sm:mr-2"></i>
                    View Live Project
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/10 backdrop-blur-sm border border-white/30 text-white px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 rounded-lg font-semibold text-xs sm:text-sm md:text-base hover:bg-white/20 transition-all flex items-center gap-1.5 sm:gap-2"
                  >
                    <i className="fab fa-github mr-1.5 sm:mr-2"></i>
                    View Code
                  </a>
                )}
              </div>
            </div>
          </div>

          
        </section>

        {/* Project Details Section */}
        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Main Content - Description */}
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Project Description</h2>
                <div className="prose prose-lg max-w-none text-gray-600">
                  <p className="whitespace-pre-wrap text-gray-600">{project.description}</p>
                </div>
              </div>
              
              {/* Sidebar - Project Info */}
              <div className="lg:col-span-1">
                <div className="bg-gray-50 rounded-xl p-6 sticky top-24">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Project Details</h3>
                  
                  <div className="space-y-4">
                    {/* Category */}
                    <div>
                      <span className="text-sm text-gray-400 block mb-1">Category</span>
                      <span className="text-gray-700 font-medium">{project.category}</span>
                    </div>
                    
                    {/* Technologies */}
                    {project.technology && project.technology.length > 0 && (
                      <div>
                        <span className="text-sm text-gray-400 block mb-2">Technologies</span>
                        <div className="flex flex-wrap gap-2">
                          {project.technology.map((tech, index) => (
                            <span 
                              key={index}
                              className="px-3 py-1 bg-[#7b2fbe]/10 text-[#7b2fbe] text-sm rounded-full"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Featured Status */}
                    <div>
                      <span className="text-sm text-gray-400 block mb-1">Status</span>
                      {project.featured ? (
                        <span className="inline-flex items-center px-3 py-1 bg-[#b5cc00]/20 text-[#b5cc00] text-sm font-medium rounded-full">
                          <i className="fas fa-star mr-2"></i>
                          Featured Project
                        </span>
                      ) : (
                        <span className="text-gray-700 font-medium">Standard Project</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Projects Section */}
        {relatedProjects.length > 0 && (
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
                Related <span className="text-[#b5cc00]">Projects</span>
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedProjects.map((relatedProject) => (
                  <Link 
                    key={relatedProject.id} 
                    href={`/projects/${relatedProject.id}`}
                    className="group block"
                  >
                    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                      {/* Project Image */}
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={relatedProject.imageUrl}
                          alt={relatedProject.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors"></div>
                      </div>
                      
                      {/* Project Info */}
                      <div className="p-5">
                        <span className="text-xs text-[#7b2fbe] font-medium uppercase tracking-wide">
                          {relatedProject.category}
                        </span>
                        <h3 className="text-lg font-bold text-gray-800 mt-1 mb-2 group-hover:text-[#b5cc00] transition-colors">
                          {relatedProject.title}
                        </h3>
                        {relatedProject.shortDescription && (
                          <p className="text-sm text-gray-500 line-clamp-2">
                            {relatedProject.shortDescription}
                          </p>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Back to Projects */}
        <section className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center px-6 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors"
            >
              <i className="fas fa-arrow-left mr-2"></i>
              View All Projects
            </Link>
          </div>
        </section>
      </main>
    )
  } catch (error) {
    console.error('Error fetching project:', error)
    
    return (
      <main className="min-h-screen w-full overflow-x-hidden flex items-center justify-center">
        <div className="text-center px-4">
          <i className="fas fa-exclamation-circle text-5xl text-red-400 mb-4"></i>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Project</h2>
          <p className="text-gray-600 mb-6">Something went wrong. Please try again later.</p>
          <Link
            href="/projects"
            className="inline-flex items-center px-6 py-3 bg-[#b5cc00] text-black font-medium rounded-lg hover:bg-[#a3b800] transition-colors"
          >
            <i className="fas fa-arrow-left mr-2"></i>
            Back to Projects
          </Link>
        </div>
      </main>
    )
  }
}

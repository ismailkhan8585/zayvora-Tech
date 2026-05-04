


'use client'

import Image from 'next/image'
import ProjectCard from './ProjectCard'

interface Project {
  id: string
  title: string
  description: string
  shortDescription: string | null
  clientName: string | null
  clientImage: string | null
  category: string
  technology: string[]
  imageUrl: string
  liveUrl: string | null
  githubUrl: string | null
  featured: boolean
  active: boolean
  order: number
}

interface ProjectsSectionProps {
  projects: Project[]
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  // All projects are shown in Spotlight Projects section - no filtering needed
  const featuredProjects = projects.filter(p => p.featured).slice(0, 3)

  return (
    <section id="projects" className="py-16 md:py-24 lg:py-28 bg-white/10 backdrop-blur-sm relative overflow-hidden">
      {/* Background bubbles with brand colors */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-[#b5cc00]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#7b2fbe]/10 rounded-full blur-3xl"></div>
      <div className="absolute top-40 left-40 w-48 h-48 bg-[#b5cc00]/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-40 right-40 w-56 h-56 bg-[#7b2fbe]/10 rounded-full blur-2xl"></div>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#7b2fbe]/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#b5cc00]/10 rounded-full -ml-48 -mb-48 blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Intro - Enhanced with more professional content */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0d0d0d] mb-4">
            Featured <span className="text-[#b5cc00] relative inline-block">Projects
              <span className="absolute -bottom-1 left-0 w-full h-1 bg-[#b5cc00]/30 rounded-full"></span>
            </span>
          </h2>
          
          <p className="text-lg md:text-xl text-[#0d0d0d]/80 max-w-3xl mx-auto leading-relaxed">
            Explore our portfolio of successful projects that showcase innovation, quality, 
            and technical excellence across diverse industries in the Middle East and beyond.
          </p>
        </div>

        {/* Featured Projects Highlight (if any) - Now showing ALL projects as Spotlight */}
        {projects.length > 0 ? (
          <div className="mb-16">
           
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((project, index) => (
                <div key={project.id} className="relative group">
                  <div className="bg-white rounded-2xl p-4">
                    <ProjectCard project={project} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-16 bg-white/50 rounded-3xl">
            <div className="w-20 h-20 bg-[#7b2fbe]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-folder-open text-3xl text-[#7b2fbe]"></i>
            </div>
            <p className="text-gray-500 text-lg">No projects to display yet.</p>
            <p className="text-gray-400 text-sm mt-2">Check back soon for our latest work!</p>
          </div>
        )}

        {/* Bottom CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-[#f8f9fa] rounded-3xl p-8 md:p-10 max-w-4xl mx-auto">
            <h4 className="text-2xl md:text-3xl font-bold text-[#b5cc00] mb-3">
              Have a Project in Mind?
            </h4>
            <p className="text-base md:text-lg text-[#0d0d0d]/70 mb-6 max-w-2xl mx-auto">
              Let's bring your vision to life with our expertise and innovation
            </p>
            <button className="px-8 py-3 bg-[#0d0d0d] text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-[#7b2fbe]">
              Start Your Project
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}



import ProjectCard from '@/components/home/ProjectCard'
import HeroNew from '@/components/home/HeroNew'

export const dynamic = 'force-dynamic'

async function getProjects() {
  try {
    const res = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/admin/projects`, {
      cache: 'no-store'
    })
    if (!res.ok) throw new Error('Failed to fetch projects')
    return await res.json()
  } catch (error) {
    console.error('Error fetching projects:', error)
    return []
  }
}

export default async function ProjectsPage() {
  const displayProjects = await getProjects()

  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      {/* Hero Section */}
      <HeroNew />

      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {displayProjects.length === 0 ? (
            <div className="bg-white rounded-xl shadow p-12 text-center">
              <i className="fas fa-folder-open text-4xl text-gray-400 mb-4"></i>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No Projects Yet</h3>
              <p className="text-gray-500">We haven't added any projects to our portfolio yet. Check back soon!</p>
            </div>
          ) : (
            <>
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  Our <span className="text-brand-purple">Projects</span>
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                  Explore our portfolio of successful projects delivered to satisfied clients across various industries
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayProjects.map((project: any) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  )
}


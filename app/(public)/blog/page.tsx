import { prisma } from '@/lib/prisma'
import BlogList from '@/components/blog/BlogList'

// Revalidate every 60 seconds for blog list
export const revalidate = 60
export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Blog | Zayvora Tech',
  description: 'Read the latest insights on strategy, development, and growth for your next project.',
  keywords: 'blog, technology, insights, business growth, web development',
  openGraph: {
    title: 'Blog | Zayvora Tech',
    description: 'Read the latest insights on strategy, development, and growth for your next project.',
    type: 'website',
  },
}

export default async function BlogPage() {
  let blogs: any[] = []

  try {
    blogs = await Promise.race([
      prisma.blog.findMany({
        where: { status: 'PUBLISHED' },
        orderBy: { publishedAt: 'desc' },
        select: {
          id: true,
          title: true,
          slug: true,
          shortDescription: true,
          imageUrl: true,
          category: true,
          tags: true,
          publishedAt: true,
        },
      }),
      new Promise<any[]>((_, reject) =>
        setTimeout(() => reject(new Error('Database timeout')), 8000)
      ),
    ])
  } catch (error) {
    console.warn('Could not fetch blogs, using empty list:', error)
    blogs = []
  }

  return (
    <main className="min-h-screen bg-[#0A0A0F] pt-32 pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* HEADER CARD */}
        <div className="mb-12 rounded-3xl bg-white/5 border border-white/10 p-10 backdrop-blur-md shadow-lg">
          <div className="max-w-3xl">
            
            <p className="text-sm font-semibold uppercase tracking-widest text-[#B5CC00]">
              Blog
            </p>

            <h1 className="mt-4 text-4xl font-black text-white sm:text-5xl leading-tight">
              Latest insights for your business.
            </h1>

            <p className="mt-4 text-lg leading-8 text-white/70">
              Browse published posts on strategy, development, and growth for your next project.
            </p>

          </div>
        </div>

        <BlogList blogs={blogs} />
      </div>
    </main>
  )
}

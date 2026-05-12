import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import BlogDetails from '@/components/blog/BlogDetails'
import Link from 'next/link'

export const revalidate = 60
export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const blog = await prisma.blog.findUnique({
    where: { slug: slug },
    select: {
      title: true,
      shortDescription: true,
      imageUrl: true,
      content: true,
    },
  })

  if (!blog) {
    return {
      title: 'Blog Not Found',
      description: 'The blog post you are looking for does not exist.',
    }
  }

  return {
    title: `${blog.title} | Zayvora Tech`,
    description: blog.shortDescription,
    openGraph: {
      title: blog.title,
      description: blog.shortDescription,
      type: 'article',
      images: blog.imageUrl ? [{ url: blog.imageUrl }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.title,
      description: blog.shortDescription,
      image: blog.imageUrl,
    },
  }
}

export async function generateStaticParams() {
  try {
    const blogs = await Promise.race([
      prisma.blog.findMany({
        where: { status: 'PUBLISHED' },
        select: { slug: true },
        take: 100, // Limit to 100 for performance
      }),
      new Promise<any[]>((_, reject) =>
        setTimeout(() => reject(new Error('Database timeout')), 5000)
      ),
    ])

    return blogs.map((blog) => ({
      slug: blog.slug,
    }))
  } catch (error) {
    console.warn('Could not fetch blog slugs for static generation:', error)
    // Return empty array - pages will be generated on-demand
    return []
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const blog = await prisma.blog.findUnique({
    where: { slug: slug },
  })

  if (!blog || blog.status !== 'PUBLISHED') {
    notFound()
  }

  return (
    <main className="min-h-screen bg-[#0A0A0F] pt-32 pb-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        
        {/* BACK BUTTON */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#B5CC00] mb-8 transition hover:text-white hover:translate-x-1 duration-300"
        >
          ← Back to Blog
        </Link>

        {/* BLOG CONTENT WRAPPER */}
        <div className="rounded-3xl bg-white/5 border border-white/10 p-6 sm:p-10 backdrop-blur-md shadow-lg">
          <BlogDetails blog={blog} />
        </div>

      </div>
    </main>
  )
}
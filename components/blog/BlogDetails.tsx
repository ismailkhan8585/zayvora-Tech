'use client'

import { memo, useMemo } from 'react'
import Image from 'next/image'
import ShareSection from './ShareSection'

interface BlogDetailsProps {
  blog: {
    title: string
    slug: string
    author?: string | null
    category: string
    tags: string[]
    imageUrl?: string | null
    shortDescription: string
    content: string
    publishedAt?: Date | null
  }
}

function formatPublishedDate(date?: Date | null) {
  if (!date) {
    return 'Unknown date'
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

function BlogDetailsContent({ blog }: BlogDetailsProps) {
  const readingTime = useMemo(() => Math.ceil(blog.content.split(' ').length / 2000), [blog.content])
  const formattedDate = useMemo(() => formatPublishedDate(blog.publishedAt), [blog.publishedAt])
  const author = useMemo(() => blog.author || 'By Zayvora Tech', [blog.author])
  
  const shareUrl = useMemo(() => {
    if (typeof window !== 'undefined') {
      return `${window.location.origin}/blog/${blog.slug}`
    }
    return `https://zayvora-tech.com/blog/${blog.slug}`
  }, [blog.slug])

  return (
    <article className="space-y-8">
      <div className="rounded-3xl border border-gray-200 bg-white shadow-xl overflow-hidden">
        {blog.imageUrl && (
          <div className="relative h-96 w-full overflow-hidden bg-gray-100">
            <Image
              src={blog.imageUrl}
              alt={blog.title}
              fill
              priority={true}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1000px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
          </div>
        )}
        <div className="p-8 sm:p-12">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="rounded-full bg-[#7B2FBE]/10 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-[#7B2FBE]">{blog.category}</span>
            {blog.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-[#B5CC00]/10 px-4 py-2 text-sm text-[#7B2FBE] font-medium hover:bg-[#B5CC00]/20 transition-colors">{tag}</span>
            ))}
          </div>
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight sm:text-5xl leading-tight mb-6">{blog.title}</h1>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-gray-600 mb-8">
            <div className="flex items-center gap-4">
              <span className="text-sm">{author}</span>
              <span className="text-sm">{formattedDate}</span>
            </div>
            <span className="text-sm">{readingTime} min read</span>
          </div>
          <p className="text-xl leading-relaxed text-gray-700 font-medium">{blog.shortDescription}</p>
        </div>
      </div>

      <div className="prose prose-lg max-w-none text-white prose-headings:text-gray-900 prose-headings:font-bold prose-p:leading-relaxed prose-a:text-primary prose-a:no-underline hover:prose-a:underline">
        <div className="whitespace-pre-wrap leading-8">{blog.content}</div>
      </div>

      {/* Share Section */}
      <ShareSection shareUrl={shareUrl} title={blog.title} />
    </article>
  )
}

const BlogDetails = memo(BlogDetailsContent)
BlogDetails.displayName = 'BlogDetails'

export default BlogDetails

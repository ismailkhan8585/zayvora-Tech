'use client'

import { memo, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface BlogCardProps {
  blog: {
    title: string
    shortDescription: string
    imageUrl?: string | null
    category: string
    tags: string[]
    slug: string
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

function BlogCardContent({ blog }: BlogCardProps) {
  const formattedDate = useMemo(() => formatPublishedDate(blog.publishedAt), [blog.publishedAt])
  const firstLetter = useMemo(() => blog.category.slice(0, 1).toUpperCase(), [blog.category])
  const tagsToShow = useMemo(() => blog.tags.slice(0, 2), [blog.tags])

  return (
    <Link href={`/blog/${blog.slug}`} className="group block overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-primary/20">
      <div className="relative h-64 overflow-hidden bg-gray-100">
        {blog.imageUrl ? (
          <Image
            src={blog.imageUrl}
            alt={blog.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={false}
            loading="lazy"
            className="object-cover transition duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#7B2FBE] to-[#B5CC00] text-white text-4xl font-bold">
            {firstLetter}
          </div>
        )}
      </div>
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="rounded-full bg-[#7B2FBE]/10 px-3 py-1 text-xs font-semibold text-[#7B2FBE] uppercase tracking-wide">{blog.category}</span>
          {tagsToShow.map((tag) => (
            <span key={tag} className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600 hover:bg-gray-200 transition-colors">{tag}</span>
          ))}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3 transition-colors duration-300 group-hover:text-[#7B2FBE] leading-tight">{blog.title}</h3>
        <p className="text-sm leading-relaxed text-gray-600 line-clamp-3 mb-4">{blog.shortDescription}</p>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">{formattedDate}</span>
          <span className="font-semibold text-[#B5CC00] group-hover:text-[#7B2FBE] group-hover:translate-x-1 transition-all duration-300">Read more →</span>
        </div>
      </div>
    </Link>
  )
}

const BlogCard = memo(BlogCardContent)
BlogCard.displayName = 'BlogCard'

export default BlogCard

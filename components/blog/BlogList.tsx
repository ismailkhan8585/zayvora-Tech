'use client'

import { memo, useMemo, useState } from 'react'
import BlogCard from './BlogCard'

export const BLOG_CATEGORIES = [
  'All Posts',
  'Digital Marketing',
  'E-Commerce Growth',
  'Social Media Strategy',
  'Web & App Development',
  'Business Building',
  'Pakistan Market Insights',
] as const

interface BlogListProps {
  blogs: Array<{
    id: string
    title: string
    slug: string
    shortDescription: string
    imageUrl?: string | null
    category: string
    tags: string[]
    publishedAt?: Date | null
  }>
}

function normalize(s: string) {
  return s.trim().toLowerCase().replace(/\s+/g, ' ')
}

function blogMatchesCategory(
  blog: BlogListProps['blogs'][number],
  selected: (typeof BLOG_CATEGORIES)[number]
) {
  if (selected === 'All Posts') return true

  const cat = normalize(blog.category)
  const sel = normalize(selected)
  if (cat === sel) return true

  const hay = [blog.category, ...blog.tags].map(normalize).join(' ')

  const rules: Record<string, string[]> = {
    'Digital Marketing': ['digital marketing', 'marketing', 'ads', 'ppc', 'seo'],
    'E-Commerce Growth': ['e-commerce', 'ecommerce', 'commerce', 'daraz', 'amazon', 'store'],
    'Social Media Strategy': ['social', 'instagram', 'facebook', 'tiktok', 'content'],
    'Web & App Development': ['web', 'app', 'development', 'next.js', 'website', 'software'],
    'Business Building': ['business', 'startup', 'founder', 'strategy'],
    'Pakistan Market Insights': ['pakistan', 'local', 'karachi', 'lahore', 'islamabad'],
  }

  const keys = rules[selected]
  if (!keys) return false
  return keys.some((k) => hay.includes(k) || cat.includes(k))
}

function BlogListContent({ blogs }: BlogListProps) {
  const memoizedBlogs = useMemo(() => blogs, [blogs])
  const [activeCategory, setActiveCategory] = useState<(typeof BLOG_CATEGORIES)[number]>('All Posts')

  const filtered = useMemo(() => {
    return memoizedBlogs.filter((b) => blogMatchesCategory(b, activeCategory))
  }, [memoizedBlogs, activeCategory])

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2 border-b border-white/10 pb-6">
        {BLOG_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              activeCategory === cat
                ? 'bg-[#B5CC00] text-black'
                : 'bg-white/5 text-white/80 hover:bg-white/10 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-[#B5CC00]/30 bg-[#B5CC00]/5 px-8 py-16 text-center sm:px-12">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#7B2FBE]/20">
            <i className="fas fa-newspaper text-3xl text-[#B5CC00]" />
          </div>
          <p className="mb-2 text-xl font-bold text-white">No posts in this category yet</p>
          <p className="mx-auto max-w-md text-sm text-white/65">
            We&apos;re working on valuable content for you. Try another category or check back soon.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      )}
    </div>
  )
}

const BlogList = memo(BlogListContent)
BlogList.displayName = 'BlogList'

export default BlogList

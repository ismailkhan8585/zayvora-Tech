'use client'

import { memo, useMemo } from 'react'
import BlogCard from './BlogCard'

interface BlogListProps {
  blogs: Array<{
    id: string
    title: string
    shortDescription: string
    imageUrl?: string | null
    category: string
    tags: string[]
    slug: string
    publishedAt?: Date | null
  }>
}

function BlogListContent({ blogs }: BlogListProps) {
  const memoizedBlogs = useMemo(() => blogs, [blogs])

  if (memoizedBlogs.length === 0) {
    return (
      <div className="rounded-3xl border-2 border-dashed border-[#B5CC00]/30 bg-[#B5CC00]/5 px-12 py-16 text-center">
        <div className="mx-auto w-24 h-24 bg-[#7B2FBE]/10 rounded-full flex items-center justify-center mb-6">
          <i className="fas fa-newspaper text-3xl text-[#7B2FBE]"></i>
        </div>
        <p className="text-xl font-bold text-gray-900 mb-2">No blog posts yet</p>
        <p className="text-gray-600 max-w-md mx-auto">We're working on creating valuable content for you. Check back soon for the latest insights and updates.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {memoizedBlogs.map((blog) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
  )
}

const BlogList = memo(BlogListContent)
BlogList.displayName = 'BlogList'

export default BlogList

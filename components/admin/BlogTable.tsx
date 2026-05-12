'use client'

import { useState, useMemo } from 'react'

interface Blog {
  id: string
  title: string
  slug: string
  author?: string | null
  category: string
  shortDescription: string
  content: string
  imageUrl?: string | null
  tags: string[]
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'
  publishedAt?: string | null
  createdAt: string
}

function formatPublishedDate(dateString?: string | null) {
  if (!dateString) {
    return 'Unknown date'
  }

  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) {
    return 'Unknown date'
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

interface BlogTableProps {
  blogs: Blog[]
  onEdit: (blog: Blog) => void
  onDelete: (id: string) => void
}

const PAGE_SIZE = 6

export default function BlogTable({ blogs, onEdit, onDelete }: BlogTableProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [page, setPage] = useState(1)

  const filteredBlogs = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) return blogs
    return blogs.filter((blog) => {
      return [blog.title, blog.author || '', blog.category, blog.status]
        .join(' ')
        .toLowerCase()
        .includes(query)
    })
  }, [blogs, searchTerm])

  const pageCount = Math.max(1, Math.ceil(filteredBlogs.length / PAGE_SIZE))
  const visibleBlogs = filteredBlogs.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleSearchChange = (value: string) => {
    setSearchTerm(value)
    setPage(1)
  }

  return (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="px-6 py-5 sm:px-8 sm:py-6 border-b border-gray-200 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Blogs</h2>
          <p className="text-sm text-gray-500 mt-1">Search, browse, and manage blog posts in one place.</p>
        </div>
        <div className="max-w-md w-full">
          <label className="sr-only" htmlFor="blog-search">
            Search blogs
          </label>
          <input
            id="blog-search"
            value={searchTerm}
            onChange={(event) => handleSearchChange(event.target.value)}
            placeholder="Search by title, author or status"
            className="w-full rounded-full border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-700 focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm text-gray-700">
          <thead className="bg-gray-100 text-gray-700 uppercase text-[11px] tracking-[0.15em]">
            <tr>
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Author</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {visibleBlogs.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-10 text-center text-gray-500">
                  No blogs match your search.
                </td>
              </tr>
            ) : (
              visibleBlogs.map((blog) => (
                <tr key={blog.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-gray-900">{blog.title}</td>
                  <td className="px-6 py-4">{blog.author || 'Admin'}</td>
                  <td className="px-6 py-4">{blog.category}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                      blog.status === 'PUBLISHED'
                        ? 'bg-green-100 text-green-800'
                        : blog.status === 'ARCHIVED'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {blog.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">{formatPublishedDate(blog.publishedAt || blog.createdAt)}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button
                      onClick={() => onEdit(blog)}
                      className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                    >
                      <i className="fas fa-edit"></i>
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(blog.id)}
                      className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700"
                    >
                      <i className="fas fa-trash"></i>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-gray-200 bg-gray-50 px-6 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-600">Showing {visibleBlogs.length} of {filteredBlogs.length} blogs</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPage((current) => Math.max(current - 1, 1))}
            disabled={page <= 1}
            className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Prev
          </button>
          <span className="text-sm text-gray-700">Page {page} of {pageCount}</span>
          <button
            type="button"
            onClick={() => setPage((current) => Math.min(current + 1, pageCount))}
            disabled={page >= pageCount}
            className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}

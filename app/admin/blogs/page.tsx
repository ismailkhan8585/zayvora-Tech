'use client'

import { useState, useEffect } from 'react'
import { useNotification } from '@/context/NotificationContext'
import BlogForm from '@/components/admin/BlogForm'
import BlogTable from '@/components/admin/BlogTable'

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

export default function AdminBlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null)
  const [showForm, setShowForm] = useState(false)
  const { success, error: showError, loading: showLoading, dismiss } = useNotification()

  useEffect(() => {
    fetchBlogs()
  }, [])

  const fetchBlogs = async () => {
    const loadingId = showLoading('Loading blogs...')
    try {
      const res = await fetch('/api/admin/blogs')
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Unable to load blogs')
      }
      setBlogs(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Fetch blogs failed', error)
      showError('Unable to load blogs')
      setBlogs([])
    } finally {
      dismiss(loadingId)
    }
  }

  const handleEdit = (blog: Blog) => {
    setSelectedBlog(blog)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this blog post?')) return
    const loadingId = showLoading('Deleting blog...')

    try {
      const res = await fetch(`/api/admin/blogs/${id}`, {
        method: 'DELETE',
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Delete failed')
      }
      success('Blog deleted successfully')
      fetchBlogs()
    } catch (error) {
      console.error(error)
      showError(error instanceof Error ? error.message : 'Delete failed')
    } finally {
      dismiss(loadingId)
    }
  }

  const handleFormSuccess = () => {
    setSelectedBlog(null)
    setShowForm(false)
    fetchBlogs()
  }

  return (
    <div className="p-3 sm:p-4 md:p-6">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Blog Management</h1>
          <p className="mt-2 text-sm text-gray-500">Create, edit, and publish blog posts for your site.</p>
        </div>
        <button
          onClick={() => {
            setSelectedBlog(null)
            setShowForm(true)
          }}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-black shadow-lg shadow-primary/20 transition hover:bg-primary-dark"
        >
          <i className="fas fa-plus"></i>
          New Blog Posts
        </button>
      </div>

      {showForm && (
        <BlogForm
          blog={selectedBlog}
          onSuccess={handleFormSuccess}
          onCancel={() => {
            setSelectedBlog(null)
            setShowForm(false)
          }}
        />
      )}

      <BlogTable blogs={blogs} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  )
}

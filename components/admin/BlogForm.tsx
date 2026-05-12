'use client'

import { useState, useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { useNotification } from '@/context/NotificationContext'
import { uploadImage } from '@/lib/cloudinary-frontend'
import { slugify } from '@/lib/slugify'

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
}

interface BlogFormProps {
  blog?: Blog | null
  onSuccess: () => void
  onCancel: () => void
}

export default function BlogForm({ blog, onSuccess, onCancel }: BlogFormProps) {
  const [loading, setLoading] = useState(false)
  const [imagePreview, setImagePreview] = useState(blog?.imageUrl || '')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const { register, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm()
  const { success, error: showError } = useNotification()
  const previousTitleRef = useRef('')

  const titleValue = watch('title')
  const slugValue = watch('slug')

  useEffect(() => {
    reset({
      title: blog?.title || '',
      slug: blog?.slug || '',
      author: blog?.author || '',
      category: blog?.category || '',
      shortDescription: blog?.shortDescription || '',
      content: blog?.content || '',
      tags: blog?.tags?.join(', ') || '',
      status: blog?.status || 'DRAFT',
    })
    setImagePreview(blog?.imageUrl || '')
    setSelectedFile(null)
  }, [blog, reset])

  useEffect(() => {
    if (!titleValue) return

    const generated = slugify(titleValue)
    const previousGenerated = slugify(previousTitleRef.current)

    if (!slugValue || slugValue === previousGenerated) {
      setValue('slug', generated)
    }

    previousTitleRef.current = titleValue
  }, [titleValue, slugValue, setValue])

  const handleImageChange = (file: File) => {
    setSelectedFile(file)
    const reader = new FileReader()
    reader.onloadend = () => setImagePreview(reader.result as string)
    reader.readAsDataURL(file)
  }

  const onSubmit = async (data: any) => {
    setLoading(true)

    try {
      let imageUrl = blog?.imageUrl || ''
      if (selectedFile) {
        imageUrl = await uploadImage(selectedFile, 'zayvora/blogs')
      }

      const payload = {
        title: data.title,
        slug: data.slug || slugify(data.title),
        author: data.author || '',
        category: data.category,
        shortDescription: data.shortDescription,
        content: data.content,
        imageUrl,
        tags: data.tags
          ? data.tags.split(',').map((tag: string) => tag.trim()).filter(Boolean)
          : [],
        status: data.status,
      }

      const url = blog ? `/api/admin/blogs/${blog.id}` : '/api/admin/blogs'
      const method = blog ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const result = await res.json()
      if (!res.ok) {
        throw new Error(result.error || 'Failed to save blog')
      }

      success(blog ? 'Blog updated successfully' : 'Blog created successfully')
      onSuccess()
    } catch (err) {
      console.error(err)
      showError(err instanceof Error ? err.message : 'Failed to save blog')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200 mb-8">
      <div className="bg-gradient-to-r from-primary to-primary-dark text-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">{blog ? 'Edit Blog Post' : 'Create Blog Post'}</h2>
            <p className="text-sm text-black/80 mt-1">Use the form below to add or update a blog entry.</p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold hover:bg-white/20 transition"
          >
            <i className="fas fa-times"></i>
            Cancel
          </button>
        </div>
      </div>

      <div className="p-6 sm:p-8 space-y-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Title *</label>
              <input
                {...register('title', { required: 'Title is required' })}
                className={`w-full rounded-3xl border px-4 py-3 text-sm transition focus:outline-none focus:ring-4 focus:ring-primary/20 ${errors.title ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Blog title"
              />
              {errors.title && <p className="text-red-500 text-sm mt-2">{errors.title.message as string}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Slug *</label>
              <input
                {...register('slug', { required: 'Slug is required' })}
                className={`w-full rounded-3xl border px-4 py-3 text-sm transition focus:outline-none focus:ring-4 focus:ring-primary/20 ${errors.slug ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="blog-post-title"
              />
              {errors.slug && <p className="text-red-500 text-sm mt-2">{errors.slug.message as string}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Author</label>
              <input
                {...register('author')}
                className="w-full rounded-3xl border border-gray-300 px-4 py-3 text-sm transition focus:outline-none focus:ring-4 focus:ring-primary/20"
                placeholder="Author name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Category *</label>
              <input
                {...register('category', { required: 'Category is required' })}
                className={`w-full rounded-3xl border px-4 py-3 text-sm transition focus:outline-none focus:ring-4 focus:ring-primary/20 ${errors.category ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Marketing, Tech, Product"
              />
              {errors.category && <p className="text-red-500 text-sm mt-2">{errors.category.message as string}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Short Description *</label>
              <textarea
                {...register('shortDescription', { required: 'Short description is required' })}
                rows={4}
                className={`w-full rounded-3xl border px-4 py-3 text-sm transition focus:outline-none focus:ring-4 focus:ring-primary/20 resize-none ${errors.shortDescription ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="A short summary for the blog card"
              />
              {errors.shortDescription && <p className="text-red-500 text-sm mt-2">{errors.shortDescription.message as string}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Tags</label>
              <input
                {...register('tags')}
                className="w-full rounded-3xl border border-gray-300 px-4 py-3 text-sm transition focus:outline-none focus:ring-4 focus:ring-primary/20"
                placeholder="web, design, saas"
              />
              <p className="text-xs text-gray-500 mt-2">Separate tags with commas.</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Content *</label>
            <textarea
              {...register('content', { required: 'Content is required' })}
              rows={8}
              className={`w-full rounded-3xl border px-4 py-3 text-sm transition focus:outline-none focus:ring-4 focus:ring-primary/20 resize-none ${errors.content ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="Write the full blog content here..."
            />
            {errors.content && <p className="text-red-500 text-sm mt-2">{errors.content.message as string}</p>}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Status *</label>
              <select
                {...register('status', { required: 'Status is required' })}
                className={`w-full rounded-3xl border px-4 py-3 text-sm transition focus:outline-none focus:ring-4 focus:ring-primary/20 ${errors.status ? 'border-red-500' : 'border-gray-300'}`}
              >
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="ARCHIVED">Archived</option>
              </select>
              {errors.status && <p className="text-red-500 text-sm mt-2">{errors.status.message as string}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Feature Image</label>
              <div
                onDragEnter={() => setDragActive(true)}
                onDragLeave={() => setDragActive(false)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault()
                  setDragActive(false)
                  const file = e.dataTransfer.files?.[0]
                  if (file) handleImageChange(file)
                }}
                className={`relative rounded-3xl border-2 border-dashed px-4 py-8 text-center transition ${dragActive ? 'border-primary bg-primary/10' : 'border-gray-300 bg-white hover:border-primary/50'}`}
              >
                <input
                  id="blog-image"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) handleImageChange(file)
                  }}
                />
                <label htmlFor="blog-image" className="cursor-pointer flex flex-col items-center gap-2">
                  <i className="fas fa-cloud-upload-alt text-3xl text-primary"></i>
                  <p className="font-semibold text-gray-700">Drag image here or click to upload</p>
                  <p className="text-xs text-gray-500">PNG, JPG, or WebP</p>
                </label>
              </div>
              {imagePreview ? (
                <div className="mt-4 rounded-3xl overflow-hidden border border-gray-200 shadow-sm">
                  <img src={imagePreview} alt="Blog preview" className="w-full object-cover h-52" />
                </div>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={onCancel}
              className="w-full sm:w-auto px-6 py-3 rounded-full border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-black shadow-lg shadow-primary/20 hover:bg-primary-dark transition"
              disabled={loading}
            >
              <i className={`fas ${blog ? 'fa-save' : 'fa-paper-plane'}`}></i>
              {loading ? 'Saving...' : blog ? 'Update Blog' : 'Create Blog'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

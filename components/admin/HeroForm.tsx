'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNotification } from '@/context/NotificationContext'
import { uploadImage } from '@/lib/cloudinary-frontend'

import Image from 'next/image'

interface HeroFormProps {
  slide?: any
  onSuccess: () => void
  onCancel: () => void
}

export default function HeroForm({ slide, onSuccess, onCancel }: HeroFormProps) {
  const [loading, setLoading] = useState(false)
  const [imagePreview, setImagePreview] = useState(slide?.imageUrl || '')
  const [imageUrl, setImageUrl] = useState(slide?.imageUrl || '')
  const [dragActive, setDragActive] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const { success, error: showError, loading: showLoading, dismiss } = useNotification()

  useEffect(() => {
    if (slide) {
      reset(slide)
      setImagePreview(slide.imageUrl)
      setImageUrl(slide.imageUrl)
    }
  }, [slide, reset])

  const onSubmit = async (data: any) => {
    setLoading(true)
    
    try {
      const payload = {
        title: data.title,
        subtitle: data.subtitle,
        description: data.description,
        active: data.active,
        order: data.order || 0,
        imageUrl: imageUrl || null
      }

      const url = slide 
        ? `/api/admin/hero-slides/${slide.id}`
        : '/api/admin/hero-slides'
      
      const method = slide ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (res.ok) {
        success(slide ? 'Slide updated!' : 'Slide created!')
        onSuccess()
      } else {
        throw new Error('Failed to save slide')
      }
    } catch (error) {
      showError('Failed to save slide')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const loadingId = showLoading('Uploading image...')
      try {
        const url = await uploadImage(file, 'saudiscraptrader/hero')
        setImageUrl(url)
        setImagePreview(URL.createObjectURL(file))
        success('Image uploaded successfully')
      } catch (error) {
        showError('Failed to upload image')
        console.error(error)
      } finally {
        dismiss(loadingId)
      }
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    const files = e.dataTransfer?.files
    if (files && files[0]) {
      const file = files[0]
      const loadingId = showLoading('Uploading image...')
      try {
        const url = await uploadImage(file, 'saudiscraptrader/hero')
        setImageUrl(url)
        setImagePreview(URL.createObjectURL(file))
        success('Image uploaded successfully')
      } catch (error) {
        showError('Failed to upload image')
        console.error(error)
      } finally {
        dismiss(loadingId)
      }
    }
  }

  return (
    <div
      className="bg-white rounded-xl shadow-lg overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300"
    >
      <div className="bg-gradient-to-r from-primary to-primary-dark text-white p-8">
        <h2 className="text-3xl font-bold flex items-center">
          <i className={`fas ${slide ? 'fa-edit' : 'fa-plus'} mr-3`}></i>
          {slide ? 'Edit Hero Slide' : 'Add New Hero Slide'}
        </h2>
      </div>

      <div className="p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* English and Arabic Titles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="animate-in fade-in slide-in-from-left-4 duration-500">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                <i className="fas fa-heading mr-2 text-primary"></i>
                Title (English) *
              </label>
              <input
                {...register('title', { required: 'Title is required' })}
                className={`w-full px-4 py-3 border-2 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300 ${
                  errors.title ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Hero slide title"
              />
              {errors.title && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <i className="fas fa-exclamation-circle mr-2"></i>
                  {errors.title.message as string}
                </p>
              )}
            </div>

            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                <i className="fas fa-heading mr-2 text-primary"></i>
                Ø§Ù„Ø¹Ù†ÙˆØ§Ù† (Ø§Ù„Ø¹Ø±Ø¨ÙŠØ©) *
              </label>
              <input
                {...register('subtitle', { required: 'Subtitle is required' })}
                className={`w-full px-4 py-3 border-2 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300 font-cairo text-right ${
                  errors.subtitle ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Ø§Ù„Ø¹Ù†ÙˆØ§Ù† Ø¨Ø§Ù„Ø¹Ø±Ø¨ÙŠØ©"
              />
              {errors.subtitle && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <i className="fas fa-exclamation-circle mr-2"></i>
                  {errors.subtitle.message as string}
                </p>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
            <label className="block text-sm font-bold text-gray-700 mb-3">
              <i className="fas fa-align-left mr-2 text-primary"></i>
              Description *
            </label>
            <textarea
              {...register('description', { required: 'Description is required' })}
              rows={3}
              className={`w-full px-4 py-3 border-2 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300 resize-none ${
                errors.description ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Describe the hero slide..."
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-2 flex items-center">
                <i className="fas fa-exclamation-circle mr-2"></i>
                {errors.description.message as string}
              </p>
            )}
          </div>



          {/* Order */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
            <label className="block text-sm font-bold text-gray-700 mb-3">
              <i className="fas fa-sort-numeric-up mr-2 text-primary"></i>
              Display Order
            </label>
            <input
              type="number"
              {...register('order')}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300"
              placeholder="0"
            />
          </div>

          {/* Image Upload */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
            <label className="block text-sm font-bold text-gray-700 mb-3">
              <i className="fas fa-image mr-2 text-primary"></i>
              Hero Image
            </label>
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 ${
                dragActive
                  ? 'border-primary bg-primary/10'
                  : 'border-gray-300 hover:border-primary/50'
              }`}
            >
              <input
                type="file"
                accept="image/*"
                {...register('image')}
                onChange={handleImageChange}
                className="hidden"
                id="image-input"
              />
              <label htmlFor="image-input" className="cursor-pointer">
                <div className="flex flex-col items-center space-y-2">
                  <i className="fas fa-cloud-upload-alt text-4xl text-primary"></i>
                  <p className="text-gray-700 font-semibold">Drag and drop your image here</p>
                  <p className="text-gray-500 text-sm">or click to select from computer</p>
                </div>
              </label>
            </div>

            {imagePreview && (
              <div className="mt-6">
                <p className="text-sm font-semibold text-gray-700 mb-4">Image Preview:</p>
                <div className="relative h-48 w-full rounded-lg overflow-hidden shadow-lg">
                  <Image
                    src={imagePreview}
                    alt="Preview"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Active Checkbox */}
          <div
            className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg animate-in fade-in slide-in-from-bottom-4 duration-500 delay-500"
          >
            <input
              type="checkbox"
              {...register('active')}
              defaultChecked={slide?.active ?? true}
              id="active"
              className="w-5 h-5 text-primary rounded cursor-pointer"
            />
            <label htmlFor="active" className="flex items-center cursor-pointer">
              <i className="fas fa-check-circle mr-2 text-primary text-lg"></i>
              <span className="font-semibold text-gray-700">Active / Visible</span>
            </label>
          </div>

          {/* Action Buttons */}
          <div
            className="flex justify-end space-x-4 pt-6 border-t animate-in fade-in slide-in-from-bottom-4 duration-500 delay-700"
          >
            <button
              type="button"
              onClick={onCancel}
              className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-300 disabled:opacity-50"
              disabled={loading}
            >
              <i className="fas fa-times mr-2"></i>
              Cancel
            </button>
            <button
              type="submit"
              className="px-8 py-3 bg-[#0D1B3E] hover:bg-[#1E6FD9] text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center shadow-sm"
              disabled={loading}
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner animate-spin mr-2"></i>
                  Saving...
                </>
              ) : (
                <>
                  <i className={`fas ${slide ? 'fa-check-circle' : 'fa-plus-circle'} mr-2`}></i>
                  {slide ? 'Update Slide' : 'Create Slide'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}


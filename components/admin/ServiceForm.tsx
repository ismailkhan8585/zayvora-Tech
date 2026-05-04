'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNotification } from '@/context/NotificationContext'
import { uploadImage } from '@/lib/cloudinary-frontend'

import Image from 'next/image'

interface ServiceFormProps {
  service?: any
  onSuccess: () => void
  onCancel: () => void
}

const ICONS = [
  'presence',
  'social',
  'ecommerce',
  'web',
  'ads',
  'design',
  'video',
  'content',
  'b2b',
  'software',
  'branding',
]

export default function ServiceForm({ service, onSuccess, onCancel }: ServiceFormProps) {
  const [loading, setLoading] = useState(false)
  const [imagePreview, setImagePreview] = useState(service?.imageUrl || '')
  const [imageUrl, setImageUrl] = useState(service?.imageUrl || '')
  const [dragActive, setDragActive] = useState(false)
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm()
  const { success, error: showError, loading: showLoading, dismiss } = useNotification()
  // Keep a reference to the file input register so we can call its onChange
  const imageRegister = register('image') as any

  useEffect(() => {
    if (service) {
      // Convert features array to comma-separated string for the form
      const serviceWithFeaturesString = {
        ...service,
        features: service.features?.join(', ') || ''
      }
      reset(serviceWithFeaturesString)
      setImagePreview(service.imageUrl)
      setImageUrl(service.imageUrl)
    }
  }, [service, reset])

  const onSubmit = async (data: any) => {
    setLoading(true)
    
    try {
      // Convert comma-separated features to array
      let featuresArray: string[] = []
      if (Array.isArray(data.features)) {
        featuresArray = data.features as string[]
      } else if (typeof data.features === 'string') {
        featuresArray = data.features.split(',').map((f: string) => f.trim()).filter((f: string) => f)
      }

      const payload = {
        title: data.title,
        description: data.description,
        shortDescription: data.shortDescription || '',
        icon: data.icon || null,
        features: featuresArray,
        active: data.active,
        order: data.order || 0,
        imageUrl: imageUrl || null
      }

      const url = service 
        ? `/api/admin/services/${service.id}`
        : '/api/admin/services'
      
      const method = service ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (res.ok) {
        success(service ? 'Service updated!' : 'Service created!')
        onSuccess()
      } else {
        throw new Error('Failed to save service')
      }
    } catch (error) {
      showError('Failed to save service')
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
        const url = await uploadImage(file, 'zayvora/services')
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
        const url = await uploadImage(file, 'zayvora/services')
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
          <i className={`fas ${service ? 'fa-edit' : 'fa-plus'} mr-3`}></i>
          {service ? 'Edit Service' : 'Add New Service'}
        </h2>
      </div>

      <div className="p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* English and Arabic Titles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="animate-in fade-in slide-in-from-left-4 duration-500">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                <i className="fas fa-heading mr-2 text-primary"></i>
                Service Title *
              </label>
              <input
                {...register('title', { required: 'Title is required' })}
                className={`w-full px-4 py-3 border-2 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300 ${
                  errors.title ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Service name"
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
                Short Description
              </label>
              <input
                {...register('shortDescription')}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300"
                placeholder="Brief summary (optional)"
              />
            </div>
          </div>

          {/* Icon Selection with Upload Option */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
            <label className="block text-sm font-bold text-gray-700 mb-3">
              <i className="fas fa-icon mr-2 text-primary"></i>
              Service Icon
            </label>
            <div className="space-y-4">
              {/* Upload custom icon */}
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-primary/50 transition-all">
                <input
                  type="file"
                  accept="image/*"
                  {...register('iconImage')}
                  className="hidden"
                  id="icon-upload"
                />
                <label htmlFor="icon-upload" className="cursor-pointer flex items-center gap-2 text-gray-600 hover:text-primary">
                  <i className="fas fa-upload"></i>
                  <span>Upload custom icon (optional)</span>
                </label>
              </div>
              
              {/* Or select from predefined icons */}
              <select
                {...register('icon')}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300"
              >
                <option value="">Select a predefined icon</option>
                {ICONS.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon.charAt(0).toUpperCase() + icon.slice(1).replace(/-/g, ' ')}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Features */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
            <label className="block text-sm font-bold text-gray-700 mb-3">
              <i className="fas fa-list mr-2 text-primary"></i>
              Features
            </label>
            <textarea
              {...register('features')}
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300 resize-none"
              placeholder="Feature 1, Feature 2, Feature 3 (comma-separated)"
              defaultValue={service?.features ? service.features.join(', ') : ''}
            />
            <p className="text-xs text-gray-500 mt-1">Separate features with commas</p>
          </div>

          {/* Description */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
            <label className="block text-sm font-bold text-gray-700 mb-3">
              <i className="fas fa-align-left mr-2 text-secondary"></i>
              Description *
            </label>
            <textarea
              {...register('description', { required: 'Description is required' })}
              rows={4}
              className={`w-full px-4 py-3 border-2 rounded-lg focus:border-secondary focus:ring-4 focus:ring-secondary/20 transition-all duration-300 resize-none ${
                errors.description ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Describe the service..."
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-2 flex items-center">
                <i className="fas fa-exclamation-circle mr-2"></i>
                {errors.description.message as string}
              </p>
            )}
          </div>

          {/* Order */}
          <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-400">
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
          </div>

          {/* Image Upload */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-500">
            <label className="block text-sm font-bold text-gray-700 mb-3">
                <i className="fas fa-image mr-2 text-primary"></i>
              Service Image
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
                {...imageRegister}
                onChange={(e) => {
                  // call react-hook-form's onChange so the file is recorded in form values
                  if (imageRegister && typeof imageRegister.onChange === 'function') imageRegister.onChange(e)
                  // also update local preview
                  handleImageChange(e as React.ChangeEvent<HTMLInputElement>)
                }}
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
                <div className="relative h-48 w-48 rounded-lg overflow-hidden shadow-lg">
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
            className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg animate-in fade-in slide-in-from-bottom-4 duration-500 delay-700"
          >
            <input
              type="checkbox"
              {...register('active')}
              defaultChecked={service?.active ?? true}
              id="active"
              className="w-5 h-5 text-secondary rounded cursor-pointer"
            />
            <label htmlFor="active" className="flex items-center cursor-pointer">
              <i className="fas fa-check-circle mr-2 text-secondary text-lg"></i>
              <span className="font-semibold text-gray-700">Active / Visible</span>
            </label>
          </div>

          {/* Action Buttons */}
          <div
            className="flex justify-end space-x-4 pt-6 border-t animate-in fade-in slide-in-from-bottom-4 duration-500 delay-1000"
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
                  <i className={`fas ${service ? 'fa-check-circle' : 'fa-plus-circle'} mr-2`}></i>
                  {service ? 'Update Service' : 'Create Service'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}


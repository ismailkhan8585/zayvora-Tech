'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import { motion } from 'framer-motion'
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
  const [dragActive, setDragActive] = useState(false)
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm()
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
    }
  }, [service, reset])

  const onSubmit = async (data: any) => {
    setLoading(true)
    
    try {
      const formData = new FormData()
      formData.append('title', data.title)
      formData.append('description', data.description)
      if (data.shortDescription) {
        formData.append('shortDescription', data.shortDescription)
      }
      // Add icon and features
      if (data.icon) {
        formData.append('icon', data.icon)
      }
      if (data.features) {
        // Convert comma-separated features to array (handle both string and array formats)
        let featuresArray: string[] = []
        if (Array.isArray(data.features)) {
          featuresArray = data.features as string[]
        } else if (typeof data.features === 'string') {
          featuresArray = data.features.split(',').map((f: string) => f.trim()).filter((f: string) => f)
        }
        featuresArray.forEach((feature: string) => {
          formData.append('features', feature)
        })
      }
      formData.append('active', data.active)
      formData.append('order', data.order || '0')
      
      // Debug: log what image data looks like
      console.log('Form submit - data.image:', data.image)
      console.log('Form submit - data.image[0]:', data.image ? data.image[0] : undefined)
      
      if (data.image && data.image[0]) {
        formData.append('image', data.image[0])
        console.log('Appending image:', data.image[0].name, data.image[0].size)
      }

      const url = service 
        ? `/api/admin/services/${service.id}`
        : '/api/admin/services'
      
      const method = service ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        body: formData,
        credentials: 'include'
      })

      if (res.ok) {
        toast.success(service ? 'Service updated!' : 'Service created!')
        onSuccess()
      } else {
        // Try to get error details from response
        let errorMessage = 'Failed to save service'
        try {
          const errorData = await res.json()
          errorMessage = errorData.error || errorData.details || errorMessage
          console.error('Service save error:', errorData)
        } catch {
          console.error('Service save failed with status:', res.status)
        }
        throw new Error(errorMessage)
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save service')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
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

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    const files = e.dataTransfer?.files
    if (files && files[0]) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(files[0])
      // store the dropped files into react-hook-form so they will be submitted
      setValue('image', files)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden"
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
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <label className="block text-sm font-bold text-gray-700 mb-3">
                <i className="fas fa-heading mr-2 text-primary"></i>
                Short Description
              </label>
              <input
                {...register('shortDescription')}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300"
                placeholder="Brief summary (optional)"
              />
            </motion.div>
          </div>

          {/* Icon Selection with Upload Option */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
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
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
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
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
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
          </motion.div>

          {/* Order */}
          <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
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
            </motion.div>
          </div>

          {/* Image Upload */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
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
          </motion.div>

          {/* Active Checkbox */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg"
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
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex justify-end space-x-4 pt-6 border-t"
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
          </motion.div>
        </form>
      </div>
    </motion.div>
  )
}


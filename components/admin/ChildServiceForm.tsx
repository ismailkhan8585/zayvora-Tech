'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface ChildServiceFormProps {
  childService?: any
  parentServiceId: string
  parentServiceName?: string
  onSuccess: () => void
  onCancel: () => void
}

const ICONS = [
  'fa-code',
  'fa-laptop-code',
  'fa-database',
  'fa-server',
  'fa-cloud',
  'fa-mobile-alt',
  'fa-tablet-alt',
  'fa-desktop',
  'fa-globe',
  'fa-shield-alt',
  'fa-lock',
  'fa-chart-line',
  'fa-chart-bar',
  'fa-pie-chart',
  'fa-cogs',
  'fa-rocket',
  'fa-sync',
  'fa-plug',
  'fa-wifi',
  'fa-bug'
]

export default function ChildServiceForm({ 
  childService, 
  parentServiceId,
  parentServiceName,
  onSuccess, 
  onCancel 
}: ChildServiceFormProps) {
  const [loading, setLoading] = useState(false)
  const [imagePreview, setImagePreview] = useState(childService?.imageUrl || '')
  const [dragActive, setDragActive] = useState(false)
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm()
  
  const imageRegister = register('image') as any

  useEffect(() => {
    if (childService) {
      const serviceWithArraysString = {
        ...childService,
        features: childService.features?.join(', ') || '',
        technologies: childService.technologies?.join(', ') || ''
      }
      reset(serviceWithArraysString)
      setImagePreview(childService.imageUrl)
    }
  }, [childService, reset])

  const onSubmit = async (data: any) => {
    setLoading(true)
    
    try {
      const formData = new FormData()
      formData.append('name', data.name)
      formData.append('description', data.description)
      if (data.shortDescription) {
        formData.append('shortDescription', data.shortDescription)
      }
      if (data.icon) {
        formData.append('icon', data.icon)
      }
      if (data.price) {
        formData.append('price', data.price)
      }
      if (data.duration) {
        formData.append('duration', data.duration)
      }
      formData.append('parentServiceId', parentServiceId)
      
      // Add features
      if (data.features) {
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
      
      // Add technologies
      if (data.technologies) {
        let technologiesArray: string[] = []
        if (Array.isArray(data.technologies)) {
          technologiesArray = data.technologies as string[]
        } else if (typeof data.technologies === 'string') {
          technologiesArray = data.technologies.split(',').map((t: string) => t.trim()).filter((t: string) => t)
        }
        technologiesArray.forEach((tech: string) => {
          formData.append('technologies', tech)
        })
      }
      
      formData.append('active', data.active)
      formData.append('order', data.order || '0')
      
      if (data.image && data.image[0]) {
        formData.append('image', data.image[0])
      }

      const url = childService 
        ? `/api/admin/child-services/${childService.id}`
        : '/api/admin/child-services'
      
      const method = childService ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        body: formData,
        credentials: 'include'
      })

      if (res.ok) {
        toast.success(childService ? 'Child service updated!' : 'Child service created!')
        onSuccess()
      } else {
        let errorMessage = 'Failed to save child service'
        try {
          const errorData = await res.json()
          errorMessage = errorData.error || errorData.details || errorMessage
        } catch (e) {}
        toast.error(errorMessage)
      }
    } catch (error) {
      console.error('Error saving child service:', error)
      toast.error('Failed to save child service')
    } finally {
      setLoading(false)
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
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      const reader = new FileReader()
      reader.onload = (e) => setImagePreview(e.target?.result as string)
      reader.readAsDataURL(file)
      setValue('image', [file])
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      const reader = new FileReader()
      reader.onload = (e) => setImagePreview(e.target?.result as string)
      reader.readAsDataURL(file)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-lg p-4 md:p-6 mb-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">
          {childService ? 'Edit Child Service' : 'Add New Child Service'}
        </h2>
        <button
          onClick={onCancel}
          className="text-gray-500 hover:text-gray-700"
        >
          <i className="fas fa-times text-xl"></i>
        </button>
      </div>
      
      {parentServiceName && (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-700">
            <i className="fas fa-info-circle mr-2"></i>
            Adding child service to: <strong>{parentServiceName}</strong>
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            {...register('name', { required: 'Name is required' })}
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="e.g., Web Development, Mobile App, etc."
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-500">{errors.name.message as string}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            {...register('description', { required: 'Description is required' })}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Describe this service in detail..."
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-500">{errors.description.message as string}</p>
          )}
        </div>

        {/* Short Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Short Description
          </label>
          <input
            {...register('shortDescription')}
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="A brief summary (shown in cards)"
          />
        </div>

        {/* Icon Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Icon
          </label>
          <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2">
            {ICONS.map((icon) => (
              <label
                key={icon}
                className={`cursor-pointer p-2 rounded-lg border-2 flex items-center justify-center transition-colors ${
                  (register('icon') as any).value === icon || (childService?.icon === icon)
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  {...register('icon')}
                  type="radio"
                  value={icon}
                  className="sr-only"
                  defaultChecked={childService?.icon === icon}
                />
                <i className={`fas ${icon} text-lg text-gray-700`}></i>
              </label>
            ))}
          </div>
        </div>

        {/* Price and Duration Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Price
            </label>
            <input
              {...register('price')}
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., $500 - $1000"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Duration
            </label>
            <input
              {...register('duration')}
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., 2-4 weeks"
            />
          </div>
        </div>

        {/* Features */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Features
          </label>
          <input
            {...register('features')}
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Comma separated: Feature 1, Feature 2, Feature 3"
          />
          <p className="mt-1 text-xs text-gray-500">Separate multiple features with commas</p>
        </div>

        {/* Technologies */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Technologies
          </label>
          <input
            {...register('technologies')}
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Comma separated: React, Node.js, MongoDB"
          />
          <p className="mt-1 text-xs text-gray-500">Separate multiple technologies with commas</p>
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Image
          </label>
          <div
            className={`border-2 border-dashed rounded-lg p-4 text-center ${
              dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            {imagePreview ? (
              <div className="relative">
                <Image
                  src={imagePreview}
                  alt="Preview"
                  width={200}
                  height={150}
                  className="mx-auto rounded-lg object-cover"
                  unoptimized
                />
                <button
                  type="button"
                  onClick={() => {
                    setImagePreview('')
                    setValue('image', null as any)
                  }}
                  className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-1"
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
            ) : (
              <div className="py-4">
                <i className="fas fa-cloud-upload-alt text-4xl text-gray-400 mb-2"></i>
                <p className="text-sm text-gray-500">Drag and drop an image or</p>
                <label className="cursor-pointer text-blue-500 hover:text-blue-600 font-medium">
                  browse
                  <input
                    {...imageRegister}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      imageRegister.onChange(e)
                      handleImageChange(e)
                    }}
                  />
                </label>
              </div>
            )}
          </div>
        </div>

        {/* Order and Active */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Display Order
            </label>
            <input
              {...register('order')}
              type="number"
              defaultValue={0}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div className="flex items-center">
            <label className="flex items-center cursor-pointer">
              <input
                {...register('active')}
                type="checkbox"
                defaultChecked={childService?.active !== false}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">Active</span>
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-medium"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-1 px-4 py-2 bg-[#0D1B3E] hover:bg-[#1E6FD9] text-white rounded-lg transition font-medium disabled:opacity-50"
          >
            {loading ? (
              <i className="fas fa-spinner fa-spin mr-2"></i>
            ) : (
              <i className="fas fa-save mr-2"></i>
            )}
            {childService ? 'Update' : 'Create'} Child Service
          </button>
        </div>
      </form>
    </motion.div>
  )
}

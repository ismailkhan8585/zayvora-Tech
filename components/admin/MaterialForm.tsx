'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNotification } from '@/context/NotificationContext'
import { uploadImage } from '@/lib/cloudinary-frontend'

import Image from 'next/image'

interface MaterialFormProps {
  material?: any
  onSuccess: () => void
  onCancel: () => void
}

export default function MaterialForm({ material, onSuccess, onCancel }: MaterialFormProps) {
  const [loading, setLoading] = useState(false)
  const [imagePreview, setImagePreview] = useState(material?.imageUrl || '')
  const [dragActive, setDragActive] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const { success, error: showError } = useNotification()

  useEffect(() => {
    if (material) {
      reset(material)
      setImagePreview(material.imageUrl)
    }
  }, [material, reset])

  const onSubmit = async (data: any) => {
    setLoading(true)
    
    try {
      let imageUrl = material?.imageUrl || ''

      // Upload image if selected
      if (selectedFile) {
        imageUrl = await uploadImage(selectedFile, 'zayvora/materials')
      }

      const payload = {
        title: data.title,
        arabicTitle: data.arabicTitle || '',
        description: data.description,
        category: data.category,
        price: parseFloat(data.price) || 0,
        active: data.active ?? true,
        order: parseInt(data.order) || 0,
        imageUrl
      }

      const url = material 
        ? `/api/admin/materials/${material.id}`
        : '/api/admin/materials'
      
      const method = material ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      })

      if (res.ok) {
        success(material ? 'Material updated!' : 'Material created!')
        onSuccess()
      } else {
        const errorData = await res.json()
        throw new Error(errorData.error || 'Failed to save material')
      }
    } catch (error) {
      showError(error instanceof Error ? error.message : 'Failed to save material')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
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
      setSelectedFile(files[0])
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(files[0])
    }
  }

  return (
    <div
      className="bg-white rounded-xl shadow-lg overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300"
    >
      <div className="bg-gradient-to-r from-primary to-primary-dark text-white p-8">
        <h2 className="text-3xl font-bold flex items-center">
          <i className={`fas ${material ? 'fa-edit' : 'fa-plus'} mr-3`}></i>
          {material ? 'Edit Material' : 'Add New Material'}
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
                placeholder="Material title"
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
                {...register('arabicTitle', { required: 'Arabic title is required' })}
                className={`w-full px-4 py-3 border-2 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300 font-cairo text-right ${
                  errors.arabicTitle ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Ø§Ù„Ø¹Ù†ÙˆØ§Ù† Ø¨Ø§Ù„Ø¹Ø±Ø¨ÙŠØ©"
              />
              {errors.arabicTitle && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <i className="fas fa-exclamation-circle mr-2"></i>
                  {errors.arabicTitle.message as string}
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
              rows={4}
              className={`w-full px-4 py-3 border-2 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300 resize-none ${
                errors.description ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Describe the material..."
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-2 flex items-center">
                <i className="fas fa-exclamation-circle mr-2"></i>
                {errors.description.message as string}
              </p>
            )}
          </div>

          {/* Category, Price, Order */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                <i className="fas fa-tags mr-2 text-primary"></i>
                Category *
              </label>
              <select
                {...register('category', { required: 'Category is required' })}
                className={`w-full px-4 py-3 border-2 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300 ${
                  errors.category ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select Category</option>
                <option value="Building Materials">Building Materials</option>
                <option value="Metal Products">Metal Products</option>
                <option value="Electrical">Electrical</option>
                <option value="Plumbing">Plumbing</option>
                <option value="Paint & Coatings">Paint & Coatings</option>
                <option value="Other">Other</option>
              </select>
              {errors.category && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <i className="fas fa-exclamation-circle mr-2"></i>
                  {errors.category.message as string}
                </p>
              )}
            </div>

            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                <i className="fas fa-dollar-sign mr-2 text-primary"></i>
                Price
              </label>
              <input
                {...register('price')}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300"
                placeholder="e.g., 25.00 SAR"
              />
            </div>

            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-400">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                <i className="fas fa-sort-numeric-up mr-2 text-primary"></i>
                Order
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
              Material Image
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
              defaultChecked={material?.active ?? true}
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
                  <i className={`fas ${material ? 'fa-check-circle' : 'fa-plus-circle'} mr-2`}></i>
                  {material ? 'Update Material' : 'Create Material'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

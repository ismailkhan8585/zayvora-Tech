'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNotification } from '@/context/NotificationContext'
import { uploadImage } from '@/lib/cloudinary-frontend'

import Image from 'next/image'

interface TeamFormProps {
  member?: any
  onSuccess: () => void
  onCancel: () => void
}

export default function TeamForm({ member, onSuccess, onCancel }: TeamFormProps) {
  const [loading, setLoading] = useState(false)
  const [imagePreview, setImagePreview] = useState(member?.imageUrl || '')
  const [coverImagePreview, setCoverImagePreview] = useState(member?.coverImage || '')
  const [dragActive, setDragActive] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [selectedCoverFile, setSelectedCoverFile] = useState<File | null>(null)
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const { success, error: showError } = useNotification()

  useEffect(() => {
    if (member) {
      reset({
        ...member,
        skills: member.skills?.join(', ') || ''
      })
      setImagePreview(member.imageUrl)
    }
  }, [member, reset])

  const onSubmit = async (data: any) => {
    setLoading(true)
    
    try {
      let imageUrl = member?.imageUrl || ''
      let coverImageUrl = member?.coverImage || ''

      // Upload profile image if selected
      if (selectedFile) {
        imageUrl = await uploadImage(selectedFile, 'zayvora/team')
      }

      // Upload cover image if selected
      if (selectedCoverFile) {
        coverImageUrl = await uploadImage(selectedCoverFile, 'zayvora/team/covers')
      }

      const payload = {
        name: data.name,
        role: data.role,
        bio: data.bio || '',
        shortBio: data.shortBio || '',
        experience: data.experience || '',
        skills: data.skills ? data.skills.split(',').map((s: string) => s.trim()) : [],
        phone: data.phone || '',
        whatsapp: data.whatsapp || '',
        linkedin: data.linkedin || '',
        portfolio: data.portfolio || '',
        github: data.github || '',
        twitter: data.twitter || '',
        email: data.email || '',
        facebook: data.facebook || '',
        active: data.active ?? true,
        order: parseInt(data.order) || 0,
        imageUrl,
        coverImage: coverImageUrl
      }

      const url = member 
        ? `/api/admin/team/${member.id}`
        : '/api/admin/team'
      
      const method = member ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      })

      if (res.ok) {
        success(member ? 'Team member updated!' : 'Team member created!')
        onSuccess()
      } else {
        const errorData = await res.json()
        throw new Error(errorData.error || 'Failed to save team member')
      }
    } catch (error) {
      showError(error instanceof Error ? error.message : 'Failed to save team member')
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
          <i className={`fas ${member ? 'fa-edit' : 'fa-plus'} mr-3`}></i>
          {member ? 'Edit Team Member' : 'Add New Team Member'}
        </h2>
      </div>

      <div className="p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Name and LinkedIn */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="animate-in fade-in slide-in-from-left-4 duration-500">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                <i className="fas fa-user mr-2 text-primary"></i>
                Full Name *
              </label>
              <input
                {...register('name', { required: 'Name is required' })}
                className={`w-full px-4 py-3 border-2 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300 ${
                  errors.name ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Team member name"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <i className="fas fa-exclamation-circle mr-2"></i>
                  {errors.name.message as string}
                </p>
              )}
            </div>

            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                <i className="fab fa-linkedin mr-2 text-primary"></i>
                LinkedIn Profile
              </label>
              <input
                {...register('linkedin')}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300"
                placeholder="linkedin.com/in/username"
              />
            </div>
          </div>

          {/* Role */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
            <label className="block text-sm font-bold text-gray-700 mb-3">
              <i className="fas fa-briefcase mr-2 text-primary"></i>
              Job Title / Role *
            </label>
            <input
              {...register('role', { required: 'Role is required' })}
              className={`w-full px-4 py-3 border-2 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300 ${
                errors.role ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="e.g., Sales Manager, Engineer"
            />
            {errors.role && (
              <p className="text-red-500 text-sm mt-2 flex items-center">
                <i className="fas fa-exclamation-circle mr-2"></i>
                {errors.role.message as string}
              </p>
            )}
          </div>

          {/* Experience / Job Description */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150">
            <label className="block text-sm font-bold text-gray-700 mb-3">
              <i className="fas fa-certificate mr-2 text-primary"></i>
              Experience / Job Description
            </label>
            <textarea
              {...register('experience')}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300"
              placeholder="e.g., 5+ years of experience in software development..."
              rows={3}
            />
          </div>

          {/* Expertise / Skills */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
            <label className="block text-sm font-bold text-gray-700 mb-3">
              <i className="fas fa-tools mr-2 text-primary"></i>
              Expertise / Skills
            </label>
            <input
              {...register('skills')}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300"
              placeholder="e.g., Leadership, Strategy, Innovation, Development (comma-separated)"
            />
            <p className="text-xs text-gray-500 mt-1">Separate skills with commas</p>
          </div>

          {/* Phone and WhatsApp */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                <i className="fas fa-phone mr-2 text-primary"></i>
                Phone Number *
              </label>
              <input
                {...register('phone', { required: 'Phone is required' })}
                className={`w-full px-4 py-3 border-2 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300 ${
                  errors.phone ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="+966 50 1234567"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <i className="fas fa-exclamation-circle mr-2"></i>
                  {errors.phone.message as string}
                </p>
              )}
            </div>

            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                <i className="fab fa-whatsapp mr-2 text-primary"></i>
                WhatsApp Number *
              </label>
              <input
                {...register('whatsapp', { required: 'WhatsApp is required' })}
                className={`w-full px-4 py-3 border-2 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300 ${
                  errors.whatsapp ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="+966 50 1234567"
              />
              {errors.whatsapp && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <i className="fas fa-exclamation-circle mr-2"></i>
                  {errors.whatsapp.message as string}
                </p>
              )}
            </div>
          </div>

          {/* Social Links - LinkedIn, Portfolio, Facebook */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-400">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                <i className="fab fa-linkedin mr-2 text-primary"></i>
                LinkedIn Profile
              </label>
              <input
                type="text"
                {...register('linkedin')}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300"
                placeholder="linkedin.com/in/username"
              />
            </div>

            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-450">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                <i className="fas fa-globe mr-2 text-primary"></i>
                Portfolio Website
              </label>
              <input
                type="text"
                {...register('portfolio')}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300"
                placeholder="yourwebsite.com"
              />
            </div>

            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-500">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                <i className="fab fa-facebook mr-2 text-primary"></i>
                Facebook Profile
              </label>
              <input
                type="text"
                {...register('facebook')}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300"
                placeholder="facebook.com/username"
              />
            </div>
          </div>

          {/* Order */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-600">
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
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-700">
            <label className="block text-sm font-bold text-gray-700 mb-3">
              <i className="fas fa-image mr-2 text-primary"></i>
              Profile Photo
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
                  <p className="text-gray-700 font-semibold">Drag and drop your photo here</p>
                  <p className="text-gray-500 text-sm">or click to select from computer</p>
                </div>
              </label>
            </div>

            {imagePreview && (
              <div className="mt-6">
                <p className="text-sm font-semibold text-gray-700 mb-4">Photo Preview:</p>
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

          {/* Cover Image Upload */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-800">
            <label className="block text-sm font-bold text-gray-700 mb-3">
              <i className="fas fa-images mr-2 text-primary"></i>
              Cover Photo (Optional)
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-primary/50 transition-all duration-300">
              <input
                type="file"
                accept="image/*"
                {...register('coverImage')}
                className="hidden"
                id="cover-image-input"
              />
              <label htmlFor="cover-image-input" className="cursor-pointer">
                <div className="flex flex-col items-center space-y-2">
                  <i className="fas fa-cloud-upload-alt text-2xl text-primary"></i>
                  <p className="text-gray-700 font-semibold text-sm">Upload Cover Photo</p>
                  <p className="text-gray-500 text-xs">Recommended: 1920x400px</p>
                </div>
              </label>
            </div>

            {coverImagePreview && (
              <div className="mt-4">
                <p className="text-sm font-semibold text-gray-700 mb-2">Cover Preview:</p>
                <div className="relative h-32 w-full rounded-lg overflow-hidden shadow-lg">
                  <Image
                    src={coverImagePreview}
                    alt="Cover Preview"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Active Checkbox */}
          <div
            className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg animate-in fade-in slide-in-from-bottom-4 duration-500 delay-900"
          >
            <input
              type="checkbox"
              {...register('active')}
              defaultChecked={member?.active ?? true}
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
                  <i className={`fas ${member ? 'fa-check-circle' : 'fa-plus-circle'} mr-2`}></i>
                  {member ? 'Update Member' : 'Add Member'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}


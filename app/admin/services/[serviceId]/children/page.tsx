'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useNotification } from '@/context/NotificationContext'
import ChildServiceForm from '@/components/admin/ChildServiceForm'
import Image from 'next/image'
import Link from 'next/link'

interface ChildService {
  id: string
  name: string
  description: string
  shortDescription: string | null
  icon: string | null
  imageUrl: string | null
  features: string[]
  technologies: string[]
  price: string | null
  duration: string | null
  active: boolean
  order: number
  parentServiceId: string
  createdAt: string
  updatedAt: string
}

interface Service {
  id: string
  title: string
  description: string
  shortDescription: string
  icon: string
  imageUrl: string | null
  active: boolean
  order: number
}

function ChildrenPageContent() {
  const [childServices, setChildServices] = useState<ChildService[]>([])
  const [parentService, setParentService] = useState<Service | null>(null)
  const [editingChildService, setEditingChildService] = useState<ChildService | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const params = useParams()
  const serviceId = params.serviceId as string
  const { success, error: showError, loading: showLoading, dismiss } = useNotification()

  useEffect(() => {
    if (serviceId) {
      fetchData()
    }
  }, [serviceId])

  const fetchData = async () => {
    const loadingId = showLoading('Loading service details...')
    try {
      setLoading(true)
      // Fetch parent service
      const serviceRes = await fetch(`/api/admin/services/${serviceId}`)
      if (serviceRes.ok) {
        const serviceData = await serviceRes.json()
        setParentService(serviceData)
      }
      
      // Fetch child services
      const childRes = await fetch(`/api/admin/child-services?parentId=${serviceId}`)
      if (childRes.ok) {
        const childData = await childRes.json()
        setChildServices(Array.isArray(childData) ? childData : [])
      }
    } catch (error) {
      console.error('Error fetching data:', error)
      showError('Failed to fetch data')
    } finally {
      setLoading(false)
      dismiss(loadingId)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this child service?')) return
    const loadingId = showLoading('Deleting child service...')
    
    try {
      const res = await fetch(`/api/admin/child-services/${id}`, {
        method: 'DELETE'
      })
      
      if (res.ok) {
        success('Child service deleted successfully')
        fetchData()
      } else {
        showError('Failed to delete child service')
      }
    } catch (error) {
      showError('Failed to delete child service')
    } finally {
      dismiss(loadingId)
    }
  }

  const handleFormSubmit = () => {
    setShowForm(false)
    setEditingChildService(null)
    fetchData()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <i className="fas fa-spinner fa-spin text-4xl text-[#0D1B3E] mb-4"></i>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-3 sm:p-4 md:p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Link
                href="/admin/services"
                className="text-[#0D1B3E] hover:text-[#1E6FD9] transition"
              >
                <i className="fas fa-arrow-left"></i>
              </Link>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
                Manage Child Services
              </h1>
            </div>
            {parentService && (
              <div className="flex items-center gap-2 mt-2">
                {parentService.icon && (
                  <i className={`fas ${parentService.icon} text-lg text-[#0D1B3E]`}></i>
                )}
                <span className="text-gray-600">
                  Parent: <span className="font-semibold text-[#0D1B3E]">{parentService.title}</span>
                </span>
              </div>
            )}
          </div>
          <button
            onClick={() => {
              setEditingChildService(null)
              setShowForm(true)
            }}
            className="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-2.5 text-sm sm:text-base bg-[#0D1B3E] hover:bg-[#1E6FD9] text-white rounded-lg shadow-sm transition-colors duration-300 font-semibold"
          >
            <i className="fas fa-plus mr-2"></i>
            Add Child Service
          </button>
        </div>
      </div>

      {/* Parent Service Info Card */}
      {parentService && (
        <div className="bg-gradient-to-r from-[#0D1B3E] to-[#1E6FD9] rounded-lg shadow-lg p-4 md:p-6 mb-6 text-white">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            {parentService.imageUrl && (
              <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-white/10 flex-shrink-0">
                <Image
                  src={parentService.imageUrl}
                  alt={parentService.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex-1">
              <h2 className="text-xl font-bold flex items-center gap-2">
                {parentService.title}
                <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                  parentService.active
                    ? 'bg-green-500/20 text-green-300'
                    : 'bg-red-500/20 text-red-300'
                }`}>
                  {parentService.active ? 'Active' : 'Inactive'}
                </span>
              </h2>
              <p className="text-white/80 mt-1 line-clamp-2">{parentService.shortDescription}</p>
            </div>
            <Link
              href={`/services/${parentService.id}`}
              target="_blank"
              className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition text-sm"
            >
              <i className="fas fa-external-link-alt mr-2"></i>
              View on Site
            </Link>
          </div>
        </div>
      )}

      {/* Form */}
      {showForm && (
        <ChildServiceForm
          childService={editingChildService}
          parentServiceId={serviceId}
          parentServiceName={parentService?.title}
          onSuccess={handleFormSubmit}
          onCancel={() => {
            setShowForm(false)
            setEditingChildService(null)
          }}
        />
      )}

      {/* Child Services List */}
      {childServices.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <i className="fas fa-layer-group text-4xl text-gray-400 mb-4"></i>
          <p className="text-gray-600 text-lg mb-4">No child services yet.</p>
          <p className="text-gray-500">Add your first child service to organize your offerings!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {childServices.map((childService) => (
            <div key={childService.id} className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
              {/* Image */}
              {childService.imageUrl && (
                <div className="relative h-40 w-full overflow-hidden bg-gray-100">
                  <Image
                    src={childService.imageUrl}
                    alt={childService.name}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              
              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-lg">{childService.name}</h3>
                    {childService.shortDescription && (
                      <p className="text-sm text-gray-500 line-clamp-2">{childService.shortDescription}</p>
                    )}
                  </div>
                  {childService.icon && (
                    <i className={`${childService.icon} text-2xl text-[#0D1B3E] ml-2`}></i>
                  )}
                </div>
                
                {/* Price and Duration */}
                {(childService.price || childService.duration) && (
                  <div className="flex gap-3 mb-3 text-sm">
                    {childService.price && (
                      <span className="text-green-600 font-medium">
                        <i className="fas fa-tag mr-1"></i>
                        {childService.price}
                      </span>
                    )}
                    {childService.duration && (
                      <span className="text-blue-600 font-medium">
                        <i className="fas fa-clock mr-1"></i>
                        {childService.duration}
                      </span>
                    )}
                  </div>
                )}
                
                {/* Technologies */}
                {childService.technologies && childService.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {childService.technologies.slice(0, 3).map((tech, index) => (
                      <span key={index} className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                        {tech}
                      </span>
                    ))}
                    {childService.technologies.length > 3 && (
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                        +{childService.technologies.length - 3}
                      </span>
                    )}
                  </div>
                )}
                
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                    childService.active
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {childService.active ? 'Active' : 'Inactive'}
                  </span>
                  <span className="text-xs text-gray-500">Order: {childService.order}</span>
                </div>
                
                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditingChildService(childService)
                      setShowForm(true)
                    }}
                    className="flex-1 px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition text-sm font-medium shadow-sm"
                  >
                    <i className="fas fa-edit mr-1"></i>
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(childService.id)}
                    className="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition text-sm font-medium shadow-sm"
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function ChildrenPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <i className="fas fa-spinner fa-spin text-4xl text-[#0D1B3E] mb-4"></i>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <ChildrenPageContent />
    </Suspense>
  )
}

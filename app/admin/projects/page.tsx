'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import ProjectForm from '@/components/admin/ProjectForm'
import { useNotification } from '@/context/NotificationContext'
import Image from 'next/image'

interface Project {
  id: string
  title: string
  description: string
  clientName: string | null
  category: string
  technology: string[]
  imageUrl: string
  liveUrl: string | null
  githubUrl: string | null
  featured: boolean
  active: boolean
  order: number
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [showForm, setShowForm] = useState(false)
  const router = useRouter()

  const { success, error: showError, loading: showLoading, dismiss } = useNotification()

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    const loadingId = showLoading('Fetching projects...')
    try {
      const res = await fetch('/api/admin/projects')
      if (!res.ok) throw new Error('Failed to load projects')
      const data = await res.json()
      setProjects(Array.isArray(data) ? data : [])
    } catch (error) {
      showError('Failed to fetch projects')
      setProjects([])
    } finally {
      dismiss(loadingId)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return
    const loadingId = showLoading('Deleting project...')
    
    try {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: 'DELETE'
      })
      
      const data = await res.json()
      
      if (res.ok) {
        success('Project deleted successfully')
        fetchProjects()
      } else {
        const errorMsg = data.details || data.error || 'Failed to delete project'
        console.error('Delete error:', data)
        showError(errorMsg)
      }
    } catch (error) {
      console.error('Delete error:', error)
      showError('Failed to delete project')
    } finally {
      dismiss(loadingId)
    }
  }

  const handleEdit = (project: Project) => {
    setEditingProject(project)
    setShowForm(true)
  }

  const handleFormSubmit = () => {
    setShowForm(false)
    setEditingProject(null)
    fetchProjects()
  }

  return (
    <div className="p-3 sm:p-4 md:p-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 sm:mb-6 md:mb-8 gap-3 sm:gap-4">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">Manage Projects</h1>
        <button
          onClick={() => {
            setEditingProject(null)
            setShowForm(true)
          }}
          className="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-2.5 text-sm sm:text-base bg-[#0D1B3E] hover:bg-[#1E6FD9] text-white rounded-lg shadow-sm transition-colors duration-300 font-semibold"
        >
          <i className="fas fa-plus mr-2"></i>
          Add New Project
        </button>
      </div>

      {showForm && (
        <ProjectForm
          project={editingProject}
          onSuccess={handleFormSubmit}
          onCancel={() => {
            setShowForm(false)
            setEditingProject(null)
          }}
        />
      )}

      {projects.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <i className="fas fa-folder-open text-4xl text-gray-400 mb-4"></i>
          <p className="text-gray-600 text-lg">No projects yet. Create your first project!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
              {/* Image */}
              {project.imageUrl && (
                <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                  {project.featured && (
                    <div className="absolute top-2 right-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                      <i className="fas fa-star mr-1"></i> Featured
                    </div>
                  )}
                </div>
              )}
              
              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{project.title}</h3>
                    {project.clientName && (
                      <p className="text-sm text-gray-500">{project.clientName}</p>
                    )}
                  </div>
                  <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full font-semibold">
                    {project.category}
                  </span>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>
                
                {/* Technologies */}
                {project.technology && project.technology.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technology.slice(0, 3).map((tech, index) => (
                      <span key={index} className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                        {tech}
                      </span>
                    ))}
                    {project.technology.length > 3 && (
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                        +{project.technology.length - 3}
                      </span>
                    )}
                  </div>
                )}
                
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                    project.active
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {project.active ? 'Active' : 'Inactive'}
                  </span>
                  <span className="text-xs text-gray-500">Order: {project.order}</span>
                </div>
                
                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(project)}
                    className="flex-1 px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition text-sm font-medium shadow-sm"
                  >
                    <i className="fas fa-edit mr-1"></i>
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(project.id)}
                    className="flex-1 px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition text-sm font-medium shadow-sm"
                  >
                    <i className="fas fa-trash mr-1"></i>
                    Delete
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


'use client'

import { useState, useEffect } from 'react'
import { useNotification } from '@/context/NotificationContext'
import TeamForm from '@/components/admin/TeamForm'

interface TeamMember {
  id: string
  name: string
  role: string
  bio?: string | null
  shortBio?: string | null
  experience?: string | null
  phone?: string | null
  whatsapp?: string | null
  linkedin?: string | null
  portfolio?: string | null
  github?: string | null
  twitter?: string | null
  facebook?: string | null
  email?: string | null
  imageUrl: string
  coverImage?: string | null
  skills?: string[]
  active: boolean
  order: number
}

export default function TeamPage() {
  const [members, setMembers] = useState<TeamMember[]>([])
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null)
  const [showForm, setShowForm] = useState(false)
  const { success, error: showError } = useNotification()

  useEffect(() => {
    fetchMembers()
  }, [])

  const fetchMembers = async () => {
    try {
      const res = await fetch('/api/admin/team')
      const data = await res.json()
      setMembers(Array.isArray(data) ? data : [])
    } catch (error) {
      showError('Failed to fetch team members')
      setMembers([])
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this team member?')) return
    
    try {
      const res = await fetch(`/api/admin/team/${id}`, {
        method: 'DELETE'
      })
      
      if (res.ok) {
        success('Team member deleted successfully')
        fetchMembers()
      } else {
        showError('Failed to delete team member')
      }
    } catch (error) {
      showError('Failed to delete team member')
    }
  }

  const handleEdit = (member: TeamMember) => {
    setEditingMember(member)
    setShowForm(true)
  }

  const handleFormSubmit = () => {
    setShowForm(false)
    setEditingMember(null)
    fetchMembers()
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 sm:mb-6 md:mb-8 gap-3 sm:gap-4">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Manage Team</h1>
        <button
          onClick={() => setShowForm(true)}
          className="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-2.5 text-sm sm:text-base bg-[#0D1B3E] text-white rounded-lg hover:bg-[#1E6FD9] font-semibold transition-colors duration-300 flex items-center justify-center sm:justify-start"
        >
          <i className="fas fa-plus mr-2"></i>
          Add New Member
        </button>
      </div>

      {showForm && (
        <TeamForm
          member={editingMember}
          onSuccess={handleFormSubmit}
          onCancel={() => {
            setShowForm(false)
            setEditingMember(null)
          }}
        />
      )}

      {members.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-8 sm:p-12 text-center">
          <i className="fas fa-users text-4xl text-gray-400 mb-4"></i>
          <p className="text-gray-600 text-lg">No team members yet. Add your first member!</p>
        </div>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden sm:block bg-white rounded-lg shadow-lg overflow-x-auto horizontal-scroll">
            <table className="w-full min-w-max divide-y divide-gray-200">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Image
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {members.map((member) => (
                  <tr key={member.id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <img
                        src={member.imageUrl}
                        alt={member.name}
                        className="h-10 sm:h-12 w-10 sm:w-12 object-cover rounded-full"
                      />
                    </td>
                    <td className="px-4 sm:px-6 py-4 min-w-[160px]">
                      <div>
                        <div className="font-medium text-sm sm:text-base text-gray-900">{member.name}</div>
                        <div className="text-xs text-gray-500 font-cairo">
                          {member.shortBio || member.role}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap min-w-[120px]">
                      <span className="text-xs sm:text-sm text-gray-700">{member.role}</span>
                    </td>
                    <td className="px-4 sm:px-6 py-4 min-w-[140px]">
                      <div className="text-xs sm:text-sm text-gray-900">{member.phone}</div>
                      {member.facebook && (
                        <div className="text-xs text-gray-500 truncate">{member.facebook}</div>
                      )}
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        member.active 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {member.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col sm:flex-row gap-2">
                        <button
                          onClick={() => handleEdit(member)}
                          className="text-sm px-3 py-1.5 text-indigo-600 hover:bg-indigo-50 rounded transition-colors duration-200 font-medium"
                          title="Edit"
                        >
                          <i className="fas fa-edit sm:hidden"></i>
                          <span className="hidden sm:inline">Edit</span>
                        </button>
                        <button
                          onClick={() => handleDelete(member.id)}
                          className="text-sm px-3 py-1.5 text-red-600 hover:bg-red-50 rounded transition-colors duration-200 font-medium"
                          title="Delete"
                        >
                          <i className="fas fa-trash sm:hidden"></i>
                          <span className="hidden sm:inline">Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="sm:hidden space-y-3">
            {members.map((member) => (
              <div key={member.id} className="bg-white rounded-lg shadow-md p-4 space-y-3">
                {/* Header with Image and Name */}
                <div className="flex gap-3">
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className="h-12 w-12 object-cover rounded-full flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900">{member.name}</h3>
                    <p className="text-xs text-gray-500 font-cairo">{member.shortBio || member.role}</p>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-xs text-gray-500">Role</p>
                    <p className="font-medium text-gray-900">{member.role}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Phone</p>
                    <a href={`tel:${member.phone}`} className="font-medium text-indigo-600 hover:underline">
                      {member.phone}
                    </a>
                  </div>
                  {member.facebook && (
                    <div className="col-span-2">
                      <p className="text-xs text-gray-500">Facebook</p>
                      <a href={member.facebook?.startsWith('http') ? member.facebook : `https://facebook.com/${member.facebook}`} target="_blank" rel="noopener noreferrer" className="font-medium text-indigo-600 hover:underline truncate block">
                        {member.facebook}
                      </a>
                    </div>
                  )}
                  <div className={member.facebook ? '' : 'col-span-2'}>
                    <p className="text-xs text-gray-500 mb-1">Status</p>
                    <span className={`inline-flex text-xs leading-5 font-semibold rounded-full px-2 py-1 ${
                      member.active 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {member.active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2 border-t border-gray-100">
                  <button
                    onClick={() => handleEdit(member)}
                    className="flex-1 py-2 px-3 bg-indigo-50 text-indigo-600 rounded font-medium text-sm hover:bg-indigo-100 transition-colors duration-200 flex items-center justify-center gap-2"
                  >
                    <i className="fas fa-edit"></i>
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(member.id)}
                    className="flex-1 py-2 px-3 bg-red-50 text-red-600 rounded font-medium text-sm hover:bg-red-100 transition-colors duration-200 flex items-center justify-center gap-2"
                  >
                    <i className="fas fa-trash"></i>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {members.length > 0 && (
        <div className="mt-4 text-sm text-gray-500 text-center sm:text-left">
          Showing {members.length} team member{members.length !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  )
}







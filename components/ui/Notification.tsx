'use client'

import React from 'react'
import { useNotification } from '@/context/NotificationContext'
import { CheckCircle2, AlertCircle, Loader2, X } from 'lucide-react'

export const Notifications = () => {
  const { notifications, dismiss } = useNotification()

  if (notifications.length === 0) return null

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`pointer-events-auto flex items-start p-4 rounded-lg shadow-lg border transition-all duration-300 transform translate-y-0 opacity-100 ${
            notification.type === 'success'
              ? 'bg-green-50 border-green-200 text-green-800'
              : notification.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-800'
              : 'bg-white border-gray-200 text-gray-800'
          }`}
        >
          <div className="flex-shrink-0 mr-3">
            {notification.type === 'success' && (
              <CheckCircle2 className="h-5 w-5 text-green-500" />
            )}
            {notification.type === 'error' && (
              <AlertCircle className="h-5 w-5 text-red-500" />
            )}
            {notification.type === 'loading' && (
              <Loader2 className="h-5 w-5 text-blue-500 animate-spin" />
            )}
          </div>
          <div className="flex-1 text-sm font-medium pt-0.5">
            {notification.message}
          </div>
          <button
            onClick={() => dismiss(notification.id)}
            className="flex-shrink-0 ml-3 text-gray-400 hover:text-gray-600 focus:outline-none transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  )
}

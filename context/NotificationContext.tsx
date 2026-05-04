'use client'

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react'

export type NotificationType = 'success' | 'error' | 'loading'

export interface Notification {
  id: string
  message: string
  type: NotificationType
}

interface NotificationContextType {
  notifications: Notification[]
  success: (message: string) => void
  error: (message: string) => void
  loading: (message: string) => string // Returns ID to dismiss it later if needed
  dismiss: (id: string) => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [notifications, setNotifications] = useState<Notification[]>([])

  const dismiss = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }, [])

  const addNotification = useCallback((message: string, type: NotificationType) => {
    const id = Math.random().toString(36).substring(2, 9)
    setNotifications((prev) => [...prev, { id, message, type }])

    if (type === 'loading') {
      setTimeout(() => {
        dismiss(id)
      }, 10000)
    } else {
      setTimeout(() => {
        dismiss(id)
      }, 4000)
    }
    return id
  }, [dismiss])

  const success = useCallback((message: string) => {
    addNotification(message, 'success')
  }, [addNotification])

  const error = useCallback((message: string) => {
    addNotification(message, 'error')
  }, [addNotification])

  const loading = useCallback((message: string) => {
    return addNotification(message, 'loading')
  }, [addNotification])

  return (
    <NotificationContext.Provider value={{ notifications, success, error, loading, dismiss }}>
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotification = () => {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider')
  }
  return context
}

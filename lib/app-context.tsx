"use client"

import React, { createContext, useContext, useState, useCallback } from "react"

export type Screen =
  | "onboarding"
  | "dashboard"
  | "soil"
  | "crops"
  | "pests"
  | "analytics"
  | "map"
  | "notifications"
  | "profile"

interface AppState {
  currentScreen: Screen
  onboardingComplete: boolean
  notifications: Notification[]
  unreadCount: number
}

interface Notification {
  id: string
  title: string
  message: string
  type: "fertilizer" | "irrigation" | "harvest" | "pest" | "general"
  read: boolean
  time: string
}

interface AppContextType extends AppState {
  navigate: (screen: Screen) => void
  completeOnboarding: () => void
  markNotificationRead: (id: string) => void
  markAllRead: () => void
}

const defaultNotifications: Notification[] = [
  {
    id: "1",
    title: "Fertilizer Reminder",
    message: "Apply nitrogen fertilizer to Plot A - Maize crop is entering vegetative stage",
    type: "fertilizer",
    read: false,
    time: "2 hours ago",
  },
  {
    id: "2",
    title: "Irrigation Alert",
    message: "Soil moisture in Plot B is below 30%. Schedule irrigation soon.",
    type: "irrigation",
    read: false,
    time: "4 hours ago",
  },
  {
    id: "3",
    title: "Harvest Ready",
    message: "Tomatoes in Plot C have reached maturity. Plan harvest within 5 days.",
    type: "harvest",
    read: false,
    time: "1 day ago",
  },
  {
    id: "4",
    title: "Pest Warning",
    message: "Fall armyworm activity detected near your area. Inspect maize fields.",
    type: "pest",
    read: true,
    time: "2 days ago",
  },
  {
    id: "5",
    title: "Weather Update",
    message: "Heavy rainfall expected this weekend. Secure your greenhouse crops.",
    type: "general",
    read: true,
    time: "3 days ago",
  },
]

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>({
    currentScreen: "onboarding",
    onboardingComplete: false,
    notifications: defaultNotifications,
    unreadCount: defaultNotifications.filter((n) => !n.read).length,
  })

  const navigate = useCallback((screen: Screen) => {
    setState((prev) => ({ ...prev, currentScreen: screen }))
  }, [])

  const completeOnboarding = useCallback(() => {
    setState((prev) => ({
      ...prev,
      onboardingComplete: true,
      currentScreen: "dashboard",
    }))
  }, [])

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => {
      const notifications = prev.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      )
      return {
        ...prev,
        notifications,
        unreadCount: notifications.filter((n) => !n.read).length,
      }
    })
  }, [])

  const markAllRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    }))
  }, [])

  return (
    <AppContext.Provider
      value={{
        ...state,
        navigate,
        completeOnboarding,
        markNotificationRead,
        markAllRead,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}

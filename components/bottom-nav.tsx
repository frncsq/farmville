"use client"

import { useApp, type Screen } from "@/lib/app-context"
import {
  LayoutDashboard,
  Sprout,
  Layers,
  Bug,
  BarChart3,
  Map,
  Bell,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface NavItem {
  icon: React.ElementType
  label: string
  screen: Screen
}

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: "Home", screen: "dashboard" },
  { icon: Sprout, label: "Soil", screen: "soil" },
  { icon: Layers, label: "Crops", screen: "crops" },
  { icon: Bug, label: "Pests", screen: "pests" },
  { icon: BarChart3, label: "Analytics", screen: "analytics" },
  { icon: Map, label: "Map", screen: "map" },
]

export function BottomNav() {
  const { currentScreen, navigate, unreadCount } = useApp()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-md safe-area-inset-bottom">
      <div className="mx-auto flex max-w-lg items-center justify-around px-2 py-1">
        {navItems.map((item) => {
          const isActive = currentScreen === item.screen
          return (
            <button
              key={item.screen}
              onClick={() => navigate(item.screen)}
              className={cn(
                "relative flex min-w-0 flex-1 flex-col items-center gap-0.5 py-2 text-xs transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -top-1 h-0.5 w-8 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <item.icon className="size-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
        <button
          onClick={() => navigate("notifications")}
          className={cn(
            "relative flex min-w-0 flex-1 flex-col items-center gap-0.5 py-2 text-xs transition-colors",
            currentScreen === "notifications"
              ? "text-primary"
              : "text-muted-foreground hover:text-foreground"
          )}
          aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ""}`}
        >
          {currentScreen === "notifications" && (
            <motion.div
              layoutId="nav-indicator"
              className="absolute -top-1 h-0.5 w-8 rounded-full bg-primary"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <div className="relative">
            <Bell className={cn("size-5", unreadCount > 0 && "animate-[wiggle_1s_ease-in-out_infinite]")} />
            {unreadCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-card">
                {unreadCount}
              </span>
            )}
          </div>
          <span className="font-medium">Alerts</span>
        </button>
      </div>
    </nav>
  )
}

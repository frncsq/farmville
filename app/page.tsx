"use client"

import { AppProvider, useApp } from "@/lib/app-context"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { OnboardingScreen } from "@/components/screens/onboarding"
import { DashboardScreen } from "@/components/screens/dashboard"
import { SoilHealthScreen } from "@/components/screens/soil-health"
import { CropGrowthScreen } from "@/components/screens/crop-growth"
import { PestAlertsScreen } from "@/components/screens/pest-alerts"
import { AnalyticsScreen } from "@/components/screens/analytics"
import { FarmMapScreen } from "@/components/screens/farm-map"
import { NotificationsScreen } from "@/components/screens/notifications"
import { AnimatePresence, motion } from "framer-motion"

function AppScreens() {
  const { currentScreen, onboardingComplete } = useApp()

  if (!onboardingComplete) {
    return <OnboardingScreen />
  }

  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b border-border px-4 md:hidden">
          <SidebarTrigger />
          <span className="font-display text-sm font-bold text-foreground">Bugaso</span>
        </header>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex-1"
          >
            {currentScreen === "dashboard" && <DashboardScreen />}
            {currentScreen === "soil" && <SoilHealthScreen />}
            {currentScreen === "crops" && <CropGrowthScreen />}
            {currentScreen === "pests" && <PestAlertsScreen />}
            {currentScreen === "analytics" && <AnalyticsScreen />}
            {currentScreen === "map" && <FarmMapScreen />}
            {currentScreen === "notifications" && <NotificationsScreen />}
          </motion.div>
        </AnimatePresence>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default function Home() {
  return (
    <AppProvider>
      <main>
        <AppScreens />
      </main>
    </AppProvider>
  )
}

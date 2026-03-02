"use client"

import { AppProvider, useApp } from "@/lib/app-context"
import { BottomNav } from "@/components/bottom-nav"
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
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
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
      <BottomNav />
    </>
  )
}

export default function Home() {
  return (
    <AppProvider>
      <main className="mx-auto max-w-lg">
        <AppScreens />
      </main>
    </AppProvider>
  )
}

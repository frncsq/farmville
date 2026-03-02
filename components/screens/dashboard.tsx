"use client"

import { motion } from "framer-motion"
import { useApp } from "@/lib/app-context"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AnimatedCounter } from "@/components/animated-counter"
import {
  Plus,
  ClipboardList,
  BarChart3,
  CloudSun,
  Droplets,
  Thermometer,
  Wind,
  Bug,
  Sprout,
  Wheat,
  TrendingUp,
  AlertTriangle,
} from "lucide-react"
import { cn } from "@/lib/utils"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export function DashboardScreen() {
  const { navigate } = useApp()

  return (
    <div className="min-h-svh bg-background pb-24">
      {/* Header */}
      <div className="bg-primary px-6 pb-10 pt-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-primary-foreground/70">Good morning</p>
            <h1 className="font-display text-2xl font-bold text-primary-foreground">
              Sunshine Farm
            </h1>
          </div>
          <div className="flex size-11 items-center justify-center rounded-full bg-primary-foreground/20">
            <Sprout className="size-6 text-primary-foreground" />
          </div>
        </div>
      </div>

      {/* Farm Summary Card overlapping header */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="px-4 -mt-6"
      >
        <motion.div variants={item}>
          <Card className="border-0 shadow-lg">
            <CardContent className="pt-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-xs text-muted-foreground">Total Area</p>
                  <p className="font-display text-xl font-bold text-foreground">
                    <AnimatedCounter target={5} suffix=" ac" />
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Active Crops</p>
                  <p className="font-display text-xl font-bold text-primary">
                    <AnimatedCounter target={4} />
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Health Score</p>
                  <p className="font-display text-xl font-bold text-success">
                    <AnimatedCounter target={82} suffix="%" />
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Pest Alert Banner */}
        <motion.div variants={item} className="mt-4">
          <motion.div
            animate={{ boxShadow: ["0 0 0 0 rgba(220, 38, 38, 0)", "0 0 0 8px rgba(220, 38, 38, 0)", "0 0 0 0 rgba(220, 38, 38, 0)"] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Card
              className="cursor-pointer border-destructive/30 bg-destructive/5"
              onClick={() => navigate("pests")}
            >
              <CardContent className="flex items-center gap-3 pt-6">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-destructive/10">
                  <AlertTriangle className="size-5 text-destructive" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-destructive">
                    Pest Alert: Fall Armyworm
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Detected near Plot A - Maize. Tap to view details.
                  </p>
                </div>
                <Badge variant="destructive" className="shrink-0">
                  Urgent
                </Badge>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Soil Health Gauge */}
        <motion.div variants={item} className="mt-4">
          <Card className="cursor-pointer" onClick={() => navigate("soil")}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm text-foreground">
                <Droplets className="size-4 text-primary" />
                Soil Health Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center">
                <SoilGauge value={72} />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                <NutrientPill label="N" value={68} color="bg-chart-1" />
                <NutrientPill label="P" value={54} color="bg-chart-4" />
                <NutrientPill label="K" value={81} color="bg-chart-2" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Active Crops */}
        <motion.div variants={item} className="mt-4">
          <Card className="cursor-pointer" onClick={() => navigate("crops")}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm text-foreground">
                <Wheat className="size-4 text-primary" />
                Active Crops
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <CropRow name="Maize" stage="Vegetative" progress={45} color="bg-chart-1" />
                <CropRow name="Tomatoes" stage="Flowering" progress={65} color="bg-destructive" />
                <CropRow name="Beans" stage="Seedling" progress={20} color="bg-chart-2" />
                <CropRow name="Coffee" stage="Maturity" progress={90} color="bg-secondary" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Weather Card */}
        <motion.div variants={item} className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm text-foreground">
                <CloudSun className="size-4 text-warning" />
                Weather Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-warning/10">
                    <CloudSun className="size-8 text-warning" />
                  </div>
                  <div>
                    <p className="font-display text-3xl font-bold text-foreground">
                      28°C
                    </p>
                    <p className="text-sm text-muted-foreground">Partly Cloudy</p>
                  </div>
                </div>
                <div className="space-y-2 text-right text-xs text-muted-foreground">
                  <div className="flex items-center justify-end gap-1">
                    <Droplets className="size-3" />
                    <span>65% Humidity</span>
                  </div>
                  <div className="flex items-center justify-end gap-1">
                    <Wind className="size-3" />
                    <span>12 km/h</span>
                  </div>
                  <div className="flex items-center justify-end gap-1">
                    <Thermometer className="size-3" />
                    <span>Low: 18°C</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={item} className="mt-4">
          <h2 className="mb-3 text-sm font-semibold text-foreground">
            Quick Actions
          </h2>
          <div className="grid grid-cols-3 gap-3">
            <motion.div whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                className="flex h-auto w-full flex-col gap-2 py-4 text-foreground"
                onClick={() => navigate("crops")}
              >
                <Plus className="size-5 text-primary" />
                <span className="text-xs">Add Crop</span>
              </Button>
            </motion.div>
            <motion.div whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                className="flex h-auto w-full flex-col gap-2 py-4 text-foreground"
              >
                <ClipboardList className="size-5 text-primary" />
                <span className="text-xs">Log Obs.</span>
              </Button>
            </motion.div>
            <motion.div whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                className="flex h-auto w-full flex-col gap-2 py-4 text-foreground"
                onClick={() => navigate("analytics")}
              >
                <BarChart3 className="size-5 text-primary" />
                <span className="text-xs">Analytics</span>
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* Productivity */}
        <motion.div variants={item} className="mt-4 mb-4">
          <Card className="cursor-pointer" onClick={() => navigate("analytics")}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm text-foreground">
                <TrendingUp className="size-4 text-primary" />
                Productivity Snapshot
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-primary/5 p-4 text-center">
                  <p className="text-xs text-muted-foreground">Est. Yield</p>
                  <p className="font-display text-lg font-bold text-primary">
                    <AnimatedCounter target={2.4} decimals={1} suffix=" t" />
                  </p>
                </div>
                <div className="rounded-xl bg-success/5 p-4 text-center">
                  <p className="text-xs text-muted-foreground">Est. Profit</p>
                  <p className="font-display text-lg font-bold text-success">
                    <AnimatedCounter target={340} prefix="$" />
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  )
}

function SoilGauge({ value }: { value: number }) {
  const angle = (value / 100) * 180
  return (
    <div className="relative flex h-24 w-48 items-end justify-center overflow-hidden">
      <svg viewBox="0 0 200 100" className="h-full w-full">
        <path
          d="M 10 100 A 90 90 0 0 1 190 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="16"
          className="text-muted"
          strokeLinecap="round"
        />
        <motion.path
          d="M 10 100 A 90 90 0 0 1 190 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="16"
          className="text-primary"
          strokeLinecap="round"
          strokeDasharray="283"
          initial={{ strokeDashoffset: 283 }}
          animate={{ strokeDashoffset: 283 - (283 * value) / 100 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute bottom-0 text-center">
        <motion.p
          className="font-display text-2xl font-bold text-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {value}%
        </motion.p>
        <p className="text-[10px] text-muted-foreground">Soil Health</p>
      </div>
    </div>
  )
}

function NutrientPill({
  label,
  value,
  color,
}: {
  label: string
  value: number
  color: string
}) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-muted p-2">
      <div className={cn("size-2 rounded-full", color)} />
      <span className="text-xs font-medium text-foreground">{label}</span>
      <span className="ml-auto text-xs font-bold text-foreground">{value}%</span>
    </div>
  )
}

function CropRow({
  name,
  stage,
  progress,
  color,
}: {
  name: string
  stage: string
  progress: number
  color: string
}) {
  return (
    <div className="flex items-center gap-3">
      <div className={cn("size-2 rounded-full", color)} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-foreground">{name}</p>
          <span className="text-xs text-muted-foreground">{stage}</span>
        </div>
        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <motion.div
            className={cn("h-full rounded-full", color)}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, delay: 0.3 }}
          />
        </div>
      </div>
    </div>
  )
}

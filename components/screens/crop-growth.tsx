"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Sprout,
  Camera,
  ChevronRight,
  CalendarDays,
  TrendingUp,
  Plus,
} from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { cn } from "@/lib/utils"

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

const crops = [
  {
    id: "maize",
    name: "Maize",
    plot: "Plot A",
    stage: "Vegetative",
    stageIndex: 2,
    progress: 45,
    daysPlanted: 32,
    expectedHarvest: "45 days",
    health: "Good",
    color: "bg-chart-1",
  },
  {
    id: "tomato",
    name: "Tomatoes",
    plot: "Plot B",
    stage: "Flowering",
    stageIndex: 3,
    progress: 65,
    daysPlanted: 48,
    expectedHarvest: "25 days",
    health: "Fair",
    color: "bg-destructive",
  },
  {
    id: "beans",
    name: "Beans",
    plot: "Plot C",
    stage: "Seedling",
    stageIndex: 1,
    progress: 20,
    daysPlanted: 12,
    expectedHarvest: "68 days",
    health: "Excellent",
    color: "bg-chart-2",
  },
  {
    id: "coffee",
    name: "Coffee",
    plot: "Plot D",
    stage: "Maturity",
    stageIndex: 4,
    progress: 90,
    daysPlanted: 180,
    expectedHarvest: "10 days",
    health: "Good",
    color: "bg-secondary",
  },
]

const stages = ["Germination", "Seedling", "Vegetative", "Flowering", "Maturity", "Harvest"]

const growthComparisonData = [
  { week: "W1", expected: 5, actual: 4 },
  { week: "W2", expected: 12, actual: 11 },
  { week: "W3", expected: 22, actual: 20 },
  { week: "W4", expected: 35, actual: 32 },
  { week: "W5", expected: 50, actual: 45 },
  { week: "W6", expected: 62, actual: 58 },
  { week: "W7", expected: 72, actual: 68 },
  { week: "W8", expected: 80, actual: 75 },
]

export function CropGrowthScreen() {
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null)

  return (
    <div className="min-h-svh bg-background pb-24">
      <div className="bg-primary px-6 pb-6 pt-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-xl font-bold text-primary-foreground">
              Crop Growth
            </h1>
            <p className="mt-1 text-sm text-primary-foreground/70">
              Track and manage your crops
            </p>
          </div>
          <Button
            size="sm"
            variant="secondary"
            className="gap-1 bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30"
          >
            <Plus className="size-4" />
            Add
          </Button>
        </div>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="px-4 -mt-3 space-y-4"
      >
        {/* Crop Cards */}
        {crops.map((crop) => (
          <motion.div key={crop.id} variants={item}>
            <Card
              className="cursor-pointer transition-shadow hover:shadow-md"
              onClick={() =>
                setSelectedCrop(selectedCrop === crop.id ? null : crop.id)
              }
            >
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "flex size-10 items-center justify-center rounded-xl",
                        crop.color + "/10"
                      )}
                    >
                      <Sprout className={cn("size-5", `text-foreground`)} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{crop.name}</p>
                      <p className="text-xs text-muted-foreground">{crop.plot}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        crop.health === "Excellent"
                          ? "default"
                          : crop.health === "Good"
                            ? "secondary"
                            : "outline"
                      }
                      className={
                        crop.health === "Excellent"
                          ? "bg-success text-success-foreground"
                          : crop.health === "Fair"
                            ? "bg-warning text-warning-foreground"
                            : ""
                      }
                    >
                      {crop.health}
                    </Badge>
                    <ChevronRight
                      className={cn(
                        "size-4 text-muted-foreground transition-transform",
                        selectedCrop === crop.id && "rotate-90"
                      )}
                    />
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">{crop.stage}</span>
                    <span className="text-muted-foreground">{crop.progress}%</span>
                  </div>
                  <Progress value={crop.progress} className="h-2" />
                </div>

                {/* Lifecycle Timeline */}
                <div className="mt-4 flex items-center gap-1">
                  {stages.map((s, i) => (
                    <div
                      key={s}
                      className="flex flex-1 flex-col items-center gap-1"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className={cn(
                          "size-2.5 rounded-full",
                          i <= crop.stageIndex ? crop.color : "bg-muted"
                        )}
                      />
                      <span className="text-[8px] text-muted-foreground">
                        {s.slice(0, 4)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Expanded Detail */}
                <AnimatePresence>
                  {selectedCrop === crop.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 space-y-4 border-t border-border pt-4">
                        <div className="grid grid-cols-3 gap-3 text-center">
                          <div className="rounded-lg bg-muted p-3">
                            <CalendarDays className="mx-auto mb-1 size-4 text-muted-foreground" />
                            <p className="text-xs text-muted-foreground">Planted</p>
                            <p className="text-sm font-bold text-foreground">
                              {crop.daysPlanted}d ago
                            </p>
                          </div>
                          <div className="rounded-lg bg-muted p-3">
                            <TrendingUp className="mx-auto mb-1 size-4 text-primary" />
                            <p className="text-xs text-muted-foreground">Harvest in</p>
                            <p className="text-sm font-bold text-foreground">
                              {crop.expectedHarvest}
                            </p>
                          </div>
                          <div className="rounded-lg bg-muted p-3">
                            <Camera className="mx-auto mb-1 size-4 text-muted-foreground" />
                            <p className="text-xs text-muted-foreground">Photos</p>
                            <p className="text-sm font-bold text-foreground">3</p>
                          </div>
                        </div>

                        <div>
                          <h4 className="mb-2 text-xs font-semibold text-foreground">
                            Growth: Expected vs Actual
                          </h4>
                          <ResponsiveContainer width="100%" height={160}>
                            <LineChart data={growthComparisonData}>
                              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                              <XAxis dataKey="week" tick={{ fontSize: 10, fill: "var(--color-muted-foreground)" }} />
                              <YAxis tick={{ fontSize: 10, fill: "var(--color-muted-foreground)" }} />
                              <Tooltip
                                contentStyle={{
                                  backgroundColor: "var(--color-card)",
                                  border: "1px solid var(--color-border)",
                                  borderRadius: "8px",
                                  fontSize: "12px",
                                  color: "var(--color-foreground)",
                                }}
                              />
                              <Legend iconSize={8} wrapperStyle={{ fontSize: "11px" }} />
                              <Line
                                type="monotone"
                                dataKey="expected"
                                stroke="var(--color-muted-foreground)"
                                strokeDasharray="5 5"
                                strokeWidth={2}
                                dot={false}
                                name="Expected"
                              />
                              <Line
                                type="monotone"
                                dataKey="actual"
                                stroke="var(--color-primary)"
                                strokeWidth={2}
                                dot={{ r: 3 }}
                                name="Actual"
                              />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>

                        {/* Image Upload UI */}
                        <div className="rounded-xl border-2 border-dashed border-border bg-muted/50 p-6 text-center">
                          <Camera className="mx-auto mb-2 size-8 text-muted-foreground" />
                          <p className="text-sm font-medium text-foreground">
                            Upload Growth Photo
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Tap to take or upload a photo
                          </p>
                        </div>

                        <Button variant="outline" className="w-full text-foreground">
                          Log Observation
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

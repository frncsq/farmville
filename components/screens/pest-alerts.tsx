"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  Bug,
  AlertTriangle,
  Shield,
  MapPin,
  Calendar,
  ChevronRight,
  Camera,
  Info,
  TrendingUp,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

interface PestAlert {
  id: string
  name: string
  severity: "critical" | "warning" | "low"
  affectedCrop: string
  plot: string
  detectedDate: string
  description: string
  remedy: string[]
  riskLevel: number
}

const pestAlerts: PestAlert[] = [
  {
    id: "1",
    name: "Fall Armyworm",
    severity: "critical",
    affectedCrop: "Maize",
    plot: "Plot A",
    detectedDate: "2 days ago",
    description:
      "Fall armyworm larvae spotted feeding on maize leaves. Damage observed on approximately 15% of the crop.",
    remedy: [
      "Apply Bt-based biological pesticide (Bacillus thuringiensis)",
      "Hand-pick visible larvae during early morning hours",
      "Introduce natural predators like parasitic wasps",
      "Apply neem oil spray as organic deterrent",
    ],
    riskLevel: 85,
  },
  {
    id: "2",
    name: "Tuta absoluta",
    severity: "warning",
    affectedCrop: "Tomatoes",
    plot: "Plot B",
    detectedDate: "5 days ago",
    description:
      "Tomato leaf miner activity detected. Small mines visible on leaves. Early stage infestation.",
    remedy: [
      "Install pheromone traps around the plot",
      "Remove and destroy affected leaves",
      "Apply spinosad-based insecticide",
      "Increase monitoring frequency",
    ],
    riskLevel: 55,
  },
  {
    id: "3",
    name: "Aphids",
    severity: "low",
    affectedCrop: "Beans",
    plot: "Plot C",
    detectedDate: "1 week ago",
    description:
      "Small aphid colonies found on bean plant undersides. Population is still manageable.",
    remedy: [
      "Spray soapy water solution on affected plants",
      "Introduce ladybugs as natural predators",
      "Apply neem oil spray weekly",
    ],
    riskLevel: 25,
  },
]

const recentSightings = [
  { pest: "Stem Borer", location: "3 km NE", crop: "Maize", time: "12 hrs ago" },
  { pest: "Whitefly", location: "5 km SW", crop: "Tomatoes", time: "1 day ago" },
  { pest: "Cutworm", location: "2 km E", crop: "Beans", time: "2 days ago" },
  { pest: "Thrips", location: "7 km W", crop: "Coffee", time: "3 days ago" },
]

function SeverityBadge({ severity }: { severity: PestAlert["severity"] }) {
  return (
    <Badge
      className={cn(
        "text-xs font-semibold",
        severity === "critical" &&
          "bg-destructive text-card",
        severity === "warning" &&
          "bg-warning text-warning-foreground",
        severity === "low" &&
          "bg-muted text-muted-foreground"
      )}
    >
      {severity === "critical" ? "Critical" : severity === "warning" ? "Warning" : "Low"}
    </Badge>
  )
}

function RiskGauge({ value }: { value: number }) {
  const color =
    value >= 70
      ? "text-destructive"
      : value >= 40
        ? "text-warning"
        : "text-success"

  return (
    <div className="relative flex h-16 w-32 items-end justify-center overflow-hidden">
      <svg viewBox="0 0 200 100" className="h-full w-full">
        <path
          d="M 10 100 A 90 90 0 0 1 190 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="14"
          className="text-muted"
          strokeLinecap="round"
        />
        <motion.path
          d="M 10 100 A 90 90 0 0 1 190 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="14"
          className={color}
          strokeLinecap="round"
          strokeDasharray="283"
          initial={{ strokeDashoffset: 283 }}
          animate={{ strokeDashoffset: 283 - (283 * value) / 100 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute bottom-0 text-center">
        <p className={cn("text-lg font-bold", color)}>{value}%</p>
        <p className="text-[9px] text-muted-foreground">Risk</p>
      </div>
    </div>
  )
}

export function PestAlertsScreen() {
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null)
  const [tab, setTab] = useState("active")

  return (
    <div className="min-h-svh bg-background pb-24">
      <div className="bg-primary px-6 pb-6 pt-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-xl font-bold text-primary-foreground">
              Pest Alerts
            </h1>
            <p className="mt-1 text-sm text-primary-foreground/70">
              Monitor and manage pest threats
            </p>
          </div>
          <Button
            size="sm"
            variant="secondary"
            className="gap-1 bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30"
          >
            <Camera className="size-4" />
            Report
          </Button>
        </div>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="px-4 -mt-3"
      >
        {/* Risk Summary */}
        <motion.div variants={item}>
          <Card className="border-0 shadow-lg">
            <CardContent className="pt-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="mx-auto mb-1 flex size-10 items-center justify-center rounded-full bg-destructive/10">
                    <AlertTriangle className="size-5 text-destructive" />
                  </div>
                  <p className="text-lg font-bold text-foreground">1</p>
                  <p className="text-[10px] text-muted-foreground">Critical</p>
                </div>
                <div>
                  <div className="mx-auto mb-1 flex size-10 items-center justify-center rounded-full bg-warning/10">
                    <Bug className="size-5 text-warning" />
                  </div>
                  <p className="text-lg font-bold text-foreground">1</p>
                  <p className="text-[10px] text-muted-foreground">Warning</p>
                </div>
                <div>
                  <div className="mx-auto mb-1 flex size-10 items-center justify-center rounded-full bg-success/10">
                    <Shield className="size-5 text-success" />
                  </div>
                  <p className="text-lg font-bold text-foreground">1</p>
                  <p className="text-[10px] text-muted-foreground">Low</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tabs */}
        <motion.div variants={item} className="mt-4">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="w-full">
              <TabsTrigger value="active" className="flex-1">Active Alerts</TabsTrigger>
              <TabsTrigger value="nearby" className="flex-1">Nearby Sightings</TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="mt-4 space-y-4">
              {pestAlerts.map((alert) => (
                <motion.div key={alert.id} variants={item}>
                  <Card
                    className={cn(
                      "cursor-pointer transition-shadow hover:shadow-md",
                      alert.severity === "critical" && "border-destructive/30"
                    )}
                    onClick={() =>
                      setSelectedAlert(
                        selectedAlert === alert.id ? null : alert.id
                      )
                    }
                  >
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div
                            className={cn(
                              "mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl",
                              alert.severity === "critical"
                                ? "bg-destructive/10"
                                : alert.severity === "warning"
                                  ? "bg-warning/10"
                                  : "bg-muted"
                            )}
                          >
                            <Bug
                              className={cn(
                                "size-5",
                                alert.severity === "critical"
                                  ? "text-destructive"
                                  : alert.severity === "warning"
                                    ? "text-warning"
                                    : "text-muted-foreground"
                              )}
                            />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-foreground">
                              {alert.name}
                            </p>
                            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <MapPin className="size-3" />
                                {alert.plot}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="size-3" />
                                {alert.detectedDate}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <SeverityBadge severity={alert.severity} />
                          <ChevronRight
                            className={cn(
                              "size-4 text-muted-foreground transition-transform",
                              selectedAlert === alert.id && "rotate-90"
                            )}
                          />
                        </div>
                      </div>

                      {/* Affected Crop Tag */}
                      <div className="mt-3 flex items-center gap-2">
                        <Badge variant="outline" className="text-xs text-foreground">
                          {alert.affectedCrop}
                        </Badge>
                        <RiskGauge value={alert.riskLevel} />
                      </div>

                      {/* Expanded Detail */}
                      <AnimatePresence>
                        {selectedAlert === alert.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 space-y-4 border-t border-border pt-4">
                              <div>
                                <h4 className="flex items-center gap-1 text-xs font-semibold text-foreground">
                                  <Info className="size-3" />
                                  Description
                                </h4>
                                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                  {alert.description}
                                </p>
                              </div>

                              <div>
                                <h4 className="flex items-center gap-1 text-xs font-semibold text-foreground">
                                  <Shield className="size-3 text-success" />
                                  Recommended Actions
                                </h4>
                                <ul className="mt-2 space-y-2">
                                  {alert.remedy.map((r, i) => (
                                    <li
                                      key={i}
                                      className="flex items-start gap-2 text-xs text-muted-foreground"
                                    >
                                      <span className="mt-1 flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[9px] font-bold text-primary">
                                        {i + 1}
                                      </span>
                                      {r}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="flex gap-2">
                                <Button size="sm" className="flex-1 bg-primary text-primary-foreground">
                                  Mark Treated
                                </Button>
                                <Button size="sm" variant="outline" className="flex-1 text-foreground">
                                  <Camera className="mr-1 size-3" />
                                  Add Photo
                                </Button>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </TabsContent>

            <TabsContent value="nearby" className="mt-4 space-y-3">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm text-foreground">Pest Sightings Near You</CardTitle>
                  <CardDescription>
                    Reports from nearby farms within 10km
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Simple map placeholder with colored dots */}
                  <div className="relative mb-4 h-48 w-full overflow-hidden rounded-xl bg-muted">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative size-full">
                        {/* Grid lines */}
                        <div className="absolute inset-0 grid grid-cols-6 grid-rows-4">
                          {Array.from({ length: 24 }).map((_, i) => (
                            <div key={i} className="border border-border/30" />
                          ))}
                        </div>
                        {/* Your farm marker */}
                        <motion.div
                          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                          animate={{
                            boxShadow: [
                              "0 0 0 0 rgba(58, 125, 68, 0.3)",
                              "0 0 0 16px rgba(58, 125, 68, 0)",
                            ],
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <div className="flex size-6 items-center justify-center rounded-full bg-primary">
                            <MapPin className="size-3 text-primary-foreground" />
                          </div>
                        </motion.div>
                        {/* Pest markers */}
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.3 }}
                          className="absolute right-8 top-6 flex size-4 items-center justify-center rounded-full bg-destructive"
                        >
                          <X className="size-2.5 text-card" />
                        </motion.div>
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.5 }}
                          className="absolute bottom-10 left-10 flex size-4 items-center justify-center rounded-full bg-warning"
                        >
                          <X className="size-2.5 text-card" />
                        </motion.div>
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.7 }}
                          className="absolute right-16 bottom-6 flex size-4 items-center justify-center rounded-full bg-warning"
                        >
                          <X className="size-2.5 text-card" />
                        </motion.div>
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.9 }}
                          className="absolute left-20 top-8 flex size-4 items-center justify-center rounded-full bg-muted-foreground"
                        >
                          <X className="size-2.5 text-card" />
                        </motion.div>
                      </div>
                    </div>
                  </div>

                  {/* Sighting List */}
                  <div className="space-y-3">
                    {recentSightings.map((s, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center justify-between rounded-lg bg-muted/50 p-3"
                      >
                        <div className="flex items-center gap-3">
                          <Bug className="size-4 text-muted-foreground" />
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {s.pest}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {s.crop} - {s.location}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs text-muted-foreground">{s.time}</span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Tips */}
              <Card>
                <CardContent className="flex items-start gap-3 pt-6">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <TrendingUp className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Prevention Tip
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      Intercropping maize with beans or desmodium can significantly
                      reduce fall armyworm damage through the push-pull method.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </motion.div>
    </div>
  )
}

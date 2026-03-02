"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  MapPin,
  Layers,
  Droplets,
  Thermometer,
  Bug,
  Sprout,
  ZoomIn,
  ZoomOut,
  Navigation,
  AlertTriangle,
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

interface Plot {
  id: string
  name: string
  crop: string
  area: string
  health: number
  moisture: number
  temperature: number
  hasPest: boolean
  x: number
  y: number
  width: number
  height: number
  color: string
}

const plots: Plot[] = [
  {
    id: "a",
    name: "Plot A",
    crop: "Maize",
    area: "1.5 ac",
    health: 72,
    moisture: 45,
    temperature: 28,
    hasPest: true,
    x: 10,
    y: 10,
    width: 45,
    height: 40,
    color: "fill-chart-1/30",
  },
  {
    id: "b",
    name: "Plot B",
    crop: "Tomatoes",
    area: "1.2 ac",
    health: 65,
    moisture: 38,
    temperature: 30,
    hasPest: false,
    x: 55,
    y: 10,
    width: 35,
    height: 35,
    color: "fill-destructive/20",
  },
  {
    id: "c",
    name: "Plot C",
    crop: "Beans",
    area: "1.0 ac",
    health: 88,
    moisture: 55,
    temperature: 26,
    hasPest: false,
    x: 10,
    y: 52,
    width: 38,
    height: 38,
    color: "fill-chart-2/30",
  },
  {
    id: "d",
    name: "Plot D",
    crop: "Coffee",
    area: "1.3 ac",
    health: 80,
    moisture: 50,
    temperature: 24,
    hasPest: false,
    x: 50,
    y: 48,
    width: 40,
    height: 42,
    color: "fill-secondary/20",
  },
]

type MapLayer = "health" | "moisture" | "pest"

function getHeatColor(value: number, layer: MapLayer): string {
  if (layer === "pest") return ""
  if (layer === "moisture") {
    if (value < 30) return "bg-destructive/40"
    if (value < 50) return "bg-warning/40"
    return "bg-primary/30"
  }
  // health
  if (value < 50) return "bg-destructive/40"
  if (value < 70) return "bg-warning/40"
  return "bg-success/30"
}

export function FarmMapScreen() {
  const [selectedPlot, setSelectedPlot] = useState<string | null>(null)
  const [layer, setLayer] = useState<MapLayer>("health")

  const activePlot = plots.find((p) => p.id === selectedPlot)

  return (
    <div className="min-h-svh bg-background pb-24">
      <div className="bg-primary px-6 pb-6 pt-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-xl font-bold text-primary-foreground">
              Farm Map
            </h1>
            <p className="mt-1 text-sm text-primary-foreground/70">
              Visual overview of your farm plots
            </p>
          </div>
          <Button
            size="sm"
            variant="secondary"
            className="gap-1 bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30"
          >
            <Layers className="size-4" />
            Layers
          </Button>
        </div>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="px-4 -mt-3"
      >
        {/* Layer Selector */}
        <motion.div variants={item}>
          <Card className="border-0 shadow-lg">
            <CardContent className="pt-4 pb-4">
              <Tabs value={layer} onValueChange={(v) => setLayer(v as MapLayer)}>
                <TabsList className="w-full">
                  <TabsTrigger value="health" className="flex-1 gap-1 text-xs">
                    <Sprout className="size-3" />
                    Health
                  </TabsTrigger>
                  <TabsTrigger value="moisture" className="flex-1 gap-1 text-xs">
                    <Droplets className="size-3" />
                    Moisture
                  </TabsTrigger>
                  <TabsTrigger value="pest" className="flex-1 gap-1 text-xs">
                    <Bug className="size-3" />
                    Pests
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>

        {/* Map View */}
        <motion.div variants={item} className="mt-4">
          <Card>
            <CardContent className="relative p-3">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-muted">
                {/* Grid background */}
                <svg className="absolute inset-0 size-full opacity-20">
                  <defs>
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path
                        d="M 20 0 L 0 0 0 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="0.5"
                        className="text-muted-foreground"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>

                {/* Plot areas */}
                {plots.map((plot) => (
                  <motion.div
                    key={plot.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: plots.indexOf(plot) * 0.15 }}
                    className={cn(
                      "absolute cursor-pointer rounded-lg border-2 transition-all",
                      selectedPlot === plot.id
                        ? "border-primary ring-2 ring-primary/30"
                        : "border-border/50 hover:border-primary/50",
                      layer === "health"
                        ? getHeatColor(plot.health, "health")
                        : layer === "moisture"
                          ? getHeatColor(plot.moisture, "moisture")
                          : plot.hasPest
                            ? "bg-destructive/20"
                            : "bg-success/10"
                    )}
                    style={{
                      left: `${plot.x}%`,
                      top: `${plot.y}%`,
                      width: `${plot.width}%`,
                      height: `${plot.height}%`,
                    }}
                    onClick={() =>
                      setSelectedPlot(selectedPlot === plot.id ? null : plot.id)
                    }
                  >
                    <div className="flex h-full flex-col items-center justify-center gap-1 p-2">
                      <span className="text-xs font-bold text-foreground">
                        {plot.name}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {plot.crop}
                      </span>
                      {layer === "health" && (
                        <span
                          className={cn(
                            "text-xs font-bold",
                            plot.health >= 70 ? "text-success" : plot.health >= 50 ? "text-warning" : "text-destructive"
                          )}
                        >
                          {plot.health}%
                        </span>
                      )}
                      {layer === "moisture" && (
                        <span className="flex items-center gap-0.5 text-xs font-bold text-primary">
                          <Droplets className="size-3" />
                          {plot.moisture}%
                        </span>
                      )}
                      {layer === "pest" && plot.hasPest && (
                        <motion.div
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <AlertTriangle className="size-5 text-destructive" />
                        </motion.div>
                      )}
                      {layer === "pest" && !plot.hasPest && (
                        <span className="text-[10px] font-medium text-success">
                          Clear
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}

                {/* Farm label */}
                <div className="absolute bottom-2 left-2 rounded-md bg-card/80 px-2 py-1 backdrop-blur-sm">
                  <div className="flex items-center gap-1 text-[10px] font-medium text-muted-foreground">
                    <Navigation className="size-3" />
                    Sunshine Farm - 5 acres
                  </div>
                </div>
              </div>

              {/* Zoom controls */}
              <div className="absolute right-5 top-5 flex flex-col gap-1">
                <Button size="icon" variant="secondary" className="size-8">
                  <ZoomIn className="size-4" />
                </Button>
                <Button size="icon" variant="secondary" className="size-8">
                  <ZoomOut className="size-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Legend */}
        <motion.div variants={item} className="mt-4">
          <Card>
            <CardContent className="flex items-center justify-between pt-4 pb-4">
              <span className="text-xs font-medium text-muted-foreground">Legend:</span>
              <div className="flex items-center gap-4">
                {layer === "health" && (
                  <>
                    <div className="flex items-center gap-1">
                      <div className="size-3 rounded-full bg-success/50" />
                      <span className="text-[10px] text-muted-foreground">Good</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="size-3 rounded-full bg-warning/50" />
                      <span className="text-[10px] text-muted-foreground">Fair</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="size-3 rounded-full bg-destructive/50" />
                      <span className="text-[10px] text-muted-foreground">Poor</span>
                    </div>
                  </>
                )}
                {layer === "moisture" && (
                  <>
                    <div className="flex items-center gap-1">
                      <div className="size-3 rounded-full bg-primary/50" />
                      <span className="text-[10px] text-muted-foreground">High</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="size-3 rounded-full bg-warning/50" />
                      <span className="text-[10px] text-muted-foreground">Medium</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="size-3 rounded-full bg-destructive/50" />
                      <span className="text-[10px] text-muted-foreground">Low</span>
                    </div>
                  </>
                )}
                {layer === "pest" && (
                  <>
                    <div className="flex items-center gap-1">
                      <AlertTriangle className="size-3 text-destructive" />
                      <span className="text-[10px] text-muted-foreground">Detected</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="size-3 rounded-full bg-success/50" />
                      <span className="text-[10px] text-muted-foreground">Clear</span>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Selected Plot Details */}
        {activePlot && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4"
          >
            <Card className="border-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-sm text-foreground">
                  <span className="flex items-center gap-2">
                    <MapPin className="size-4 text-primary" />
                    {activePlot.name} - {activePlot.crop}
                  </span>
                  <Badge variant="outline" className="text-foreground">{activePlot.area}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-lg bg-muted p-3 text-center">
                    <Sprout className="mx-auto mb-1 size-4 text-success" />
                    <p className="text-xs text-muted-foreground">Health</p>
                    <p className="text-sm font-bold text-foreground">{activePlot.health}%</p>
                  </div>
                  <div className="rounded-lg bg-muted p-3 text-center">
                    <Droplets className="mx-auto mb-1 size-4 text-primary" />
                    <p className="text-xs text-muted-foreground">Moisture</p>
                    <p className="text-sm font-bold text-foreground">{activePlot.moisture}%</p>
                  </div>
                  <div className="rounded-lg bg-muted p-3 text-center">
                    <Thermometer className="mx-auto mb-1 size-4 text-warning" />
                    <p className="text-xs text-muted-foreground">Temp</p>
                    <p className="text-sm font-bold text-foreground">{activePlot.temperature}°C</p>
                  </div>
                </div>
                {activePlot.hasPest && (
                  <div className="mt-3 flex items-center gap-2 rounded-lg bg-destructive/5 p-3">
                    <AlertTriangle className="size-4 text-destructive" />
                    <p className="text-xs font-medium text-destructive">
                      Pest detected in this plot - Fall Armyworm
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Plot Summary List */}
        <motion.div variants={item} className="mt-4 mb-4">
          <h2 className="mb-3 text-sm font-semibold text-foreground">All Plots</h2>
          <div className="space-y-2">
            {plots.map((plot) => (
              <motion.div
                key={plot.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedPlot(plot.id)}
                className={cn(
                  "flex cursor-pointer items-center justify-between rounded-xl border p-3 transition-colors",
                  selectedPlot === plot.id
                    ? "border-primary bg-primary/5"
                    : "border-border bg-card"
                )}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "size-3 rounded-full",
                      plot.health >= 70 ? "bg-success" : plot.health >= 50 ? "bg-warning" : "bg-destructive"
                    )}
                  />
                  <div>
                    <p className="text-sm font-medium text-foreground">{plot.name}</p>
                    <p className="text-xs text-muted-foreground">{plot.crop} - {plot.area}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {plot.hasPest && <Bug className="size-4 text-destructive" />}
                  <span className="text-xs font-bold text-foreground">{plot.health}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

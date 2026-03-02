"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Droplets, FlaskConical, TrendingDown, TrendingUp, AlertTriangle } from "lucide-react"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
} from "recharts"

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

const npkData = [
  { name: "Nitrogen", value: 68, fill: "var(--color-chart-1)" },
  { name: "Phosphorus", value: 54, fill: "var(--color-chart-4)" },
  { name: "Potassium", value: 81, fill: "var(--color-chart-2)" },
]

const soilTrendData = [
  { month: "Jan", nitrogen: 60, phosphorus: 50, potassium: 75 },
  { month: "Feb", nitrogen: 58, phosphorus: 48, potassium: 73 },
  { month: "Mar", nitrogen: 62, phosphorus: 52, potassium: 78 },
  { month: "Apr", nitrogen: 65, phosphorus: 49, potassium: 80 },
  { month: "May", nitrogen: 68, phosphorus: 54, potassium: 81 },
  { month: "Jun", nitrogen: 70, phosphorus: 56, potassium: 79 },
]

const phData = [{ name: "pH", value: 6.5, fill: "var(--color-primary)" }]

const seasonCompareData = [
  { nutrient: "N", lastSeason: 55, thisSeason: 68 },
  { nutrient: "P", lastSeason: 45, thisSeason: 54 },
  { nutrient: "K", lastSeason: 70, thisSeason: 81 },
  { nutrient: "pH", lastSeason: 6.0, thisSeason: 6.5 },
]

const recommendations = [
  {
    title: "Apply DAP Fertilizer",
    description: "Phosphorus is below optimal range. Apply 50kg/acre of DAP before planting.",
    severity: "warning" as const,
  },
  {
    title: "Nitrogen Levels Improving",
    description: "Nitrogen levels have increased 13% since last season. Continue current practice.",
    severity: "success" as const,
  },
  {
    title: "Maintain Potassium",
    description: "Potassium levels are optimal. Apply maintenance dose of MOP next month.",
    severity: "info" as const,
  },
]

export function SoilHealthScreen() {
  const [season, setSeason] = useState("current")

  return (
    <div className="min-h-svh bg-background pb-24">
      <div className="bg-primary px-6 pb-6 pt-8">
        <h1 className="font-display text-xl font-bold text-primary-foreground">
          Soil Health
        </h1>
        <p className="mt-1 text-sm text-primary-foreground/70">
          Monitor and manage your soil condition
        </p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="px-4 -mt-3"
      >
        {/* pH Gauge */}
        <motion.div variants={item}>
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm text-foreground">
                <Droplets className="size-4 text-primary" />
                pH Level
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center">
                <ResponsiveContainer width={200} height={130}>
                  <RadialBarChart
                    cx="50%"
                    cy="100%"
                    innerRadius="80%"
                    outerRadius="100%"
                    startAngle={180}
                    endAngle={0}
                    data={phData}
                    barSize={12}
                  >
                    <RadialBar dataKey="value" cornerRadius={6} />
                  </RadialBarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 text-center">
                <p className="font-display text-3xl font-bold text-foreground">6.5</p>
                <p className="text-xs text-muted-foreground">
                  Slightly Acidic (Optimal Range: 6.0 - 7.0)
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* NPK Bar Chart */}
        <motion.div variants={item} className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm text-foreground">NPK Levels</CardTitle>
              <CardDescription>Nutrient composition (mg/kg)</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={npkData} barSize={40}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                  <YAxis tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "8px",
                      color: "var(--color-foreground)",
                    }}
                  />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]} animationDuration={1200}>
                    {npkData.map((entry, index) => (
                      <Bar key={`cell-${index}`} dataKey="value" fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Soil Trend Over Time */}
        <motion.div variants={item} className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm text-foreground">Soil Trends</CardTitle>
              <CardDescription>Nutrient changes over 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={soilTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                  <YAxis tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "8px",
                      color: "var(--color-foreground)",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="nitrogen"
                    stroke="var(--color-chart-1)"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    animationDuration={1500}
                    name="Nitrogen"
                  />
                  <Line
                    type="monotone"
                    dataKey="phosphorus"
                    stroke="var(--color-chart-4)"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    animationDuration={1500}
                    name="Phosphorus"
                  />
                  <Line
                    type="monotone"
                    dataKey="potassium"
                    stroke="var(--color-chart-2)"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    animationDuration={1500}
                    name="Potassium"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Season Comparison */}
        <motion.div variants={item} className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm text-foreground">Season Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={season} onValueChange={setSeason}>
                <TabsList className="mb-4 w-full">
                  <TabsTrigger value="current" className="flex-1">This Season</TabsTrigger>
                  <TabsTrigger value="compare" className="flex-1">vs Last Season</TabsTrigger>
                </TabsList>
                <TabsContent value="current">
                  <div className="space-y-3">
                    {seasonCompareData.map((d) => (
                      <div key={d.nutrient} className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">{d.nutrient}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-foreground">{d.thisSeason}</span>
                          {d.thisSeason > d.lastSeason ? (
                            <TrendingUp className="size-4 text-success" />
                          ) : (
                            <TrendingDown className="size-4 text-destructive" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="compare">
                  <ResponsiveContainer width="100%" height={180}>
                    <BarChart data={seasonCompareData} barGap={4}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis dataKey="nutrient" tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                      <YAxis tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "var(--color-card)",
                          border: "1px solid var(--color-border)",
                          borderRadius: "8px",
                          color: "var(--color-foreground)",
                        }}
                      />
                      <Bar
                        dataKey="lastSeason"
                        fill="var(--color-muted-foreground)"
                        radius={[4, 4, 0, 0]}
                        name="Last Season"
                      />
                      <Bar
                        dataKey="thisSeason"
                        fill="var(--color-primary)"
                        radius={[4, 4, 0, 0]}
                        name="This Season"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>

        {/* Fertilizer Recommendations */}
        <motion.div variants={item} className="mt-4 mb-4">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
            <FlaskConical className="size-4 text-primary" />
            Fertilizer Recommendations
          </h2>
          <div className="space-y-3">
            {recommendations.map((rec, i) => (
              <Card key={i}>
                <CardContent className="flex items-start gap-3 pt-6">
                  <div
                    className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full ${
                      rec.severity === "warning"
                        ? "bg-warning/10"
                        : rec.severity === "success"
                          ? "bg-success/10"
                          : "bg-primary/10"
                    }`}
                  >
                    {rec.severity === "warning" ? (
                      <AlertTriangle className="size-4 text-warning" />
                    ) : rec.severity === "success" ? (
                      <TrendingUp className="size-4 text-success" />
                    ) : (
                      <FlaskConical className="size-4 text-primary" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{rec.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {rec.description}
                    </p>
                  </div>
                  <Badge
                    variant={rec.severity === "warning" ? "destructive" : "secondary"}
                    className="shrink-0"
                  >
                    {rec.severity === "warning" ? "Action" : rec.severity === "success" ? "Good" : "Info"}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

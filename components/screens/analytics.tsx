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
import { AnimatedCounter } from "@/components/animated-counter"
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Wheat,
  Droplets,
  Leaf,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
} from "lucide-react"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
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

const yieldData = [
  { month: "Jan", yield: 0.4 },
  { month: "Feb", yield: 0.8 },
  { month: "Mar", yield: 1.2 },
  { month: "Apr", yield: 1.6 },
  { month: "May", yield: 2.0 },
  { month: "Jun", yield: 2.4 },
]

const revenueData = [
  { month: "Jan", revenue: 120, costs: 80 },
  { month: "Feb", revenue: 180, costs: 90 },
  { month: "Mar", revenue: 220, costs: 100 },
  { month: "Apr", revenue: 280, costs: 110 },
  { month: "May", revenue: 340, costs: 105 },
  { month: "Jun", revenue: 380, costs: 115 },
]

const cropDistribution = [
  { name: "Maize", value: 35, fill: "var(--color-chart-1)" },
  { name: "Tomatoes", value: 25, fill: "var(--color-chart-5)" },
  { name: "Beans", value: 20, fill: "var(--color-chart-2)" },
  { name: "Coffee", value: 20, fill: "var(--color-chart-4)" },
]

const resourceUsage = [
  { resource: "Water", used: 3200, budget: 4000, unit: "L" },
  { resource: "Fertilizer", used: 120, budget: 150, unit: "kg" },
  { resource: "Pesticide", used: 5, budget: 10, unit: "L" },
  { resource: "Seeds", used: 45, budget: 50, unit: "kg" },
]

const weeklyActivity = [
  { day: "Mon", tasks: 5 },
  { day: "Tue", tasks: 3 },
  { day: "Wed", tasks: 7 },
  { day: "Thu", tasks: 4 },
  { day: "Fri", tasks: 6 },
  { day: "Sat", tasks: 2 },
  { day: "Sun", tasks: 1 },
]

const soilHealthTrend = [
  { month: "Jan", health: 65 },
  { month: "Feb", health: 68 },
  { month: "Mar", health: 70 },
  { month: "Apr", health: 74 },
  { month: "May", health: 72 },
  { month: "Jun", health: 78 },
]

const kpiCards = [
  {
    label: "Total Yield",
    value: 2.4,
    suffix: " tons",
    decimals: 1,
    change: 12,
    icon: Wheat,
    positive: true,
    iconColor: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    label: "Revenue",
    value: 380,
    prefix: "$",
    decimals: 0,
    change: 18,
    icon: DollarSign,
    positive: true,
    iconColor: "text-success",
    bgColor: "bg-success/10",
  },
  {
    label: "Water Used",
    value: 3200,
    suffix: " L",
    decimals: 0,
    change: -8,
    icon: Droplets,
    positive: true,
    iconColor: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    label: "Soil Health",
    value: 78,
    suffix: "%",
    decimals: 0,
    change: 6,
    icon: Leaf,
    positive: true,
    iconColor: "text-success",
    bgColor: "bg-success/10",
  },
]

const tooltipStyle = {
  backgroundColor: "var(--color-card)",
  border: "1px solid var(--color-border)",
  borderRadius: "8px",
  color: "var(--color-foreground)",
  fontSize: "12px",
}

export function AnalyticsScreen() {
  const [period, setPeriod] = useState("6m")

  return (
    <div className="min-h-svh bg-background pb-24">
      <div className="bg-primary px-6 pb-6 pt-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-xl font-bold text-primary-foreground">
              Analytics
            </h1>
            <p className="mt-1 text-sm text-primary-foreground/70">
              Farm performance insights
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-primary-foreground/10 p-1">
            {["1m", "3m", "6m", "1y"].map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={cn(
                  "rounded-md px-3 py-1 text-xs font-medium transition-colors",
                  period === p
                    ? "bg-primary-foreground text-primary"
                    : "text-primary-foreground/70 hover:text-primary-foreground"
                )}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="px-4 -mt-3"
      >
        {/* KPI Grid */}
        <motion.div variants={item} className="grid grid-cols-2 gap-3">
          {kpiCards.map((kpi, i) => (
            <Card key={i} className="border-0 shadow-md">
              <CardContent className="pt-4 pb-4">
                <div className="flex items-start justify-between">
                  <div className={cn("flex size-8 items-center justify-center rounded-lg", kpi.bgColor)}>
                    <kpi.icon className={cn("size-4", kpi.iconColor)} />
                  </div>
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-[10px]",
                      kpi.change > 0 ? "text-success" : "text-destructive"
                    )}
                  >
                    {kpi.change > 0 ? (
                      <ArrowUpRight className="mr-0.5 size-3" />
                    ) : (
                      <ArrowDownRight className="mr-0.5 size-3" />
                    )}
                    {Math.abs(kpi.change)}%
                  </Badge>
                </div>
                <p className="mt-2 font-display text-xl font-bold text-foreground">
                  <AnimatedCounter
                    target={kpi.value}
                    prefix={kpi.prefix}
                    suffix={kpi.suffix}
                    decimals={kpi.decimals}
                  />
                </p>
                <p className="text-[10px] text-muted-foreground">{kpi.label}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Yield Trend */}
        <motion.div variants={item} className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm text-foreground">
                <TrendingUp className="size-4 text-primary" />
                Yield Trend
              </CardTitle>
              <CardDescription>Cumulative yield over time (tons)</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={yieldData}>
                  <defs>
                    <linearGradient id="yieldGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                  <YAxis tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area
                    type="monotone"
                    dataKey="yield"
                    stroke="var(--color-primary)"
                    strokeWidth={2}
                    fill="url(#yieldGradient)"
                    animationDuration={1500}
                    name="Yield (t)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Revenue vs Costs */}
        <motion.div variants={item} className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm text-foreground">
                <DollarSign className="size-4 text-success" />
                Revenue vs Costs
              </CardTitle>
              <CardDescription>Monthly breakdown ($)</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={revenueData} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                  <YAxis tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend iconSize={8} wrapperStyle={{ fontSize: "11px" }} />
                  <Bar
                    dataKey="revenue"
                    fill="var(--color-primary)"
                    radius={[4, 4, 0, 0]}
                    name="Revenue"
                    animationDuration={1200}
                  />
                  <Bar
                    dataKey="costs"
                    fill="var(--color-muted-foreground)"
                    radius={[4, 4, 0, 0]}
                    name="Costs"
                    animationDuration={1200}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Crop Distribution */}
        <motion.div variants={item} className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm text-foreground">Crop Distribution</CardTitle>
              <CardDescription>Area allocation by crop</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <ResponsiveContainer width="50%" height={160}>
                  <PieChart>
                    <Pie
                      data={cropDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={65}
                      paddingAngle={3}
                      dataKey="value"
                      animationDuration={1200}
                    >
                      {cropDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex-1 space-y-2">
                  {cropDistribution.map((crop, i) => (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div
                          className="size-2.5 rounded-full"
                          style={{ backgroundColor: crop.fill }}
                        />
                        <span className="text-foreground">{crop.name}</span>
                      </div>
                      <span className="font-bold text-foreground">{crop.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Resource Usage */}
        <motion.div variants={item} className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm text-foreground">Resource Usage</CardTitle>
              <CardDescription>Budget vs actual consumption</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {resourceUsage.map((r, i) => {
                  const pct = Math.round((r.used / r.budget) * 100)
                  return (
                    <div key={i}>
                      <div className="mb-1.5 flex items-center justify-between text-xs">
                        <span className="font-medium text-foreground">{r.resource}</span>
                        <span className="text-muted-foreground">
                          {r.used}/{r.budget} {r.unit}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                        <motion.div
                          className={cn(
                            "h-full rounded-full",
                            pct >= 90
                              ? "bg-destructive"
                              : pct >= 70
                                ? "bg-warning"
                                : "bg-primary"
                          )}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 1, delay: i * 0.15 }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Soil Health Trend */}
        <motion.div variants={item} className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm text-foreground">
                <Leaf className="size-4 text-success" />
                Soil Health Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={soilHealthTrend}>
                  <defs>
                    <linearGradient id="soilGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-success)" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="var(--color-success)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                  <YAxis domain={[50, 100]} tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line
                    type="monotone"
                    dataKey="health"
                    stroke="var(--color-success)"
                    strokeWidth={2}
                    dot={{ r: 4, fill: "var(--color-success)" }}
                    name="Health %"
                    animationDuration={1500}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Weekly Activity */}
        <motion.div variants={item} className="mt-4 mb-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm text-foreground">
                <Calendar className="size-4 text-primary" />
                Weekly Activity
              </CardTitle>
              <CardDescription>Tasks completed this week</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={weeklyActivity} barSize={24}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                  <YAxis tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar
                    dataKey="tasks"
                    fill="var(--color-primary)"
                    radius={[4, 4, 0, 0]}
                    name="Tasks"
                    animationDuration={1000}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  )
}

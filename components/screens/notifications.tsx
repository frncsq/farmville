"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useApp } from "@/lib/app-context"
import {
  Card,
  CardContent,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Bell,
  BellOff,
  Droplets,
  FlaskConical,
  Wheat,
  Bug,
  CloudSun,
  Check,
  CheckCheck,
  Trash2,
} from "lucide-react"
import { cn } from "@/lib/utils"

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
}
const item = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0 },
}

const typeConfig = {
  fertilizer: {
    icon: FlaskConical,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  irrigation: {
    icon: Droplets,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  harvest: {
    icon: Wheat,
    color: "text-success",
    bg: "bg-success/10",
  },
  pest: {
    icon: Bug,
    color: "text-destructive",
    bg: "bg-destructive/10",
  },
  general: {
    icon: CloudSun,
    color: "text-warning",
    bg: "bg-warning/10",
  },
}

export function NotificationsScreen() {
  const { notifications, unreadCount, markNotificationRead, markAllRead } = useApp()

  return (
    <div className="min-h-svh bg-background pb-24">
      <div className="bg-primary px-6 pb-6 pt-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-xl font-bold text-primary-foreground">
              Notifications
            </h1>
            <p className="mt-1 text-sm text-primary-foreground/70">
              {unreadCount > 0
                ? `${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}`
                : "All caught up"}
            </p>
          </div>
          {unreadCount > 0 && (
            <Button
              size="sm"
              variant="secondary"
              className="gap-1 bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30"
              onClick={markAllRead}
            >
              <CheckCheck className="size-4" />
              Read All
            </Button>
          )}
        </div>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="px-4 -mt-3"
      >
        {/* Unread Section */}
        {notifications.filter((n) => !n.read).length > 0 && (
          <motion.div variants={item} className="mb-4">
            <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <Bell className="size-3" />
              New
            </h2>
            <div className="space-y-3">
              <AnimatePresence>
                {notifications
                  .filter((n) => !n.read)
                  .map((notification) => {
                    const config = typeConfig[notification.type]
                    const Icon = config.icon
                    return (
                      <motion.div
                        key={notification.id}
                        variants={item}
                        layout
                        exit={{ opacity: 0, x: -100 }}
                      >
                        <Card
                          className="cursor-pointer border-primary/20 bg-primary/[0.02] transition-shadow hover:shadow-md"
                          onClick={() => markNotificationRead(notification.id)}
                        >
                          <CardContent className="flex items-start gap-3 pt-5 pb-5">
                            <div
                              className={cn(
                                "mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl",
                                config.bg
                              )}
                            >
                              <Icon className={cn("size-5", config.color)} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <p className="text-sm font-semibold text-foreground">
                                  {notification.title}
                                </p>
                                <div className="size-2 shrink-0 rounded-full bg-primary" />
                              </div>
                              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                {notification.message}
                              </p>
                              <p className="mt-2 text-[10px] text-muted-foreground">
                                {notification.time}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    )
                  })}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* Read Section */}
        {notifications.filter((n) => n.read).length > 0 && (
          <motion.div variants={item}>
            <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <BellOff className="size-3" />
              Earlier
            </h2>
            <div className="space-y-3">
              {notifications
                .filter((n) => n.read)
                .map((notification) => {
                  const config = typeConfig[notification.type]
                  const Icon = config.icon
                  return (
                    <motion.div key={notification.id} variants={item}>
                      <Card className="opacity-70">
                        <CardContent className="flex items-start gap-3 pt-5 pb-5">
                          <div
                            className={cn(
                              "mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted"
                            )}
                          >
                            <Icon className="size-5 text-muted-foreground" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-sm font-medium text-foreground">
                                {notification.title}
                              </p>
                              <Check className="size-4 shrink-0 text-muted-foreground" />
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                              {notification.message}
                            </p>
                            <p className="mt-2 text-[10px] text-muted-foreground">
                              {notification.time}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )
                })}
            </div>
          </motion.div>
        )}

        {/* Empty state */}
        {notifications.length === 0 && (
          <motion.div
            variants={item}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-muted">
              <Bell className="size-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">No Notifications</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {"You're all caught up. We'll notify you of important updates."}
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}

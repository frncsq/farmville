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
  PanelLeft,
  Leaf,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"

interface NavItem {
  icon: React.ElementType
  label: string
  screen: Screen
}

const mainNavItems: NavItem[] = [
  { icon: LayoutDashboard, label: "Dashboard", screen: "dashboard" },
  { icon: Sprout, label: "Soil Health", screen: "soil" },
  { icon: Layers, label: "Crop Growth", screen: "crops" },
  { icon: Bug, label: "Pest Alerts", screen: "pests" },
  { icon: BarChart3, label: "Analytics", screen: "analytics" },
  { icon: Map, label: "Farm Map", screen: "map" },
]

export function AppSidebar() {
  const { currentScreen, navigate, unreadCount } = useApp()
  const { toggleSidebar, isMobile } = useSidebar()

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="p-3">
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary">
            <Leaf className="size-4 text-primary-foreground" />
          </div>
          <span className="truncate font-display text-base font-bold text-sidebar-foreground">
            Bugaso
          </span>
        </div>
      </SidebarHeader>

      <SidebarSeparator />

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map((item) => (
                <SidebarMenuItem key={item.screen}>
                  <SidebarMenuButton
                    isActive={currentScreen === item.screen}
                    tooltip={item.label}
                    onClick={() => {
                      navigate(item.screen)
                      if (isMobile) toggleSidebar()
                    }}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        <SidebarGroup>
          <SidebarGroupLabel>Alerts</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={currentScreen === "notifications"}
                  tooltip="Notifications"
                  onClick={() => {
                    navigate("notifications")
                    if (isMobile) toggleSidebar()
                  }}
                >
                  <Bell />
                  <span>Notifications</span>
                </SidebarMenuButton>
                {unreadCount > 0 && (
                  <SidebarMenuBadge className="bg-destructive text-destructive-foreground">
                    {unreadCount}
                  </SidebarMenuBadge>
                )}
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="size-8 text-sidebar-foreground hover:bg-sidebar-accent"
          aria-label="Toggle Sidebar"
        >
          <PanelLeft className="size-4" />
        </Button>
      </SidebarFooter>
    </Sidebar>
  )
}

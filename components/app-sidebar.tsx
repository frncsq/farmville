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
  User,
  ChevronUp,
  Settings,
  LogOut,
  HelpCircle,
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
  const { toggleSidebar, isMobile, state } = useSidebar()

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      {/* Header with logo and collapse toggle */}
      <SidebarHeader className="p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary">
              <Leaf className="size-4 text-primary-foreground" />
            </div>
            <span className="truncate font-display text-base font-bold text-sidebar-foreground">
              Bugaso
            </span>
          </div>
          <button
            onClick={toggleSidebar}
            className="flex size-8 shrink-0 items-center justify-center rounded-md text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground group-data-[collapsible=icon]:hidden"
            aria-label="Collapse sidebar"
          >
            <PanelLeft className="size-4" />
          </button>
        </div>
      </SidebarHeader>

      <SidebarSeparator />

      {/* Main navigation */}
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

        {/* Alerts section */}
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

      <SidebarSeparator />

      {/* Profile footer */}
      <SidebarFooter className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              isActive={currentScreen === "profile"}
              tooltip="Profile"
              size="lg"
              onClick={() => {
                navigate("profile")
                if (isMobile) toggleSidebar()
              }}
            >
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15">
                <User className="size-4 text-primary" />
              </div>
              <div className="flex flex-col truncate leading-tight">
                <span className="truncate text-sm font-semibold text-sidebar-foreground">
                  Juan Dela Cruz
                </span>
                <span className="truncate text-xs text-sidebar-foreground/60">
                  Sunshine Farm
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}

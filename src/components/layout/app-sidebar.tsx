"use client"

import * as React from "react"
import {
  LayoutDashboard,
  Search,
  Star,
  Zap,
  ShieldCheck,
  TrendingUp,
  BarChart3,
  Settings,
  LogOut,
  SignalHigh
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/" },
  { name: "Screener", icon: Search, href: "/screener" },
  { name: "Watchlist", icon: Star, href: "/watchlist" },
  { name: "Market Signals", icon: Zap, href: "/signals" },
  { name: "Pro Premium Analysis", icon: ShieldCheck, href: "/premium", premium: true },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar className="bg-dark-app border-r border-border/40">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-app-blue">
          <div className="bg-app-blue p-1 rounded-md">
            <SignalHigh className="w-5 h-5 text-white" />
          </div>
          <span>SIGNAL STACKS</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu className="px-2 mt-4">
          {navItems.map((item) => (
            <SidebarMenuItem key={item.name}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                className={`py-6 px-4 rounded-lg transition-all ${
                  pathname === item.href
                    ? "bg-app-blue/10 text-app-blue"
                    : "hover:bg-muted/50"
                }`}
              >
                <Link href={item.href} className="flex items-center gap-3">
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                  {item.premium && (
                    <span className="ml-auto bg-app-golden px-1.5 py-0.5 rounded text-[10px] font-bold text-black uppercase">
                      Pro
                    </span>
                  )}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        <SidebarSeparator className="my-6 opacity-40" />

        <div className="px-6 py-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">
            Analysis
          </p>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton className="hover:bg-muted/50 py-4">
                <TrendingUp className="w-4 h-4 mr-2" />
                Technical
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton className="hover:bg-muted/50 py-4">
                <BarChart3 className="w-4 h-4 mr-2" />
                Fundamental
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </div>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <div className="bg-app-blue/5 rounded-xl p-4 border border-app-blue/20 mb-4">
          <p className="text-xs font-bold text-app-blue uppercase mb-1">Current Tier</p>
          <p className="text-sm font-semibold flex items-center gap-2">
            Pro Premium <span className="text-app-golden">●</span>
          </p>
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="hover:bg-muted/50 py-4">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton className="text-app-red hover:bg-app-red/10 py-4">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}

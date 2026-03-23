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
  SignalHigh,
  User as UserIcon,
  LogIn,
  Layers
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
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useUser, useAuth } from "@/firebase"
import { signOut } from "firebase/auth"

const navItems = [
  { name: "Terminal", icon: LayoutDashboard, href: "/" },
  { name: "Option Chain", icon: Layers, href: "/options" },
  { name: "Screener", icon: Search, href: "/screener" },
  { name: "Watchlist", icon: Star, href: "/watchlist" },
  { name: "Market Signals", icon: Zap, href: "/signals" },
  { name: "Institutional AI", icon: ShieldCheck, href: "/premium", premium: true },
]

export function AppSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user } = useUser()
  const auth = useAuth()

  const handleLogout = async () => {
    await signOut(auth)
    router.push("/login")
  }

  return (
    <Sidebar className="bg-dark-app border-r border-border/40">
      <SidebarHeader className="p-6">
        <Link href="/" className="flex items-center gap-3 font-black text-2xl tracking-tighter text-app-blue italic">
          <div className="bg-app-blue p-1.5 rounded-xl shadow-lg shadow-app-blue/20">
            <SignalHigh className="w-6 h-6 text-white" />
          </div>
          <span>SIGNAL STACKS</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu className="px-3 mt-4 gap-2">
          {navItems.map((item) => (
            <SidebarMenuItem key={item.name}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                className={`py-7 px-4 rounded-xl transition-all ${
                  pathname === item.href
                    ? "bg-app-blue/10 text-app-blue shadow-[0_0_20px_rgba(61,149,255,0.05)]"
                    : "hover:bg-muted/30"
                }`}
              >
                <Link href={item.href} className="flex items-center gap-4">
                  <item.icon className={`w-6 h-6 ${pathname === item.href ? "text-app-blue" : "text-muted-foreground"}`} />
                  <span className="font-bold text-base tracking-tight">{item.name}</span>
                  {item.premium && (
                    <span className="ml-auto bg-app-golden px-2 py-0.5 rounded-lg text-[10px] font-black text-black uppercase tracking-wider">
                      Pro
                    </span>
                  )}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        <SidebarSeparator className="my-8 mx-6 opacity-20" />

        <div className="px-8 py-2">
          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-6">
            Institutional Data
          </p>
          <SidebarMenu className="gap-2">
            <SidebarMenuItem>
              <SidebarMenuButton className="hover:bg-muted/30 py-6 px-4 rounded-xl transition-all">
                <TrendingUp className="w-5 h-5 mr-3 text-app-green" />
                <span className="font-bold">Technical Confluence</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton className="hover:bg-muted/30 py-6 px-4 rounded-xl transition-all">
                <BarChart3 className="w-5 h-5 mr-3 text-app-blue" />
                <span className="font-bold">Derivatives Analytics</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </div>
      </SidebarContent>
      <SidebarFooter className="p-6">
        {user ? (
          <div className="bg-app-blue/5 rounded-[2rem] p-6 border border-app-blue/20 mb-6 backdrop-blur-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-app-blue/20 rounded-xl flex items-center justify-center">
                <UserIcon className="w-6 h-6 text-app-blue" />
              </div>
              <div>
                <p className="text-[10px] font-black text-app-blue uppercase tracking-widest leading-none mb-1">Analyst</p>
                <p className="text-sm font-black truncate max-w-[120px]">{user.email || "Guest Analyst"}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black text-muted-foreground uppercase">Tier</span>
              <Badge className="bg-app-golden text-black text-[10px] font-black uppercase tracking-tighter rounded-md">Pro Premium</Badge>
            </div>
          </div>
        ) : (
          <Link href="/login" className="w-full mb-6">
            <Button className="w-full bg-app-blue text-white font-bold h-12 rounded-2xl">
              <LogIn className="w-4 h-4 mr-2" /> Login
            </Button>
          </Link>
        )}
        
        <SidebarMenu className="gap-2">
          <SidebarMenuItem>
            <SidebarMenuButton className="hover:bg-muted/30 py-6 px-4 rounded-xl transition-all">
              <Settings className="w-5 h-5 mr-3 text-muted-foreground" />
              <span className="font-bold">Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          {user && (
            <SidebarMenuItem>
              <SidebarMenuButton 
                onClick={handleLogout}
                className="text-app-red hover:bg-app-red/10 py-6 px-4 rounded-xl transition-all"
              >
                <LogOut className="w-5 h-5 mr-3" />
                <span className="font-bold">Terminal Exit</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}

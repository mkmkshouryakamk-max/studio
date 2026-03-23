
"use client"

import * as React from "react"
import {
  LayoutDashboard,
  Search,
  Layers,
  Zap,
  ShieldCheck,
  SignalHigh,
  User as UserIcon,
  LogIn,
  LogOut,
  LineChart,
  Instagram,
  BookText,
  Code,
  Star,
  History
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
  { name: "Dashboard", icon: LayoutDashboard, href: "/" },
  { name: "Market Screener", icon: Search, href: "/stocks" },
  { name: "Options Terminal", icon: Layers, href: "/options" },
  { name: "Watchlist", icon: Star, href: "/watchlist" },
  { name: "Index Pulse", icon: LineChart, href: "/indices" },
  { name: "Market Archives", icon: History, href: "/history" },
  { name: "Premium Picks", icon: ShieldCheck, href: "/premium", premium: true },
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
    <Sidebar className="bg-app-dark border-r border-border/40">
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
                    ? "bg-app-blue/10 text-app-blue"
                    : "hover:bg-muted/30"
                }`}
              >
                <Link href={item.href} className="flex items-center gap-4">
                  <item.icon className={`w-6 h-6 ${pathname === item.href ? "text-app-blue" : "text-muted-foreground"}`} />
                  <span className="font-bold text-base tracking-tight">{item.name}</span>
                  {item.premium && (
                    <span className="ml-auto bg-app-golden px-2 py-0.5 rounded-lg text-[10px] font-black text-black uppercase">
                      Pro
                    </span>
                  )}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-6 space-y-3">
        <Link 
          href="https://smartmoneyinsights0.blogspot.com/?m=1&utm_source=ig&utm_medium=social&utm_content=link_in_bio" 
          target="_blank"
          className="w-full"
        >
          <Button variant="outline" className="w-full border-app-blue/30 hover:bg-app-blue/10 text-app-blue font-bold h-12 rounded-2xl flex items-center justify-center gap-2">
            <BookText className="w-5 h-5" />
            Smart Money Insights
          </Button>
        </Link>

        <Link 
          href="https://www.instagram.com/niftyradar003?igsh=bmZ1ZGthcmM0c2Uz" 
          target="_blank"
          className="w-full"
        >
          <Button variant="outline" className="w-full border-pink-500/30 hover:bg-pink-500/10 text-pink-500 font-bold h-12 rounded-2xl flex items-center justify-center gap-2">
            <Instagram className="w-5 h-5" />
            Nifty Radar Official
          </Button>
        </Link>

        {user ? (
          <div className="bg-app-blue/5 rounded-[2rem] p-6 border border-app-blue/20 backdrop-blur-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-app-blue/20 rounded-xl flex items-center justify-center">
                <UserIcon className="w-6 h-6 text-app-blue" />
              </div>
              <div className="truncate">
                <p className="text-[10px] font-black text-app-blue uppercase tracking-widest leading-none mb-1">Analyst</p>
                <p className="text-sm font-black truncate">{user.email || "Guest"}</p>
              </div>
            </div>
            <Badge className="w-full justify-center bg-app-golden text-black text-[10px] font-black uppercase">Pro Premium</Badge>
          </div>
        ) : (
          <Link href="/login" className="w-full">
            <Button className="w-full bg-app-blue text-white font-bold h-12 rounded-2xl">
              <LogIn className="w-4 h-4 mr-2" /> Login
            </Button>
          </Link>
        )}
        
        {user && (
          <Button 
            onClick={handleLogout}
            variant="ghost"
            className="w-full text-app-red hover:bg-app-red/10 h-12 rounded-2xl font-bold"
          >
            <LogOut className="w-5 h-5 mr-3" /> Terminal Exit
          </Button>
        )}

        <div className="pt-4 border-t border-border/10 text-center">
          <p className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em] flex items-center justify-center gap-2">
            <Code className="w-3 h-3 text-app-blue" />
            Developed by <span className="text-app-blue">Shourya</span>
          </p>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

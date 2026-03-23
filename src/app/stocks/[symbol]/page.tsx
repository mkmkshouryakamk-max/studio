"use client"

import { useParams } from "next/navigation"
import { MOCK_STOCKS, Stock } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Zap, 
  ShieldAlert, 
  ArrowUpRight, 
  BarChart4, 
  Activity, 
  ChevronLeft,
  Share2,
  Bookmark,
  Sparkles,
  Loader2
} from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { useUser } from "@/firebase"
import { useRouter } from "next/navigation"

export default function StockDetailPage() {
  const { symbol } = useParams()
  const router = useRouter()
  const { user, isUserLoading } = useUser()
  const [loading, setLoading] = useState(true)

  const stock = MOCK_STOCKS.find(s => s.symbol === symbol)

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login")
    }
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [user, isUserLoading, router])

  if (isUserLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-10 h-10 animate-spin text-app-blue" />
      </div>
    )
  }

  if (!stock) return <div className="p-8 text-center text-xl font-bold">Stock Not Found</div>

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <Link href="/">
          <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-white">
            <ChevronLeft className="w-4 h-4" /> Back to Dashboard
          </Button>
        </Link>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="icon" className="rounded-xl border-border/40">
            <Bookmark className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" className="rounded-xl border-border/40">
            <Share2 className="w-4 h-4" />
          </Button>
          <button className="premium-gradient px-6 py-2 rounded-xl font-bold shadow-xl flex items-center gap-2">
            <Zap className="w-4 h-4" /> UPGRADE FOR SMC
          </button>
        </div>
      </div>

      <header className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 p-8 bg-card/40 border border-border/20 rounded-[2.5rem] backdrop-blur-xl">
        <div className="space-y-2">
          <div className="flex items-center gap-4">
             <div className="bg-app-blue/10 p-4 rounded-3xl">
                <BarChart4 className="w-8 h-8 text-app-blue" />
             </div>
             <div>
                <h1 className="text-5xl font-black italic italic tracking-tighter leading-none">{stock.symbol}</h1>
                <p className="text-muted-foreground font-bold uppercase tracking-widest mt-1">{stock.name}</p>
             </div>
          </div>
          <div className="flex gap-2 mt-4">
             <Badge className="bg-app-blue/10 text-app-blue border-none font-bold px-3 py-1">{stock.sector}</Badge>
             <Badge className="bg-app-golden/10 text-app-golden border-none font-bold px-3 py-1">F&O ACTIVE</Badge>
          </div>
        </div>

        <div className="text-right space-y-1">
          <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Market Value</p>
          <div className="flex items-baseline gap-3 justify-end">
             <h2 className="text-6xl font-black tabular-nums tracking-tighter">₹{stock.price.toLocaleString()}</h2>
             <div className={`flex items-center gap-1 text-2xl font-black ${stock.change >= 0 ? 'text-app-green' : 'text-app-red'}`}>
               {stock.change >= 0 ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />}
               {stock.changePercent.toFixed(2)}%
             </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          {/* Signal Confluence Card */}
          <Card className="bg-app-blue/5 border-app-blue/20 rounded-[2rem] overflow-hidden">
            <CardHeader className="border-b border-app-blue/10 bg-app-blue/5">
              <CardTitle className="text-2xl font-black italic flex items-center gap-3 text-app-blue uppercase tracking-tight">
                <Sparkles className="w-6 h-6" /> Institutional Confluence Reasoning
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
               <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                     <h4 className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em] flex items-center gap-2">
                        <Activity className="w-4 h-4 text-app-green" /> Technical Confirmation
                     </h4>
                     <p className="text-lg font-medium leading-relaxed italic">
                        "Trading above 20, 50, and 200 EMAs with a clear Higher High structure. Volume spike confirmed at ₹{stock.price - 20} levels indicating institutional entry."
                     </p>
                  </div>
                  <div className="space-y-4">
                     <h4 className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em] flex items-center gap-2">
                        <Zap className="w-4 h-4 text-app-golden" /> Derivatives Data
                     </h4>
                     <p className="text-lg font-medium leading-relaxed italic">
                        "Long Buildup observed. Open Interest increased by 14% with significant Put writing at current strike, suggesting strong support base."
                     </p>
                  </div>
               </div>

               <div className="p-6 bg-app-green/5 border border-app-green/20 rounded-3xl flex items-center justify-between">
                  <div className="flex items-center gap-6">
                     <div className="w-16 h-16 bg-app-green/20 rounded-2xl flex items-center justify-center">
                        <Target className="w-8 h-8 text-app-green" />
                     </div>
                     <div>
                        <p className="text-app-green font-black italic text-2xl uppercase tracking-tighter">Current Recommendation</p>
                        <p className="text-muted-foreground font-bold">Strong {stock.signal} - High Probability Setup</p>
                     </div>
                  </div>
                  <Badge className="bg-app-green text-white px-6 py-2 rounded-xl text-xl font-black uppercase tracking-widest">{stock.signal}</Badge>
               </div>
            </CardContent>
          </Card>

          {/* Targets & Levels */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-card/30 border-border/20 rounded-[2rem]">
               <CardHeader>
                  <CardTitle className="text-xl font-black italic uppercase tracking-tight flex items-center gap-2">
                     <Target className="text-app-green" /> Strategic Exit Targets
                  </CardTitle>
               </CardHeader>
               <CardContent className="space-y-4">
                  {[
                    { label: "Target 1 (Primary)", value: `₹${(stock.price * 1.05).toFixed(2)}` },
                    { label: "Target 2 (Structural)", value: `₹${(stock.price * 1.12).toFixed(2)}` },
                    { label: "Target 3 (Institutional)", value: `₹${(stock.price * 1.25).toFixed(2)}` }
                  ].map((t, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-muted/20 rounded-2xl border border-border/10">
                       <span className="font-bold text-muted-foreground">{t.label}</span>
                       <span className="text-xl font-black text-app-green tracking-tighter">{t.value}</span>
                    </div>
                  ))}
               </CardContent>
            </Card>

            <Card className="bg-card/30 border-border/20 rounded-[2rem]">
               <CardHeader>
                  <CardTitle className="text-xl font-black italic uppercase tracking-tight flex items-center gap-2">
                     <ShieldAlert className="text-app-red" /> Protection Levels
                  </CardTitle>
               </CardHeader>
               <CardContent className="space-y-4">
                  <div className="p-6 bg-app-red/10 border border-app-red/20 rounded-2xl text-center space-y-2">
                     <p className="text-xs font-black text-app-red uppercase tracking-widest">Hard Stop Loss</p>
                     <p className="text-4xl font-black tracking-tighter">₹{(stock.price * 0.97).toFixed(2)}</p>
                     <p className="text-sm text-muted-foreground font-medium">Risking 3.0% for 1:4 Risk-Reward Ratio</p>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-muted/10 rounded-2xl">
                     <span className="font-bold text-muted-foreground">Nearby Support</span>
                     <span className="font-black text-lg">₹{(stock.price - 40).toFixed(2)}</span>
                  </div>
               </CardContent>
            </Card>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
           <Card className="bg-app-golden/5 border-app-golden/20 rounded-[2rem] overflow-hidden">
              <div className="bg-app-golden p-1"></div>
              <CardHeader className="text-center py-8">
                 <ShieldAlert className="w-12 h-12 text-app-golden mx-auto mb-4" />
                 <CardTitle className="text-2xl font-black italic uppercase italic tracking-tighter">SMC & ICT Analysis</CardTitle>
                 <CardDescription className="font-medium">Locked for Pro Premium Members</CardDescription>
              </CardHeader>
              <CardContent className="px-8 pb-8 space-y-6">
                 <p className="text-muted-foreground text-center font-medium">Unlock deep liquidity zone analysis, Order Blocks, and Fair Value Gap (FVG) detection for this asset.</p>
                 <Button className="w-full h-14 bg-app-golden hover:bg-app-golden/90 text-black font-black rounded-2xl shadow-xl transition-all uppercase tracking-widest">
                    Unlock Institutional SMC
                 </Button>
              </CardContent>
           </Card>

           <Card className="bg-card/20 border-border/10 rounded-[2rem]">
              <CardHeader>
                 <CardTitle className="text-lg font-black italic uppercase tracking-tight">Institutional Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 {[
                   { label: "Institutional Ratio", value: "84%" },
                   { label: "Vol. Spike Factor", value: "2.4x" },
                   { label: "OI Change (24h)", value: "+12.5%" },
                   { label: "PCR Value", value: "1.14" }
                 ].map((m, i) => (
                    <div key={i} className="flex items-center justify-between py-3 border-b border-border/10 last:border-0">
                       <span className="text-sm font-bold text-muted-foreground">{m.label}</span>
                       <span className="font-black tracking-tight">{m.value}</span>
                    </div>
                 ))}
              </CardContent>
           </Card>
        </div>
      </div>
    </div>
  )
}

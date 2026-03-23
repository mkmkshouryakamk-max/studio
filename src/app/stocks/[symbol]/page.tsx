"use client"

import { useParams } from "next/navigation"
import { MOCK_STOCKS, Stock } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { 
  CheckCircle2, 
  ChevronLeft,
  Star,
  Activity,
  ArrowUpRight,
  TrendingUp,
  TrendingDown,
  Loader2,
  Circle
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

  const checklistItems = [
    "Price > ₹700 (Price Filter)",
    "High Volume & Liquidity",
    "Bullish Trend (All EMAs)",
    "Volume Spike > 1.5x",
    "Long Buildup in F&O",
    "Healthy PCR (1.0–1.5)",
    "RSI in Bullish Zone (55–70)",
    "MACD Bullish Crossover",
    "Price Above VWAP"
  ]

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* HEADER SECTION */}
      <div className="flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-md z-10 py-4 border-b border-border/10">
        <Link href="/">
          <Button variant="ghost" size="icon" className="rounded-xl bg-card/40 border border-border/20">
            <ChevronLeft className="w-6 h-6" />
          </Button>
        </Link>
        <div className="text-center">
          <h1 className="text-2xl font-black italic tracking-tighter leading-none">{stock.symbol}</h1>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mt-1">{stock.sector}</p>
        </div>
        <Button variant="ghost" size="icon" className="rounded-xl bg-card/40 border border-border/20">
          <Star className="w-5 h-5 text-muted-foreground" />
        </Button>
      </div>

      {/* PRICE SUMMARY CARD */}
      <Card className="bg-card/40 border-border/20 overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-baseline justify-between">
            <div>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Current Price</p>
              <h2 className="text-5xl font-black tabular-nums tracking-tighter italic">₹{stock.price.toLocaleString()}</h2>
            </div>
            <div className="text-right">
              <div className={`flex items-center gap-1 text-2xl font-black ${stock.change >= 0 ? 'text-app-green' : 'text-app-red'}`}>
                {stock.change >= 0 ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />}
                {stock.changePercent.toFixed(2)}%
              </div>
              <p className="text-xs font-bold text-muted-foreground uppercase mt-1">Live Terminal Data</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* INDICATORS SCORE CARD */}
      <Card className="bg-app-blue/5 border-app-blue/20">
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Indicators Score</span>
            <span className="text-sm font-black text-app-blue tracking-wider">100/100</span>
          </div>
          <Progress value={100} className="h-2 bg-app-blue/10 [&>div]:bg-app-blue" />
        </CardContent>
      </Card>

      {/* FILTER CHECKLIST */}
      <div className="space-y-4">
        <h3 className="text-sm font-black text-app-green uppercase tracking-widest flex items-center gap-2">
          <Activity className="w-4 h-4" /> Filter Checklist
        </h3>
        <Card className="bg-card/40 border-border/20">
          <CardContent className="p-6">
            <div className="grid gap-5">
              {checklistItems.map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="bg-app-green/10 p-1.5 rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-app-green" />
                  </div>
                  <span className="font-bold text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* SUPPORT & RESISTANCE */}
      <div className="space-y-4">
        <h3 className="text-sm font-black text-app-green uppercase tracking-widest">Support & Resistance</h3>
        <Card className="bg-card/40 border-border/20">
          <CardContent className="p-6">
            <div className="grid grid-cols-2 gap-8">
              {/* SUPPORT COLUMN */}
              <div className="space-y-4">
                <p className="text-xs font-black text-app-green uppercase tracking-[0.2em]">Support Levels</p>
                <div className="grid gap-3">
                  {[stock.price * 0.98, stock.price * 0.95].map((level, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-muted/20 rounded-xl border border-border/10">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-app-green animate-pulse" />
                        <span className="text-lg font-black tracking-tighter">₹{Math.round(level)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RESISTANCE COLUMN */}
              <div className="space-y-4">
                <p className="text-xs font-black text-app-red uppercase tracking-[0.2em]">Resistance Levels</p>
                <div className="grid gap-3">
                  {[stock.price * 1.02, stock.price * 1.05].map((level, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-muted/20 rounded-xl border border-border/10">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-app-red" />
                        <span className="text-lg font-black tracking-tighter">₹{Math.round(level)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* CTA SECTION */}
      <div className="pt-4">
        <button className="premium-gradient w-full py-5 rounded-2xl font-black italic text-xl uppercase tracking-tighter shadow-2xl shadow-app-golden/20 hover:scale-[1.02] transition-transform flex items-center justify-center gap-3">
          <ArrowUpRight className="w-6 h-6" />
          Unlock Advanced Pro Analysis
        </button>
      </div>
    </div>
  )
}

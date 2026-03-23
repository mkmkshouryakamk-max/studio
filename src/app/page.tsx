"use client"

import { MARKET_SUMMARY, MOCK_STOCKS } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Info, ShieldAlert, BarChart, ChevronRight, Loader2 } from "lucide-react"
import Link from "next/link"
import { useUser } from "@/firebase"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function Dashboard() {
  const { user, isUserLoading } = useUser()
  const router = useRouter()
  
  const buyingSignals = MOCK_STOCKS.filter(s => s.signal === 'Buy').slice(0, 4)
  const sellingSignals = MOCK_STOCKS.filter(s => s.signal === 'Sell').slice(0, 4)

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login")
    }
  }, [user, isUserLoading, router])

  if (isUserLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-10 h-10 animate-spin text-app-blue" />
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter">MARKET TERMINAL</h1>
          <p className="text-muted-foreground mt-1 text-lg font-medium">Real-time signals and institutional analysis overview.</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="px-3 py-1.5 text-sm border-app-blue/20 bg-app-blue/5 text-app-blue flex items-center gap-2 font-bold">
            <span className="w-2 h-2 rounded-full bg-app-blue animate-pulse"></span>
            LIVE NSE DATA
          </Badge>
          <Link href="/premium">
            <button className="premium-gradient px-4 py-2 rounded-lg font-bold text-sm shadow-lg hover:opacity-90 transition-all flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" />
              GET PRO SIGNALS
            </button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "NIFTY 50", data: MARKET_SUMMARY.nifty50 },
          { label: "BANK NIFTY", data: MARKET_SUMMARY.bankNifty },
          { label: "SENSEX", data: MARKET_SUMMARY.sensex }
        ].map((index, i) => (
          <Card key={i} className="bg-card/40 border-border/30 backdrop-blur-sm group hover:border-app-blue/30 transition-all">
            <CardContent className="p-6">
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">{index.label}</p>
              <div className="flex items-baseline justify-between mt-2">
                <h3 className="text-3xl font-black tabular-nums tracking-tighter">
                  ₹{index.data.value.toLocaleString()}
                </h3>
                <div className={`flex items-center gap-1 font-black ${index.data.change >= 0 ? 'text-app-green' : 'text-app-red'}`}>
                  {index.data.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {index.data.changePercent.toFixed(2)}%
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black italic flex items-center gap-2 uppercase tracking-tight">
              <TrendingUp className="text-app-green w-6 h-6" />
              Institutional Buildup
            </h2>
            <Link href="/screener" className="text-sm text-app-blue font-bold hover:underline flex items-center gap-1">
              Terminal View <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid gap-3">
            {buyingSignals.map((stock) => (
              <Link key={stock.symbol} href={`/stocks/${stock.symbol}`}>
                <Card className="bg-card/20 hover:bg-app-blue/5 transition-all border-border/10 cursor-pointer">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-app-green/10 p-2 rounded-xl">
                        <BarChart className="text-app-green w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-black text-xl leading-none italic">{stock.symbol}</p>
                        <p className="text-xs font-bold text-muted-foreground mt-1 uppercase tracking-wider">{stock.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-xl tracking-tighter">₹{stock.price.toFixed(2)}</p>
                      <p className="text-xs font-black text-app-green">+{stock.changePercent}% Today</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black italic flex items-center gap-2 uppercase tracking-tight">
              <TrendingDown className="text-app-red w-6 h-6" />
              Exit Alerts
            </h2>
            <Link href="/screener" className="text-sm text-app-blue font-bold hover:underline flex items-center gap-1">
              Terminal View <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid gap-3">
            {sellingSignals.map((stock) => (
              <Link key={stock.symbol} href={`/stocks/${stock.symbol}`}>
                <Card className="bg-card/20 hover:bg-app-red/5 transition-all border-border/10 cursor-pointer">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-app-red/10 p-2 rounded-xl">
                        <BarChart className="text-app-red w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-black text-xl leading-none italic">{stock.symbol}</p>
                        <p className="text-xs font-bold text-muted-foreground mt-1 uppercase tracking-wider">{stock.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-xl tracking-tighter">₹{stock.price.toFixed(2)}</p>
                      <p className="text-xs font-black text-app-red">{stock.changePercent}% Today</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        <Card className="bg-app-blue/5 border-app-blue/30 backdrop-blur-md rounded-3xl overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-app-blue font-black italic uppercase tracking-tight">
              <Info className="w-5 h-5" />
              Institutional Sentiment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-8">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="56" cy="56" r="48" fill="transparent" stroke="currentColor" strokeWidth="10" className="text-app-green/10" />
                  <circle cx="56" cy="56" r="48" fill="transparent" stroke="currentColor" strokeWidth="10" strokeDasharray="301.59" strokeDashoffset="78.4" className="text-app-green" />
                </svg>
                <span className="absolute text-3xl font-black text-app-green">74</span>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-black italic text-app-green italic tracking-tighter">EXTREME BULLISH</p>
                <p className="text-muted-foreground font-medium leading-relaxed">Institutional participation is high in Energy and IT sectors. FIIs are net buyers.</p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
               {MARKET_SUMMARY.sectors.map(s => (
                 <Badge key={s} className="bg-app-blue text-white px-4 py-1 font-bold uppercase tracking-wider">{s}</Badge>
               ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-app-red/5 border-app-red/30 backdrop-blur-md rounded-3xl overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-app-red font-black italic uppercase tracking-tight">
              <ShieldAlert className="w-5 h-5" />
              Strategic Risk Warnings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {MARKET_SUMMARY.warnings.map((w, i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-app-red/10 rounded-2xl border border-app-red/10">
                <div className="w-2 h-2 rounded-full bg-app-red mt-2 shrink-0 animate-pulse"></div>
                <p className="text-foreground font-bold leading-tight">{w}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

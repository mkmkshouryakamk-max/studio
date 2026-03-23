
"use client"

import { useMemo, useEffect } from "react"
import { INDICES, INSTITUTIONAL_DAILY, MOCK_STOCKS } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  TrendingUp, 
  TrendingDown, 
  ShieldAlert, 
  Zap,
  Target,
  ArrowUpCircle,
  ArrowDownCircle,
  Activity,
  Timer
} from "lucide-react"
import { useUser } from "@/firebase"
import { useRouter } from "next/navigation"

export default function Dashboard() {
  const { user, isUserLoading } = useUser()
  const router = useRouter()

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login")
    }
  }, [user, isUserLoading, router])

  // Memoize heavy filtering operations for performance
  const topGainers = useMemo(() => 
    MOCK_STOCKS.filter(s => s.trendScore > 80).sort((a, b) => b.changePercent - a.changePercent),
    []
  );

  const topLosers = useMemo(() => 
    MOCK_STOCKS.filter(s => s.trendScore < 60).sort((a, b) => a.changePercent - b.changePercent),
    []
  );

  const scalpingPicks = useMemo(() => 
    MOCK_STOCKS.filter(s => s.deliveryPercent < 45 && s.volume.includes('M')).slice(0, 3),
    []
  );

  if (isUserLoading || !user) return null

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20 transform-gpu">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter uppercase">Market Terminal</h1>
          <p className="text-muted-foreground mt-1 text-lg font-medium">Smart Signals • Focused Options • Institutional Flow</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="px-3 py-1.5 text-sm border-app-blue/20 bg-app-blue/5 text-app-blue flex items-center gap-2 font-bold">
            <Activity className="w-4 h-4 animate-pulse" />
            LIVE INSTITUTIONAL FEED
          </Badge>
        </div>
      </header>

      {/* Index Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {INDICES.map((idx) => (
          <Card key={idx.name} className="bg-card/40 border-border/30 backdrop-blur-sm hover:border-app-blue/30 transition-all cursor-pointer group transform-gpu active:scale-95">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{idx.name}</p>
                <Badge className={`${idx.signal === 'Bullish' ? 'bg-app-green/20 text-app-green' : 'bg-muted text-muted-foreground'} border-none uppercase text-[10px] font-black`}>
                  {idx.signal}
                </Badge>
              </div>
              <div className="mt-4">
                <h3 className="text-3xl font-black tracking-tighter">₹{idx.value.toLocaleString()}</h3>
                <div className="flex items-center gap-4 mt-1">
                  <span className={`text-sm font-black flex items-center gap-1 ${idx.change >= 0 ? 'text-app-green' : 'text-app-red'}`}>
                    {idx.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {idx.changePercent.toFixed(2)}%
                  </span>
                  <span className="text-[10px] font-bold text-muted-foreground uppercase">PCR: {idx.pcr}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Intraday Scalping Radar */}
      <Card className="bg-app-golden/5 border-app-golden/30 rounded-[2rem] overflow-hidden transform-gpu">
        <CardHeader className="bg-app-golden/10 p-6">
          <CardTitle className="text-sm font-black text-app-golden uppercase tracking-widest flex items-center gap-2 italic">
            <Timer className="w-4 h-4" /> High-Frequency Scalping Radar (Equity)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {scalpingPicks.map((stock) => (
              <div key={stock.symbol} className="p-4 bg-muted/20 border border-border/10 rounded-2xl space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-black italic text-lg">{stock.symbol}</span>
                  <Badge className="bg-app-blue text-white text-[8px] font-black uppercase">Volatility: High</Badge>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px] font-bold uppercase text-muted-foreground">
                  <div>Entry: <span className="text-foreground">₹{stock.price - 2}</span></div>
                  <div>Target: <span className="text-app-green">₹{stock.price + 5}</span></div>
                  <div>SL: <span className="text-app-red">₹{stock.price - 4}</span></div>
                  <div>Risk: <span className="text-foreground">1:2.5</span></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Institutional Tracker & Net Sentiment */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 bg-app-blue/5 border-app-blue/30 backdrop-blur-md rounded-3xl overflow-hidden transform-gpu">
          <CardHeader>
            <CardTitle className="text-sm font-black text-app-blue uppercase tracking-widest flex items-center gap-2 italic">
              <Target className="w-4 h-4" /> Institutional Tracker (FII/DII)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 space-y-4 w-full">
                <div className="flex justify-between items-center p-4 bg-background/40 rounded-2xl border border-border/10">
                  <span className="text-xs font-bold text-muted-foreground uppercase">FII Net Value</span>
                  <span className={`text-xl font-black ${INSTITUTIONAL_DAILY.fiiNet >= 0 ? 'text-app-green' : 'text-app-red'}`}>
                    ₹{INSTITUTIONAL_DAILY.fiiNet.toLocaleString()} Cr
                  </span>
                </div>
                <div className="flex justify-between items-center p-4 bg-background/40 rounded-2xl border border-border/10">
                  <span className="text-xs font-bold text-muted-foreground uppercase">DII Net Value</span>
                  <span className={`text-xl font-black ${INSTITUTIONAL_DAILY.diiNet >= 0 ? 'text-app-green' : 'text-app-red'}`}>
                    ₹{INSTITUTIONAL_DAILY.diiNet.toLocaleString()} Cr
                  </span>
                </div>
              </div>
              <div className="text-center p-8 bg-app-blue/10 rounded-full w-40 h-40 flex flex-col items-center justify-center border-4 border-app-blue/20 shadow-xl shadow-app-blue/5">
                <p className="text-[10px] font-black text-app-blue uppercase">Sentiment</p>
                <p className="text-xl font-black italic tracking-tighter text-app-blue">{INSTITUTIONAL_DAILY.sentiment}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-app-red/5 border-app-red/30 rounded-3xl overflow-hidden flex flex-col transform-gpu">
          <CardHeader>
            <CardTitle className="text-sm font-black text-app-red uppercase tracking-widest flex items-center gap-2 italic">
              <ShieldAlert className="w-4 h-4" /> Strategic Risk
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col justify-center space-y-4">
            <div className="p-4 bg-app-red/10 border border-app-red/10 rounded-2xl">
              <p className="text-sm font-bold leading-tight">VIX Expansion Observed</p>
              <p className="text-[10px] text-muted-foreground mt-1 font-medium">Wait for Nifty consolidation below 22300.</p>
            </div>
            <div className="p-4 bg-app-red/10 border border-app-red/10 rounded-2xl">
              <p className="text-sm font-bold leading-tight">FII Unwinding in Finance</p>
              <p className="text-[10px] text-muted-foreground mt-1 font-medium">Avoid aggressive long positions in Private Banks.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Market Movers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-app-green/5 border-app-green/20 rounded-3xl overflow-hidden transform-gpu">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-black text-app-green uppercase tracking-widest flex items-center gap-2 italic">
              <ArrowUpCircle className="w-4 h-4" /> Top Institutional Gainers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            {topGainers.map((stock) => (
              <div key={stock.symbol} className="flex items-center justify-between p-3 rounded-2xl hover:bg-app-green/10 transition-all group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-app-green/10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Zap className="w-4 h-4 text-app-green" />
                  </div>
                  <div>
                    <p className="font-black text-sm italic">{stock.symbol}</p>
                    <p className="text-[10px] text-muted-foreground uppercase font-bold">{stock.sector}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black italic text-app-green">Score: {stock.trendScore}</p>
                  <p className="text-[10px] font-black text-app-green">+{stock.changePercent}%</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-app-red/5 border-app-red/20 rounded-3xl overflow-hidden transform-gpu">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-black text-app-red uppercase tracking-widest flex items-center gap-2 italic">
              <ArrowDownCircle className="w-4 h-4" /> High Risk / Bearish Bias
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            {topLosers.map((stock) => (
              <div key={stock.symbol} className="flex items-center justify-between p-3 rounded-2xl hover:bg-app-red/10 transition-all group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-app-red/10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <ShieldAlert className="w-4 h-4 text-app-red" />
                  </div>
                  <div>
                    <p className="font-black text-sm italic">{stock.symbol}</p>
                    <p className="text-[10px] text-muted-foreground uppercase font-bold">{stock.sector}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black italic text-app-red">Score: {stock.trendScore}</p>
                  <p className="text-[10px] font-black text-app-red">{stock.changePercent}%</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

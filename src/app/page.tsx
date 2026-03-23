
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
  Timer,
  MoreHorizontal,
  LayoutGrid
} from "lucide-react"
import { useUser } from "@/firebase"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function Dashboard() {
  const { user, isUserLoading } = useUser()
  const router = useRouter()

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login")
    }
  }, [user, isUserLoading, router])

  const topGainers = useMemo(() => 
    [...MOCK_STOCKS].filter(s => s.trendScore > 80).sort((a, b) => b.changePercent - a.changePercent),
    []
  );

  const topLosers = useMemo(() => 
    [...MOCK_STOCKS].filter(s => s.trendScore < 60).sort((a, b) => a.changePercent - b.changePercent),
    []
  );

  const scalpingPicks = useMemo(() => 
    [...MOCK_STOCKS].filter(s => s.deliveryPercent < 45 && s.volume.includes('M')).slice(0, 3),
    []
  );

  if (isUserLoading || !user) return null

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20 transform-gpu">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <LayoutGrid className="w-5 h-5 text-app-blue" />
            <span className="text-[10px] font-black uppercase text-app-blue tracking-widest">Command Center • V2.4</span>
          </div>
          <h1 className="text-5xl font-black italic tracking-tighter uppercase leading-none">Market Terminal</h1>
          <p className="text-muted-foreground mt-2 text-lg font-medium">Smart Signals • Focused Options • Institutional Flow</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="px-4 py-2 text-sm border-app-blue/30 bg-app-blue/10 text-app-blue flex items-center gap-3 font-bold rounded-2xl">
            <Activity className="w-4 h-4 animate-pulse" />
            LIVE FEED ACTIVE
          </Badge>
          <button className="p-3 hover:bg-muted/30 rounded-2xl transition-all border border-border/10">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Index Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {INDICES.map((idx) => (
          <Card key={idx.name} className="bg-card/40 border-border/30 backdrop-blur-sm hover:border-app-blue/30 transition-all cursor-pointer group transform-gpu active:scale-95 rounded-3xl overflow-hidden">
             <div className={`h-1.5 w-full ${idx.signal === 'Bullish' ? 'bg-app-green' : 'bg-app-red'}`}></div>
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{idx.name}</p>
                <Badge className={`${idx.signal === 'Bullish' ? 'bg-app-green/20 text-app-green' : 'bg-muted text-muted-foreground'} border-none uppercase text-[10px] font-black italic`}>
                  {idx.signal}
                </Badge>
              </div>
              <div className="mt-4">
                <h3 className="text-4xl font-black tracking-tighter italic">₹{idx.value.toLocaleString()}</h3>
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
      <Card className="bg-app-golden/5 border-app-golden/30 rounded-[2.5rem] overflow-hidden transform-gpu backdrop-blur-md">
        <CardHeader className="bg-app-golden/10 p-8 flex flex-row items-center justify-between">
          <CardTitle className="text-sm font-black text-app-golden uppercase tracking-widest flex items-center gap-3 italic">
            <Timer className="w-5 h-5" /> High-Frequency Scalping Radar (Equity)
          </CardTitle>
          <Badge className="bg-app-golden text-black font-black italic uppercase text-[10px] px-3">Real-time Surge</Badge>
        </CardHeader>
        <CardContent className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {scalpingPicks.map((stock) => (
              <Link key={stock.symbol} href={`/stocks/${stock.symbol}`}>
                <div className="p-5 bg-background/40 border border-border/10 rounded-[2rem] space-y-4 hover:border-app-golden/40 transition-all cursor-pointer group active:scale-95">
                  <div className="flex justify-between items-center">
                    <span className="font-black italic text-xl group-hover:text-app-golden transition-colors">{stock.symbol}</span>
                    <Badge className="bg-app-blue text-white text-[8px] font-black uppercase rounded-lg">High Vol</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-[11px] font-bold uppercase text-muted-foreground">
                    <div className="p-2 bg-muted/20 rounded-xl">Entry: <span className="text-foreground">₹{Math.round(stock.price - 2)}</span></div>
                    <div className="p-2 bg-app-green/10 rounded-xl">Target: <span className="text-app-green">₹{Math.round(stock.price + 5)}</span></div>
                    <div className="p-2 bg-app-red/10 rounded-xl">SL: <span className="text-app-red">₹{Math.round(stock.price - 4)}</span></div>
                    <div className="p-2 bg-muted/20 rounded-xl">Risk: <span className="text-foreground">1:2.5</span></div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Institutional Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 bg-app-blue/5 border-app-blue/30 backdrop-blur-md rounded-[2.5rem] overflow-hidden transform-gpu">
          <CardHeader className="p-8 border-b border-border/10 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-black text-app-blue uppercase tracking-widest flex items-center gap-2 italic">
              <Target className="w-5 h-5" /> Institutional Tracker (FII/DII)
            </CardTitle>
            <Badge variant="outline" className="border-app-blue/20 text-app-blue uppercase text-[9px] font-black">Pro Access</Badge>
          </CardHeader>
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 space-y-6 w-full">
                <div className="flex justify-between items-center p-6 bg-background/60 rounded-3xl border border-border/10 hover:border-app-blue/20 transition-all">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">FII Net Value</span>
                    <p className={`text-2xl font-black ${INSTITUTIONAL_DAILY.fiiNet >= 0 ? 'text-app-green' : 'text-app-red'}`}>
                      ₹{INSTITUTIONAL_DAILY.fiiNet.toLocaleString()} Cr
                    </p>
                  </div>
                  <div className={`p-3 rounded-2xl ${INSTITUTIONAL_DAILY.fiiNet >= 0 ? 'bg-app-green/10 text-app-green' : 'bg-app-red/10 text-app-red'}`}>
                    <TrendingUp className="w-6 h-6" />
                  </div>
                </div>
                <div className="flex justify-between items-center p-6 bg-background/60 rounded-3xl border border-border/10 hover:border-app-blue/20 transition-all">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">DII Net Value</span>
                    <p className={`text-2xl font-black ${INSTITUTIONAL_DAILY.diiNet >= 0 ? 'text-app-green' : 'text-app-red'}`}>
                      ₹{INSTITUTIONAL_DAILY.diiNet.toLocaleString()} Cr
                    </p>
                  </div>
                  <div className={`p-3 rounded-2xl ${INSTITUTIONAL_DAILY.diiNet >= 0 ? 'bg-app-green/10 text-app-green' : 'bg-app-red/10 text-app-red'}`}>
                    <TrendingUp className="w-6 h-6" />
                  </div>
                </div>
              </div>
              <div className="text-center p-10 bg-app-blue/10 rounded-full w-48 h-48 flex flex-col items-center justify-center border-4 border-app-blue/20 shadow-2xl shadow-app-blue/10 transform-gpu hover:scale-105 transition-transform">
                <p className="text-[11px] font-black text-app-blue uppercase tracking-widest mb-1">Sentiment</p>
                <p className="text-2xl font-black italic tracking-tighter text-app-blue">{INSTITUTIONAL_DAILY.sentiment}</p>
                <Activity className="w-6 h-6 text-app-blue mt-2 animate-pulse" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-app-red/5 border-app-red/30 rounded-[2.5rem] overflow-hidden flex flex-col transform-gpu backdrop-blur-md">
          <CardHeader className="p-8">
            <CardTitle className="text-sm font-black text-app-red uppercase tracking-widest flex items-center gap-2 italic">
              <ShieldAlert className="w-5 h-5" /> Strategic Risk
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col justify-center space-y-6 px-8 pb-8">
            <div className="p-5 bg-app-red/10 border border-app-red/10 rounded-3xl">
              <p className="text-sm font-black italic uppercase">VIX Expansion</p>
              <p className="text-[11px] text-muted-foreground mt-2 font-medium leading-relaxed">Wait for Nifty consolidation below 22300. Institutional sell-side active.</p>
            </div>
            <div className="p-5 bg-app-red/10 border border-app-red/10 rounded-3xl">
              <p className="text-sm font-black italic uppercase">Finance Sector Exit</p>
              <p className="text-[11px] text-muted-foreground mt-2 font-medium leading-relaxed">Avoid aggressive long positions in Private Banks. Profit booking observed.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Market Movers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-app-green/5 border-app-green/20 rounded-[2.5rem] overflow-hidden transform-gpu backdrop-blur-md">
          <CardHeader className="p-8 border-b border-border/10">
            <CardTitle className="text-sm font-black text-app-green uppercase tracking-widest flex items-center gap-3 italic">
              <ArrowUpCircle className="w-5 h-5" /> Top Institutional Gainers
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-2">
            {topGainers.map((stock) => (
              <Link key={stock.symbol} href={`/stocks/${stock.symbol}`}>
                <div className="flex items-center justify-between p-4 rounded-3xl hover:bg-app-green/10 transition-all group cursor-pointer border border-transparent hover:border-app-green/20">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-app-green/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Zap className="w-5 h-5 text-app-green" />
                    </div>
                    <div>
                      <p className="font-black text-lg italic tracking-tighter leading-none">{stock.symbol}</p>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold mt-1 tracking-widest">{stock.sector}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black italic text-app-green">Score: {stock.trendScore}</p>
                    <p className="text-[10px] font-black text-app-green">+{stock.changePercent}%</p>
                  </div>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-app-red/5 border-app-red/20 rounded-[2.5rem] overflow-hidden transform-gpu backdrop-blur-md">
          <CardHeader className="p-8 border-b border-border/10">
            <CardTitle className="text-sm font-black text-app-red uppercase tracking-widest flex items-center gap-3 italic">
              <ArrowDownCircle className="w-5 h-5" /> High Risk / Bearish Bias
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-2">
            {topLosers.map((stock) => (
              <Link key={stock.symbol} href={`/stocks/${stock.symbol}`}>
                <div className="flex items-center justify-between p-4 rounded-3xl hover:bg-app-red/10 transition-all group cursor-pointer border border-transparent hover:border-app-red/20">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-app-red/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <ShieldAlert className="w-5 h-5 text-app-red" />
                    </div>
                    <div>
                      <p className="font-black text-lg italic tracking-tighter leading-none">{stock.symbol}</p>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold mt-1 tracking-widest">{stock.sector}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black italic text-app-red">Score: {stock.trendScore}</p>
                    <p className="text-[10px] font-black text-app-red">{stock.changePercent}%</p>
                  </div>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

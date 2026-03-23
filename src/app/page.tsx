
"use client"

import { useMemo, useEffect } from "react"
import { MARKET_SUMMARY, MOCK_STOCKS } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  TrendingUp, 
  TrendingDown, 
  Info, 
  ShieldAlert, 
  BarChart, 
  ChevronRight, 
  Loader2, 
  Landmark, 
  Building2, 
  Globe,
  ArrowUpCircle,
  ArrowDownCircle,
  Zap,
  Target,
  ShieldCheck,
  Activity
} from "lucide-react"
import Link from "next/link"
import { useUser } from "@/firebase"
import { useRouter } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function Dashboard() {
  const { user, isUserLoading } = useUser()
  const router = useRouter()
  
  // Memoize filtered and sorted data to prevent recalculation on every render
  const psuStocks = useMemo(() => MOCK_STOCKS.filter(s => s.ownership === 'PSU'), [])
  const privateStocks = useMemo(() => MOCK_STOCKS.filter(s => s.ownership === 'Private'), [])
  const scalpingStocks = useMemo(() => MOCK_STOCKS.filter(s => s.scalpingInfo), [])
  
  const topGainers = useMemo(() => [...MOCK_STOCKS]
    .sort((a, b) => b.changePercent - a.changePercent)
    .slice(0, 5), [])
    
  const topLosers = useMemo(() => [...MOCK_STOCKS]
    .sort((a, b) => a.changePercent - b.changePercent)
    .slice(0, 5), [])

  const initialStocks = useMemo(() => MOCK_STOCKS.slice(0, 9), [])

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
    <div className="space-y-8 animate-in fade-in duration-500 pb-20 will-change-transform">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter">MARKET TERMINAL</h1>
          <p className="text-muted-foreground mt-1 text-lg font-medium">Institutional signals filtered by sector and ownership.</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="px-3 py-1.5 text-sm border-app-blue/20 bg-app-blue/5 text-app-blue flex items-center gap-2 font-bold">
            <span className="w-2 h-2 rounded-full bg-app-blue animate-pulse"></span>
            LIVE NSE DATA
          </Badge>
          <Link href="/premium">
            <button className="premium-gradient px-4 py-2 rounded-lg font-bold text-sm shadow-lg hover:opacity-90 transition-all flex items-center gap-2 transform active:scale-95">
              <ShieldAlert className="w-4 h-4" />
              PRO ANALYST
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
          <Card key={i} className="bg-card/40 border-border/30 backdrop-blur-sm group hover:border-app-blue/30 transition-all cursor-pointer">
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

      {/* INTRADAY SCALPING RADAR */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 px-2">
          <Zap className="w-5 h-5 text-app-golden animate-pulse" />
          <h2 className="text-xl font-black italic tracking-tight uppercase">Intraday Scalping Radar</h2>
          <Badge className="bg-app-golden/20 text-app-golden border-none uppercase text-[10px] font-bold">Active Signals</Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {scalpingStocks.map((stock) => (
            <Card key={stock.symbol} className="bg-card/40 border-border/20 group hover:border-app-golden/40 transition-all overflow-hidden rounded-2xl transform-gpu">
              <div className="h-1 w-full bg-app-golden/30 group-hover:bg-app-golden transition-colors"></div>
              <CardContent className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-lg font-black italic leading-none">{stock.symbol}</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase mt-1 tracking-wider">{stock.sector}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-sm tracking-tight">₹{stock.price.toFixed(2)}</p>
                    <p className="text-[9px] font-bold text-app-green">+{stock.changePercent}%</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-2 py-3 border-y border-border/10">
                  <div className="text-center">
                    <p className="text-[8px] font-bold text-muted-foreground uppercase">Entry</p>
                    <p className="text-xs font-black text-app-blue italic">₹{stock.scalpingInfo?.entry}</p>
                  </div>
                  <div className="text-center border-x border-border/10">
                    <p className="text-[8px] font-bold text-muted-foreground uppercase">Target</p>
                    <p className="text-xs font-black text-app-green italic">₹{stock.scalpingInfo?.target}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[8px] font-bold text-muted-foreground uppercase">SL</p>
                    <p className="text-xs font-black text-app-red italic">₹{stock.scalpingInfo?.stopLoss}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[10px] font-medium text-muted-foreground italic leading-tight">
                  <Activity className="w-3 h-3 text-app-golden shrink-0" />
                  {stock.scalpingInfo?.logic}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-app-green/5 border-app-green/20 backdrop-blur-sm rounded-3xl overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-black text-app-green uppercase tracking-widest flex items-center gap-2 italic">
              <ArrowUpCircle className="w-4 h-4" /> Top Gainers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            {topGainers.map((stock) => (
              <MoverRow key={stock.symbol} stock={stock} isGainer={true} />
            ))}
          </CardContent>
        </Card>

        <Card className="bg-app-red/5 border-app-red/20 backdrop-blur-sm rounded-3xl overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-black text-app-red uppercase tracking-widest flex items-center gap-2 italic">
              <ArrowDownCircle className="w-4 h-4" /> Top Losers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            {topLosers.map((stock) => (
              <MoverRow key={stock.symbol} stock={stock} isGainer={false} />
            ))}
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <div className="flex items-center justify-between mb-6">
          <TabsList className="bg-muted/20 border border-border/20 p-1 h-12 rounded-2xl">
            <TabsTrigger value="all" className="rounded-xl px-6 data-[state=active]:bg-app-blue data-[state=active]:text-white flex items-center gap-2 font-bold italic transition-all transform-gpu">
              <Globe className="w-4 h-4" /> BOTH
            </TabsTrigger>
            <TabsTrigger value="psu" className="rounded-xl px-6 data-[state=active]:bg-app-green data-[state=active]:text-white flex items-center gap-2 font-bold italic transition-all transform-gpu">
              <Landmark className="w-4 h-4" /> GOVERNMENT
            </TabsTrigger>
            <TabsTrigger value="private" className="rounded-xl px-6 data-[state=active]:bg-app-blue data-[state=active]:text-white flex items-center gap-2 font-bold italic transition-all transform-gpu">
              <Building2 className="w-4 h-4" /> PRIVATE
            </TabsTrigger>
          </TabsList>
          <Link href="/screener" className="text-sm text-app-blue font-bold hover:underline flex items-center gap-1 uppercase tracking-tighter italic">
            Full Screener <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <TabsContent value="all" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {initialStocks.map((stock) => (
              <StockCard key={stock.symbol} stock={stock} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="psu" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {psuStocks.map((stock) => (
              <StockCard key={stock.symbol} stock={stock} color="text-app-green" bgColor="bg-app-green/10" />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="private" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {privateStocks.map((stock) => (
              <StockCard key={stock.symbol} stock={stock} color="text-app-blue" bgColor="bg-app-blue/10" />
            ))}
          </div>
        </TabsContent>
      </Tabs>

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
                  <circle cx="56" cy="56" r="48" fill="transparent" stroke="currentColor" strokeWidth="10" strokeDasharray="301.59" strokeDashoffset="78.4" className="text-app-green transition-all duration-1000 ease-out" />
                </svg>
                <span className="absolute text-3xl font-black text-app-green">74</span>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-black italic text-app-green italic tracking-tighter">EXTREME BULLISH</p>
                <p className="text-muted-foreground font-medium leading-relaxed">Institutional participation is high in PSU Energy and Private IT sectors. FIIs are net buyers.</p>
              </div>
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

function MoverRow({ stock, isGainer }: { stock: any, isGainer: boolean }) {
  return (
    <Link href={`/stocks/${stock.symbol}`}>
      <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-muted/30 transition-all group cursor-pointer transform active:scale-[0.98]">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isGainer ? 'bg-app-green/10' : 'bg-app-red/10'}`}>
            <Zap className={`w-4 h-4 ${isGainer ? 'text-app-green' : 'text-app-red'}`} />
          </div>
          <p className="font-black text-sm italic">{stock.symbol}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-black tabular-nums">₹{stock.price.toFixed(2)}</p>
          <p className={`text-[10px] font-black ${isGainer ? 'text-app-green' : 'text-app-red'}`}>
            {stock.changePercent > 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
          </p>
        </div>
      </div>
    </Link>
  )
}

function StockCard({ stock, color = "text-foreground", bgColor = "bg-muted/10" }: { stock: any, color?: string, bgColor?: string }) {
  return (
    <Link href={`/stocks/${stock.symbol}`}>
      <Card className="bg-card/20 hover:bg-card/40 transition-all border-border/10 cursor-pointer overflow-hidden group transform-gpu">
        <CardContent className="p-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`${bgColor} p-2 rounded-xl group-hover:scale-110 transition-transform`}>
              <BarChart className={`${color} w-5 h-5`} />
            </div>
            <div>
              <p className="font-black text-xl leading-none italic">{stock.symbol}</p>
              <p className="text-[10px] font-bold text-muted-foreground mt-1 uppercase tracking-wider">{stock.ownership} • {stock.sector}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-black text-lg tracking-tighter">₹{stock.price.toFixed(2)}</p>
            <Badge variant="outline" className={`text-[10px] font-black border-none px-0 ${stock.changePercent >= 0 ? 'text-app-green' : 'text-app-red'}`}>
              {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
            </Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

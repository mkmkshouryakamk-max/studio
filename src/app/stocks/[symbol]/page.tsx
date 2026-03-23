
"use client"

import { useParams, notFound, useRouter } from "next/navigation"
import { MOCK_STOCKS, Stock } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { 
  CheckCircle2, 
  ChevronLeft,
  Star,
  Activity,
  ArrowUpRight,
  TrendingUp,
  TrendingDown,
  Loader2,
  Briefcase,
  Zap,
  Target,
  Database
} from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { useUser } from "@/firebase"

export default function StockDetailPage() {
  const params = useParams()
  const symbol = params?.symbol as string
  const router = useRouter()
  const { user, isUserLoading } = useUser()
  const [loading, setLoading] = useState(true)

  // Case-insensitive lookup to prevent 404s on lowercase URL inputs
  const stock = MOCK_STOCKS.find(s => s.symbol.toUpperCase() === symbol?.toUpperCase())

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

  // Trigger professional Next.js 404 if stock doesn't exist
  if (!stock) {
    notFound()
  }

  const checklistItems = [
    "Price > ₹700 (Strict Filter)",
    "Institutional Volume Participation",
    "EMA Confluence (20, 50, 200)",
    "Volume Spike > 1.5x",
    "F&O Long Buildup Confirmed",
    "SMC Demand Zone Entry",
    "Bullish RSI Momentum (55-70)",
    "Price Above VWAP Terminal"
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* HEADER SECTION */}
      <div className="flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-md z-10 py-4 border-b border-border/10">
        <Link href="/">
          <Button variant="ghost" size="icon" className="rounded-xl bg-card/40 border border-border/20">
            <ChevronLeft className="w-6 h-6" />
          </Button>
        </Link>
        <div className="text-center">
          <h1 className="text-2xl font-black italic tracking-tighter leading-none">{stock.symbol}</h1>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mt-1">{stock.name}</p>
        </div>
        <Button variant="ghost" size="icon" className="rounded-xl bg-card/40 border border-border/20">
          <Star className="w-5 h-5 text-muted-foreground" />
        </Button>
      </div>

      {/* PRICE SUMMARY CARD */}
      <Card className="bg-card/40 border-border/20 overflow-hidden rounded-3xl">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <p className="text-xs font-black text-muted-foreground uppercase tracking-[0.25em] mb-2">Real-time Terminal Price</p>
              <h2 className="text-6xl font-black tabular-nums tracking-tighter italic">₹{stock.price.toLocaleString()}</h2>
            </div>
            <div className="flex flex-col items-center md:items-end">
              <div className={`flex items-center gap-2 text-3xl font-black ${stock.change >= 0 ? 'text-app-green' : 'text-app-red'}`}>
                {stock.change >= 0 ? <TrendingUp className="w-8 h-8" /> : <TrendingDown className="w-8 h-8" />}
                {stock.changePercent.toFixed(2)}%
              </div>
              <Badge className="bg-app-blue/10 text-app-blue border-none mt-2 font-black uppercase tracking-widest text-[10px] px-3">
                {stock.sector} • {stock.ownership}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="analysis" className="w-full">
        <TabsList className="grid w-full grid-cols-3 h-16 bg-muted/20 border border-border/20 p-1 rounded-2xl mb-8">
          <TabsTrigger value="analysis" className="rounded-xl font-black italic tracking-tighter uppercase data-[state=active]:bg-app-blue data-[state=active]:text-white">
            <Activity className="w-4 h-4 mr-2" /> Institutional Analysis
          </TabsTrigger>
          <TabsTrigger value="fundamentals" className="rounded-xl font-black italic tracking-tighter uppercase data-[state=active]:bg-app-green data-[state=active]:text-white">
            <Briefcase className="w-4 h-4 mr-2" /> Market Fundamentals
          </TabsTrigger>
          <TabsTrigger value="derivatives" className="rounded-xl font-black italic tracking-tighter uppercase data-[state=active]:bg-app-golden data-[state=active]:text-black">
            <Database className="w-4 h-4 mr-2" /> Derivatives & Options
          </TabsTrigger>
        </TabsList>

        <TabsContent value="analysis" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-sm font-black text-app-blue uppercase tracking-widest flex items-center gap-2">
                <Target className="w-4 h-4" /> Strategic Confluence
              </h3>
              <Card className="bg-card/40 border-border/20">
                <CardContent className="p-6">
                  <div className="grid gap-5">
                    {checklistItems.map((item, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <div className="bg-app-blue/10 p-1.5 rounded-lg">
                          <CheckCircle2 className="w-5 h-5 text-app-blue" />
                        </div>
                        <span className="font-bold text-muted-foreground text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-black text-app-green uppercase tracking-widest">Support & Resistance</h3>
              <Card className="bg-card/40 border-border/20 h-full">
                <CardContent className="p-6 space-y-8">
                  <div className="space-y-4">
                    <p className="text-[10px] font-black text-app-green uppercase tracking-[0.2em] border-l-2 border-app-green pl-2">Demand Zones (Support)</p>
                    <div className="grid gap-3">
                      <div className="flex items-center justify-between p-4 bg-app-green/5 rounded-xl border border-app-green/10">
                        <span className="text-xs font-bold text-muted-foreground uppercase">Level 1</span>
                        <span className="text-xl font-black tracking-tighter">₹{Math.round(stock.price * 0.98)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <p className="text-[10px] font-black text-app-red uppercase tracking-[0.2em] border-l-2 border-app-red pl-2">Supply Zones (Resistance)</p>
                    <div className="grid gap-3">
                      <div className="flex items-center justify-between p-4 bg-app-red/5 rounded-xl border border-app-red/10">
                        <span className="text-xs font-bold text-muted-foreground uppercase">Level 1</span>
                        <span className="text-xl font-black tracking-tighter">₹{Math.round(stock.price * 1.02)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="fundamentals" className="space-y-6">
          <h3 className="text-sm font-black text-app-green uppercase tracking-widest flex items-center gap-2">
            <Briefcase className="w-4 h-4" /> Balance Sheet Highlights
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Price / Earning", value: stock.fundamentals?.pe || "N/A", sub: "Sector: 22.4" },
              { label: "Price / Book", value: stock.fundamentals?.pb || "N/A", sub: "Institutional" },
              { label: "ROE", value: stock.fundamentals?.roe || "N/A", sub: "3 Year Avg" },
              { label: "Debt / Equity", value: stock.fundamentals?.debtToEquity || "N/A", sub: "Healthy < 1" }
            ].map((stat, i) => (
              <Card key={i} className="bg-card/40 border-border/20">
                <CardContent className="p-5 text-center">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">{stat.label}</p>
                  <p className="text-2xl font-black italic tracking-tighter">{stat.value}</p>
                  <p className="text-[10px] font-medium text-muted-foreground/60 mt-1 uppercase">{stat.sub}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="derivatives" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-app-golden/5 border-app-golden/20 rounded-2xl overflow-hidden">
              <div className="bg-app-golden p-1"></div>
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">OI Change (Active Series)</p>
                    <p className={`text-3xl font-black italic ${stock.derivatives?.oiChange.startsWith('+') ? 'text-app-green' : 'text-app-red'}`}>
                      {stock.derivatives?.oiChange || "N/A"}
                    </p>
                  </div>
                  <div className="bg-app-golden/20 p-4 rounded-2xl">
                    <Database className="w-8 h-8 text-app-golden" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-muted-foreground uppercase">Put-Call Ratio (PCR)</span>
                    <span className="font-black text-app-golden">{stock.derivatives?.pcr || "N/A"}</span>
                  </div>
                  <Progress value={(stock.derivatives?.pcr || 0) * 50} className="h-1.5 bg-app-golden/10 [&>div]:bg-app-golden" />
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 gap-4">
              <Card className="bg-card/40 border-border/20">
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Max Pain Level</p>
                    <p className="text-2xl font-black tracking-tighter italic">₹{stock.derivatives?.maxPain || "N/A"}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Volatility (IV)</p>
                    <p className="text-lg font-black text-app-blue uppercase">{stock.derivatives?.volatility || "N/A"}</p>
                  </div>
                </CardContent>
              </Card>
              <div className="p-6 bg-app-blue/5 border border-app-blue/20 rounded-2xl flex items-start gap-4 italic text-sm text-muted-foreground leading-relaxed">
                <Activity className="w-5 h-5 text-app-blue shrink-0 mt-0.5" />
                "Derivative data indicates {stock.derivatives?.oiChange.startsWith('+') ? 'Long Buildup' : 'Short Buildup'} with a {stock.derivatives?.pcr! > 1 ? 'Bullish' : 'Neutral'} PCR, confirming institutional strength."
              </div>
            </div>
          </div>

          <h3 className="text-sm font-black text-app-blue uppercase tracking-widest flex items-center gap-2 pt-4">
            <Zap className="w-4 h-4" /> Live Option Chain ({stock.symbol})
          </h3>

          <Card className="bg-card/40 border-border/20 overflow-hidden rounded-2xl">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-muted/20">
                    <TableRow className="hover:bg-transparent border-border/20">
                      <TableHead colSpan={2} className="text-center text-app-blue font-black border-r border-border/20 uppercase tracking-widest text-[10px]">CALLS</TableHead>
                      <TableHead className="text-center font-black">STRIKE</TableHead>
                      <TableHead colSpan={2} className="text-center text-app-red font-black border-l border-border/20 uppercase tracking-widest text-[10px]">PUTS</TableHead>
                    </TableRow>
                    <TableRow className="text-[9px] font-black border-border/10 uppercase">
                      <TableHead className="text-right">OI (Chg)</TableHead>
                      <TableHead className="text-right border-r border-border/20">LTP</TableHead>
                      <TableHead className="text-center bg-app-dark/30">Price</TableHead>
                      <TableHead className="text-left border-l border-border/20">LTP</TableHead>
                      <TableHead className="text-left">OI (Chg)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {stock.optionChain?.map((strike) => {
                      const isCallITM = stock.price > strike.strikePrice;
                      const isPutITM = stock.price < strike.strikePrice;
                      return (
                        <TableRow key={strike.strikePrice} className="hover:bg-muted/5 border-border/10 text-[10px] tabular-nums font-bold">
                          <TableCell className={`text-right ${isCallITM ? 'bg-app-blue/5' : ''}`}>
                            <div className="text-foreground">{strike.call.oi}</div>
                            <div className="text-[8px] text-app-green">+{strike.call.oiChg}</div>
                          </TableCell>
                          <TableCell className={`text-right font-black border-r border-border/20 ${isCallITM ? 'bg-app-blue/5' : ''}`}>
                            ₹{strike.call.ltp.toFixed(2)}
                          </TableCell>
                          <TableCell className="text-center bg-muted/20 font-black text-xs py-3">
                            {strike.strikePrice}
                          </TableCell>
                          <TableCell className={`text-left font-black border-l border-border/20 ${isPutITM ? 'bg-app-red/5' : ''}`}>
                            ₹{strike.put.ltp.toFixed(2)}
                          </TableCell>
                          <TableCell className={`text-left ${isPutITM ? 'bg-app-red/5' : ''}`}>
                            <div className="text-foreground">{strike.put.oi}</div>
                            <div className="text-[8px] text-app-green">+{strike.put.oiChg}</div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* CTA SECTION */}
      <div className="pt-8">
        <button className="premium-gradient w-full py-6 rounded-3xl font-black italic text-2xl uppercase tracking-tighter shadow-2xl shadow-app-golden/20 hover:scale-[1.02] transition-transform flex items-center justify-center gap-3">
          <ArrowUpRight className="w-8 h-8" />
          Unlock Institutional AI Signals
        </button>
      </div>
    </div>
  )
}

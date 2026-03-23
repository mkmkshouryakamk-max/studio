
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

  // Memoize stock lookup to be case-insensitive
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
        <Loader2 className="w-12 h-12 animate-spin text-app-blue" />
      </div>
    )
  }

  if (!stock) {
    notFound()
  }

  const checklistItems = [
    "Price > ₹700 (Strict Filter Check)",
    "Institutional Volume Participation Identified",
    "EMA Confluence (20, 50, 200) Verified",
    "Volume Spike > 1.5x Multiplier",
    "F&O Long Buildup Sector Bias",
    "SMC Demand Zone Entry Context",
    "Bullish RSI Momentum (55-70) Range",
    "Price Above VWAP Terminal Support"
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* HEADER SECTION */}
      <div className="flex items-center justify-between sticky top-0 bg-background/90 backdrop-blur-xl z-20 py-6 border-b border-border/10">
        <Link href="/stocks">
          <Button variant="ghost" size="icon" className="rounded-2xl bg-card/40 border border-border/20 hover:bg-muted/30">
            <ChevronLeft className="w-6 h-6" />
          </Button>
        </Link>
        <div className="text-center">
          <h1 className="text-3xl font-black italic tracking-tighter leading-none">{stock.symbol}</h1>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.3em] mt-2">{stock.name}</p>
        </div>
        <Button variant="ghost" size="icon" className="rounded-2xl bg-card/40 border border-border/20 hover:text-app-golden">
          <Star className="w-5 h-5" />
        </Button>
      </div>

      {/* PRICE SUMMARY CARD */}
      <Card className="bg-card/40 border-border/20 overflow-hidden rounded-[2.5rem] shadow-2xl">
        <CardContent className="p-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] mb-3">Institutional Terminal Price</p>
              <h2 className="text-7xl font-black tabular-nums tracking-tighter italic">₹{stock.price.toLocaleString()}</h2>
            </div>
            <div className="flex flex-col items-center md:items-end">
              <div className={`flex items-center gap-3 text-4xl font-black ${stock.change >= 0 ? 'text-app-green' : 'text-app-red'}`}>
                {stock.change >= 0 ? <TrendingUp className="w-10 h-10" /> : <TrendingDown className="w-10 h-10" />}
                {stock.changePercent.toFixed(2)}%
              </div>
              <div className="flex gap-2 mt-4">
                <Badge className="bg-app-blue/20 text-app-blue border-none font-black uppercase tracking-widest text-[9px] px-4 py-1.5 rounded-full">
                  {stock.sector}
                </Badge>
                <Badge className="bg-app-golden/20 text-app-golden border-none font-black uppercase tracking-widest text-[9px] px-4 py-1.5 rounded-full">
                  {stock.ownership}
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="analysis" className="w-full">
        <TabsList className="grid w-full grid-cols-3 h-20 bg-muted/20 border border-border/20 p-2 rounded-3xl mb-10">
          <TabsTrigger value="analysis" className="rounded-2xl font-black italic tracking-tighter uppercase text-xs data-[state=active]:bg-app-blue data-[state=active]:text-white shadow-xl">
            <Activity className="w-4 h-4 mr-3" /> Institutional Analysis
          </TabsTrigger>
          <TabsTrigger value="fundamentals" className="rounded-2xl font-black italic tracking-tighter uppercase text-xs data-[state=active]:bg-app-green data-[state=active]:text-white shadow-xl">
            <Briefcase className="w-4 h-4 mr-3" /> Market Fundamentals
          </TabsTrigger>
          <TabsTrigger value="derivatives" className="rounded-2xl font-black italic tracking-tighter uppercase text-xs data-[state=active]:bg-app-golden data-[state=active]:text-black shadow-xl">
            <Database className="w-4 h-4 mr-3" /> Derivatives & Options
          </TabsTrigger>
        </TabsList>

        <TabsContent value="analysis" className="space-y-8 animate-in fade-in duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-[11px] font-black text-app-blue uppercase tracking-widest flex items-center gap-3 italic">
                <Target className="w-5 h-5" /> Strategic Confluence Matrix
              </h3>
              <Card className="bg-card/40 border-border/20 rounded-[2rem]">
                <CardContent className="p-8">
                  <div className="grid gap-6">
                    {checklistItems.map((item, i) => (
                      <div key={i} className="flex items-center gap-5">
                        <div className="bg-app-blue/10 p-2 rounded-xl">
                          <CheckCircle2 className="w-5 h-5 text-app-blue" />
                        </div>
                        <span className="font-bold text-muted-foreground text-sm italic">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <h3 className="text-[11px] font-black text-app-green uppercase tracking-widest italic">Support & Resistance Zones</h3>
              <Card className="bg-card/40 border-border/20 h-full rounded-[2rem]">
                <CardContent className="p-8 space-y-10">
                  <div className="space-y-4">
                    <p className="text-[11px] font-black text-app-green uppercase tracking-[0.2em] border-l-4 border-app-green pl-3 italic">Demand Clusters (Support)</p>
                    <div className="grid gap-4">
                      <div className="flex items-center justify-between p-6 bg-app-green/5 rounded-2xl border border-app-green/10">
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Major Support</span>
                        <span className="text-2xl font-black tracking-tighter italic">₹{Math.round(stock.price * 0.98)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <p className="text-[11px] font-black text-app-red uppercase tracking-[0.2em] border-l-4 border-app-red pl-3 italic">Supply Clusters (Resistance)</p>
                    <div className="grid gap-4">
                      <div className="flex items-center justify-between p-6 bg-app-red/5 rounded-2xl border border-app-red/10">
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Major Resistance</span>
                        <span className="text-2xl font-black tracking-tighter italic">₹{Math.round(stock.price * 1.02)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="fundamentals" className="space-y-8 animate-in fade-in duration-500">
          <h3 className="text-[11px] font-black text-app-green uppercase tracking-widest flex items-center gap-3 italic">
            <Briefcase className="w-5 h-5" /> Balance Sheet Intelligence
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Price / Earning", value: stock.fundamentals?.pe || "N/A", sub: "Sector Peer: 22.4" },
              { label: "Price / Book", value: stock.fundamentals?.pb || "N/A", sub: "Institutional Value" },
              { label: "ROE", value: stock.fundamentals?.roe || "N/A", sub: "3 Year Momentum" },
              { label: "Debt / Equity", value: stock.fundamentals?.debtToEquity || "N/A", sub: "Risk Threshold < 1" }
            ].map((stat, i) => (
              <Card key={i} className="bg-card/40 border-border/20 rounded-3xl hover:border-app-green/30 transition-all">
                <CardContent className="p-8 text-center">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">{stat.label}</p>
                  <p className="text-3xl font-black italic tracking-tighter">{stat.value}</p>
                  <p className="text-[10px] font-medium text-muted-foreground/60 mt-2 uppercase tracking-tighter">{stat.sub}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="derivatives" className="space-y-8 animate-in fade-in duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-app-golden/5 border-app-golden/20 rounded-3xl overflow-hidden shadow-xl">
              <div className="bg-app-golden h-2"></div>
              <CardContent className="p-8 space-y-8">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">OI Change (Current Series)</p>
                    <p className={`text-4xl font-black italic ${stock.derivatives?.oiChange.startsWith('+') ? 'text-app-green' : 'text-app-red'}`}>
                      {stock.derivatives?.oiChange || "N/A"}
                    </p>
                  </div>
                  <div className="bg-app-golden/20 p-5 rounded-3xl">
                    <Database className="w-10 h-10 text-app-golden" />
                  </div>
                </div>
                <div className="space-y-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-muted-foreground uppercase tracking-widest">Put-Call Ratio (PCR)</span>
                    <span className="font-black text-app-golden text-xl">{stock.derivatives?.pcr || "N/A"}</span>
                  </div>
                  <Progress value={(stock.derivatives?.pcr || 0) * 50} className="h-2 bg-app-golden/10 [&>div]:bg-app-golden rounded-full" />
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 gap-6">
              <Card className="bg-card/40 border-border/20 rounded-3xl">
                <CardContent className="p-8 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Max Pain Level</p>
                    <p className="text-3xl font-black tracking-tighter italic">₹{stock.derivatives?.maxPain || "N/A"}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Volatility Index (IV)</p>
                    <p className="text-xl font-black text-app-blue uppercase tracking-tighter">{stock.derivatives?.volatility || "N/A"}</p>
                  </div>
                </CardContent>
              </Card>
              <div className="p-8 bg-app-blue/5 border border-app-blue/20 rounded-3xl flex items-start gap-5 italic text-sm text-muted-foreground leading-relaxed shadow-lg">
                <Activity className="w-6 h-6 text-app-blue shrink-0 mt-1" />
                <div>
                  <p className="font-black text-app-blue uppercase text-[10px] mb-2 tracking-widest">Institutional Narrative</p>
                  "Derivative data indicates {stock.derivatives?.oiChange.startsWith('+') ? 'Institutional Long Buildup' : 'Institutional Short Buildup'} with a {stock.derivatives?.pcr! > 1 ? 'Bullish' : 'Neutral'} PCR pulse, confirming strategic strength near current terminal price."
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6">
             <h3 className="text-[11px] font-black text-app-blue uppercase tracking-widest flex items-center gap-3 italic mb-6">
              <Zap className="w-5 h-5" /> Live Focused Option Chain ({stock.symbol})
            </h3>

            <Card className="bg-card/40 border-border/20 overflow-hidden rounded-3xl shadow-2xl">
              <CardContent className="p-0">
                <div className="overflow-x-auto custom-scrollbar">
                  <Table>
                    <TableHeader className="bg-muted/30">
                      <TableRow className="hover:bg-transparent border-border/20">
                        <TableHead colSpan={2} className="text-center text-app-blue font-black border-r border-border/20 uppercase tracking-widest text-[11px] py-4">CALLS (RESISTANCE)</TableHead>
                        <TableHead className="text-center font-black italic text-xs">STRIKE</TableHead>
                        <TableHead colSpan={2} className="text-center text-app-red font-black border-l border-border/20 uppercase tracking-widest text-[11px] py-4">PUTS (SUPPORT)</TableHead>
                      </TableRow>
                      <TableRow className="text-[10px] font-black border-border/10 uppercase tracking-tighter">
                        <TableHead className="text-right">OI (CHG)</TableHead>
                        <TableHead className="text-right border-r border-border/20">LTP</TableHead>
                        <TableHead className="text-center bg-app-dark/40 italic">PRICE</TableHead>
                        <TableHead className="text-left border-l border-border/20">LTP</TableHead>
                        <TableHead className="text-left">OI (CHG)</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {stock.optionChain?.map((strike) => {
                        const isCallITM = stock.price > strike.strikePrice;
                        const isPutITM = stock.price < strike.strikePrice;
                        return (
                          <TableRow key={strike.strikePrice} className="hover:bg-app-blue/5 border-border/10 text-[11px] tabular-nums font-bold transition-colors">
                            <TableCell className={`text-right py-5 ${isCallITM ? 'bg-app-blue/5' : ''}`}>
                              <div className="text-foreground">{strike.call.oi}</div>
                              <div className="text-[9px] text-app-green">+{strike.call.oiChg}</div>
                            </TableCell>
                            <TableCell className={`text-right font-black border-r border-border/20 ${isCallITM ? 'bg-app-blue/5' : ''}`}>
                              ₹{strike.call.ltp.toFixed(2)}
                            </TableCell>
                            <TableCell className="text-center bg-muted/20 font-black text-sm py-5 italic text-app-blue">
                              {strike.strikePrice}
                            </TableCell>
                            <TableCell className={`text-left font-black border-l border-border/20 ${isPutITM ? 'bg-app-red/5' : ''}`}>
                              ₹{strike.put.ltp.toFixed(2)}
                            </TableCell>
                            <TableCell className={`text-left ${isPutITM ? 'bg-app-red/5' : ''}`}>
                              <div className="text-foreground">{strike.put.oi}</div>
                              <div className="text-[9px] text-app-green">+{strike.put.oiChg}</div>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                      {!stock.optionChain && (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center py-20 text-muted-foreground italic">
                            Limited Option Data available for this asset.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* CTA SECTION */}
      <div className="pt-10">
        <button className="premium-gradient w-full py-8 rounded-[2.5rem] font-black italic text-3xl uppercase tracking-tighter shadow-3xl shadow-app-golden/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4">
          <ArrowUpRight className="w-10 h-10" />
          Deploy Institutional AI Signals
        </button>
      </div>
    </div>
  )
}

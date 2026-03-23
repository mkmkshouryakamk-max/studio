
"use client"

import { useState, useMemo } from "react"
import { MOCK_STOCKS, Stock } from "@/lib/mock-data"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Lock, Search, ArrowUpRight, ArrowDownRight, Info, ExternalLink } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"

export default function ScreenerPage() {
  const [search, setSearch] = useState("")
  const [selectedStock, setSelectedStock] = useState<Stock>(MOCK_STOCKS[0])

  // Memoize filtered results to prevent UI lag while typing
  const filteredStocks = useMemo(() => {
    return MOCK_STOCKS.filter(s => 
      s.symbol.toLowerCase().includes(search.toLowerCase()) || 
      s.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="space-y-6 transform-gpu animate-in fade-in duration-300">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Market Screener</h1>
        <p className="text-muted-foreground">Detailed technical and fundamental filtering for Indian NSE stocks.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar Screener */}
        <div className="lg:col-span-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search symbol (e.g. RELIANCE)..." 
              className="pl-9 bg-card/40 border-border/20 h-11"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="bg-card/30 border border-border/20 rounded-xl overflow-hidden h-[600px] flex flex-col transform-gpu">
            <div className="p-4 border-b border-border/20 bg-muted/20 flex items-center justify-between">
              <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Symbol</span>
              <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Signal</span>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              {filteredStocks.length > 0 ? (
                filteredStocks.map((stock) => (
                  <button
                    key={stock.symbol}
                    onClick={() => setSelectedStock(stock)}
                    className={`w-full p-4 flex items-center justify-between hover:bg-muted/30 transition-colors border-b border-border/10 last:border-0 ${selectedStock.symbol === stock.symbol ? 'bg-app-blue/10 border-l-4 border-l-app-blue' : ''}`}
                  >
                    <div className="text-left">
                      <p className="font-bold leading-none">{stock.symbol}</p>
                      <p className="text-xs text-muted-foreground mt-1">₹{stock.price.toFixed(2)}</p>
                    </div>
                    <Badge className={`${stock.signal === 'Buy' ? 'bg-app-green/10 text-app-green' : stock.signal === 'Avoid' ? 'bg-app-red/10 text-app-red' : 'bg-muted text-muted-foreground'} border-none uppercase text-[10px]`}>
                      {stock.signal}
                    </Badge>
                  </button>
                ))
              ) : (
                <div className="p-8 text-center text-muted-foreground italic">
                  No stocks found matching "{search}"
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Detailed Analysis View */}
        <div className="lg:col-span-8 space-y-6">
          <Card className="bg-card/50 border-border/40 overflow-hidden transform-gpu">
            <div className="p-6 border-b border-border/20 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div>
                  <h2 className="text-2xl font-bold">{selectedStock.symbol}</h2>
                  <p className="text-muted-foreground">{selectedStock.name}</p>
                </div>
                <Link href={`/stocks/${selectedStock.symbol}`}>
                  <button className="text-[10px] font-black uppercase text-app-blue flex items-center gap-1 hover:underline group">
                    Full Analysis <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </Link>
              </div>
              <div className="flex items-center gap-6">
                 <div className="text-right">
                    <p className="text-sm text-muted-foreground uppercase tracking-wider">Current Price</p>
                    <p className="text-3xl font-bold tracking-tighter">₹{selectedStock.price.toLocaleString()}</p>
                 </div>
                 <div className={`p-2 rounded-lg ${selectedStock.changePercent >= 0 ? 'bg-app-green/10 text-app-green' : 'bg-app-red/10 text-app-red'}`}>
                    {selectedStock.changePercent >= 0 ? <ArrowUpRight className="w-8 h-8" /> : <ArrowDownRight className="w-8 h-8" />}
                 </div>
              </div>
            </div>

            <CardContent className="p-0">
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="w-full justify-start rounded-none border-b border-border/20 bg-muted/10 h-14 p-0">
                  <TabsTrigger value="overview" className="rounded-none h-full px-6 data-[state=active]:bg-background data-[state=active]:border-t-2 data-[state=active]:border-t-app-blue">Overview</TabsTrigger>
                  <TabsTrigger value="technical" className="rounded-none h-full px-6 data-[state=active]:bg-background data-[state=active]:border-t-2 data-[state=active]:border-t-app-blue">Technical Analysis</TabsTrigger>
                  <TabsTrigger value="pro" className="rounded-none h-full px-6 data-[state=active]:bg-background data-[state=active]:border-t-2 data-[state=active]:border-t-app-blue flex items-center gap-2">
                    Advanced (Pro)
                    <Lock className="w-3 h-3 text-app-golden" />
                  </TabsTrigger>
                </TabsList>
                
                <div className="p-8">
                  <TabsContent value="overview" className="m-0 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <div className="p-4 bg-muted/20 rounded-xl transform-gpu">
                        <p className="text-xs text-muted-foreground font-bold uppercase mb-1">Market Cap</p>
                        <p className="text-lg font-bold">{selectedStock.marketCap}</p>
                      </div>
                      <div className="p-4 bg-muted/20 rounded-xl transform-gpu">
                        <p className="text-xs text-muted-foreground font-bold uppercase mb-1">Sector</p>
                        <p className="text-lg font-bold">{selectedStock.sector}</p>
                      </div>
                      <div className="p-4 bg-muted/20 rounded-xl transform-gpu">
                        <p className="text-xs text-muted-foreground font-bold uppercase mb-1">Volume</p>
                        <p className="text-lg font-bold">{selectedStock.volume.toLocaleString()}</p>
                      </div>
                      <div className="p-4 bg-muted/20 rounded-xl transform-gpu">
                        <p className="text-xs text-muted-foreground font-bold uppercase mb-1">Ownership</p>
                        <p className="text-lg font-bold text-app-blue">{selectedStock.ownership}</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-bold flex items-center gap-2 italic uppercase tracking-tighter">
                        <CheckCircle2 className="w-5 h-5 text-app-green" />
                        Fundamental Checks
                      </h3>
                      <div className="grid md:grid-cols-2 gap-3">
                         {[
                           "Price > ₹700 (Strict Requirement)",
                           "Institutional Participation High",
                           "Positive QoQ Earnings Growth",
                           "Low Debt-to-Equity Ratio",
                           "ROE > 15% (3yr Average)"
                         ].map((check, i) => (
                           <div key={i} className="flex items-center gap-3 p-3 bg-app-green/5 border border-app-green/10 rounded-lg hover:bg-app-green/10 transition-colors cursor-default">
                              <CheckCircle2 className="w-4 h-4 text-app-green" />
                              <span className="text-sm font-medium">{check}</span>
                           </div>
                         ))}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="technical" className="m-0 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="space-y-6">
                      <div className="p-4 bg-app-blue/5 border border-app-blue/20 rounded-xl">
                         <h3 className="text-app-blue font-bold flex items-center gap-2 mb-2">
                           <Info className="w-4 h-4" />
                           Technical Overview
                         </h3>
                         <p className="text-sm text-muted-foreground">Stock is currently trading relative to its 20, 50, and 200 EMAs on the daily chart. Technical score is <span className="text-app-blue font-black">{selectedStock.technicalScore}/100</span>.</p>
                      </div>
                      
                      <div className="grid gap-4">
                         {[
                           { name: "20 EMA Confluence", status: selectedStock.trendScore > 80 ? "Bullish" : "Neutral", score: selectedStock.trendScore },
                           { name: "50 EMA Support", status: selectedStock.trendScore > 60 ? "Healthy" : "Weak", score: selectedStock.trendScore - 5 },
                           { name: "RSI (14) Momentum", status: selectedStock.rsi > 60 ? "Strong" : "Weak", score: selectedStock.rsi },
                           { name: "Trend Strength", status: selectedStock.trendScore > 75 ? "Active Bullish" : "Sideways", score: selectedStock.trendScore }
                         ].map((item) => (
                           <div key={item.name} className="space-y-2 transform-gpu">
                              <div className="flex justify-between text-sm">
                                <span className="font-bold">{item.name}</span>
                                <span className={`font-bold ${item.score > 60 ? 'text-app-green' : 'text-app-red'}`}>{item.status} ({item.score})</span>
                              </div>
                              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                                <div 
                                  className={`h-full transition-all duration-700 ease-out ${item.score > 60 ? 'bg-app-blue' : 'bg-app-red'}`} 
                                  style={{ width: `${Math.max(0, Math.min(100, item.score))}%` }}
                                ></div>
                              </div>
                           </div>
                         ))}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="pro" className="m-0 animate-in zoom-in-95 duration-300">
                    <div className="flex flex-col items-center justify-center py-12 text-center bg-muted/20 rounded-2xl border border-dashed border-border/60">
                       <div className="bg-app-golden/20 p-4 rounded-full mb-4 animate-bounce">
                        <Lock className="w-10 h-10 text-app-golden" />
                       </div>
                       <h3 className="text-2xl font-bold italic tracking-tighter">PRO ANALYSIS LOCKED</h3>
                       <p className="text-muted-foreground max-w-sm mt-2 mb-6">
                         Upgrade to PRO for SMC, ICT, Derivatives Data, and detailed Order Block analysis for this stock.
                       </p>
                       <button className="premium-gradient px-8 py-3 rounded-xl font-bold transition-all shadow-xl hover:scale-105 active:scale-95">
                         UPGRADE TO PRO PREMIUM
                       </button>
                    </div>
                  </TabsContent>
                </div>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

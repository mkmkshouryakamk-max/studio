
"use client"

import { useState } from "react"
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

  const filteredStocks = MOCK_STOCKS.filter(s => 
    s.symbol.toLowerCase().includes(search.toLowerCase()) || 
    s.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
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
              className="pl-9 bg-card/40 border-border/20"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="bg-card/30 border border-border/20 rounded-xl overflow-hidden h-[600px] flex flex-col">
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
                    className={`w-full p-4 flex items-center justify-between hover:bg-muted/30 transition-colors border-b border-border/10 last:border-0 ${selectedStock.symbol === stock.symbol ? 'bg-app-blue/5 border-l-4 border-l-app-blue' : ''}`}
                  >
                    <div className="text-left">
                      <p className="font-bold leading-none">{stock.symbol}</p>
                      <p className="text-xs text-muted-foreground mt-1">₹{stock.price.toFixed(2)}</p>
                    </div>
                    <Badge className={`${stock.signal === 'Buy' ? 'bg-app-green/10 text-app-green' : stock.signal === 'Sell' ? 'bg-app-red/10 text-app-red' : 'bg-muted text-muted-foreground'} border-none uppercase text-[10px]`}>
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
          <Card className="bg-card/50 border-border/40 overflow-hidden">
            <div className="p-6 border-b border-border/20 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div>
                  <h2 className="text-2xl font-bold">{selectedStock.symbol}</h2>
                  <p className="text-muted-foreground">{selectedStock.name}</p>
                </div>
                <Link href={`/stocks/${selectedStock.symbol}`}>
                  <button className="text-[10px] font-black uppercase text-app-blue flex items-center gap-1 hover:underline">
                    Full Analysis <ExternalLink className="w-3 h-3" />
                  </button>
                </Link>
              </div>
              <div className="flex items-center gap-6">
                 <div className="text-right">
                    <p className="text-sm text-muted-foreground uppercase tracking-wider">Current Price</p>
                    <p className="text-3xl font-bold tracking-tighter">₹{selectedStock.price.toLocaleString()}</p>
                 </div>
                 <div className={`p-2 rounded-lg ${selectedStock.change >= 0 ? 'bg-app-green/10 text-app-green' : 'bg-app-red/10 text-app-red'}`}>
                    {selectedStock.change >= 0 ? <ArrowUpRight className="w-8 h-8" /> : <ArrowDownRight className="w-8 h-8" />}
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
                  <TabsContent value="overview" className="m-0 space-y-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <div className="p-4 bg-muted/20 rounded-xl">
                        <p className="text-xs text-muted-foreground font-bold uppercase mb-1">Market Cap</p>
                        <p className="text-lg font-bold">{selectedStock.marketCap}</p>
                      </div>
                      <div className="p-4 bg-muted/20 rounded-xl">
                        <p className="text-xs text-muted-foreground font-bold uppercase mb-1">Sector</p>
                        <p className="text-lg font-bold">{selectedStock.sector}</p>
                      </div>
                      <div className="p-4 bg-muted/20 rounded-xl">
                        <p className="text-xs text-muted-foreground font-bold uppercase mb-1">Volume</p>
                        <p className="text-lg font-bold">{selectedStock.volume}</p>
                      </div>
                      <div className="p-4 bg-muted/20 rounded-xl">
                        <p className="text-xs text-muted-foreground font-bold uppercase mb-1">F&O Segment</p>
                        <p className="text-lg font-bold text-app-blue">{selectedStock.isFnO ? 'YES' : 'NO'}</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-bold flex items-center gap-2">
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
                           <div key={i} className="flex items-center gap-3 p-3 bg-app-green/5 border border-app-green/10 rounded-lg">
                              <CheckCircle2 className="w-4 h-4 text-app-green" />
                              <span className="text-sm font-medium">{check}</span>
                           </div>
                         ))}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="technical" className="m-0 space-y-8">
                    <div className="space-y-6">
                      <div className="p-4 bg-app-blue/5 border border-app-blue/20 rounded-xl">
                         <h3 className="text-app-blue font-bold flex items-center gap-2 mb-2">
                           <Info className="w-4 h-4" />
                           Technical Overview
                         </h3>
                         <p className="text-sm text-muted-foreground">Stock is currently trading above its 20, 50, and 200 EMAs on the daily chart, indicating a strong institutional uptrend.</p>
                      </div>
                      
                      <div className="grid gap-4">
                         {[
                           { name: "20 EMA Confluence", status: "Bullish", score: 85 },
                           { name: "50 EMA Support", status: "Healthy", score: 92 },
                           { name: "RSI (14) Momentum", status: "Strong (68)", score: 75 },
                           { name: "MACD Cross-over", status: "Active Bullish", score: 88 }
                         ].map((item) => (
                           <div key={item.name} className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="font-bold">{item.name}</span>
                                <span className="text-app-green font-bold">{item.status}</span>
                              </div>
                              <div className="h-2 bg-muted rounded-full overflow-hidden">
                                <div className="h-full bg-app-blue" style={{ width: `${item.score}%` }}></div>
                              </div>
                           </div>
                         ))}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="pro" className="m-0">
                    <div className="flex flex-col items-center justify-center py-12 text-center bg-muted/20 rounded-2xl border border-dashed border-border/60">
                       <div className="bg-app-golden/20 p-4 rounded-full mb-4">
                        <Lock className="w-10 h-10 text-app-golden" />
                       </div>
                       <h3 className="text-2xl font-bold">PRO Analysis Locked</h3>
                       <p className="text-muted-foreground max-w-sm mt-2 mb-6">
                         Upgrade to PRO for SMC, ICT, Derivatives Data, and detailed Order Block analysis for this stock.
                       </p>
                       <button className="premium-gradient px-8 py-3 rounded-xl font-bold transition-all shadow-xl hover:scale-105">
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

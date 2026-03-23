
"use client"

import { useState, useMemo } from "react"
import { MOCK_STOCKS, Stock } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, SlidersHorizontal, ArrowUpRight, ShieldCheck, Zap, TrendingUp, BarChart4 } from "lucide-react"
import Link from "next/link"

export default function StocksPage() {
  const [search, setSearch] = useState("")
  const [minPrice, setMinPrice] = useState<number>(0)
  const [minRsi, setMinRsi] = useState<number>(0)

  const filteredStocks = useMemo(() => {
    return MOCK_STOCKS.filter(s => {
      const matchesSearch = s.symbol.toLowerCase().includes(search.toLowerCase()) || 
                           s.name.toLowerCase().includes(search.toLowerCase());
      const matchesPrice = s.price >= minPrice;
      const matchesRsi = s.rsi >= minRsi;
      // Smart Trend Filter: EMA 20 > 50 > 200 (Mocked via trendScore)
      const matchesTrend = s.trendScore > 60; 
      
      return matchesSearch && matchesPrice && matchesRsi && matchesTrend;
    });
  }, [search, minPrice, minRsi]);

  return (
    <div className="space-y-8 pb-20">
      <header>
        <h1 className="text-4xl font-black italic tracking-tighter">SMART FILTER ENGINE</h1>
        <p className="text-muted-foreground mt-1 text-lg font-medium">Institutional Filtering: Price, Volume Spike, and Trend Confluence.</p>
      </header>

      {/* Filter Control Bar */}
      <Card className="bg-card/40 border-border/20 p-4 rounded-3xl backdrop-blur-md">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search symbol..." 
              className="pl-9 bg-muted/20 border-border/20 rounded-xl"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3 px-3 bg-muted/20 border border-border/20 rounded-xl">
            <span className="text-[10px] font-black uppercase text-muted-foreground whitespace-nowrap">Min Price</span>
            <input 
              type="number" 
              className="bg-transparent w-full text-sm font-bold outline-none" 
              value={minPrice}
              onChange={(e) => setMinPrice(Number(e.target.value))}
            />
          </div>
          <div className="flex items-center gap-3 px-3 bg-muted/20 border border-border/20 rounded-xl">
            <span className="text-[10px] font-black uppercase text-muted-foreground whitespace-nowrap">Bullish RSI</span>
            <input 
              type="number" 
              className="bg-transparent w-full text-sm font-bold outline-none" 
              value={minRsi}
              onChange={(e) => setMinRsi(Number(e.target.value))}
            />
          </div>
          <div className="bg-app-blue text-white flex items-center justify-center gap-2 rounded-xl font-bold cursor-pointer hover:bg-app-blue/90 transition-all">
            <SlidersHorizontal className="w-4 h-4" />
            Apply Institutional Filters
          </div>
        </div>
      </Card>

      {/* Stock Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStocks.map((stock) => (
          <Link key={stock.symbol} href={`/stocks/${stock.symbol}`}>
            <Card className="bg-card/40 border-border/20 group hover:border-app-blue/40 transition-all overflow-hidden rounded-3xl transform-gpu active:scale-95 cursor-pointer">
              <div className={`h-1.5 w-full ${stock.signal === 'Buy' ? 'bg-app-green' : 'bg-app-red'}`}></div>
              <CardContent className="p-6 space-y-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-black italic tracking-tighter">{stock.symbol}</h3>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase">{stock.sector}</p>
                  </div>
                  <Badge className={`${stock.signal === 'Buy' ? 'bg-app-green/10 text-app-green' : 'bg-app-red/10 text-app-red'} border-none uppercase text-[10px] font-black italic`}>
                    {stock.signal}
                  </Badge>
                </div>

                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-3xl font-black tracking-tighter">₹{stock.price.toLocaleString()}</p>
                    <p className={`text-xs font-bold ${stock.changePercent >= 0 ? 'text-app-green' : 'text-app-red'}`}>
                      {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent}%
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Strength Score</p>
                    <p className={`text-2xl font-black italic ${stock.trendScore > 80 ? 'text-app-green' : stock.trendScore > 60 ? 'text-app-blue' : 'text-app-red'}`}>
                      {stock.trendScore}/100
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 border-t border-border/10 pt-4">
                  <div className="text-center">
                    <p className="text-[8px] font-black text-muted-foreground uppercase">RSI</p>
                    <p className="text-sm font-black italic">{stock.rsi}</p>
                  </div>
                  <div className="text-center border-x border-border/10">
                    <p className="text-[8px] font-black text-muted-foreground uppercase">Delivery</p>
                    <p className="text-sm font-black italic">{stock.deliveryPercent}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[8px] font-black text-muted-foreground uppercase">Risk</p>
                    <p className={`text-sm font-black italic ${stock.riskLevel === 'Low' ? 'text-app-green' : 'text-app-red'}`}>
                      {stock.riskLevel}
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-app-blue/5 border border-app-blue/10 rounded-xl flex items-center gap-3 italic text-xs font-medium text-muted-foreground">
                  <ArrowUpRight className="w-4 h-4 text-app-blue shrink-0" />
                  {stock.optionsInsight}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}


"use client"

import { useState, useMemo } from "react"
import { MOCK_STOCKS, Stock } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, SlidersHorizontal, ArrowUpRight, ShieldCheck, Zap, TrendingUp, BarChart4, Filter } from "lucide-react"
import Link from "next/link"

type OwnershipFilter = 'All' | 'Government' | 'Private';

export default function StocksPage() {
  const [search, setSearch] = useState("")
  const [minPrice, setMinPrice] = useState<number>(0)
  const [ownership, setOwnership] = useState<OwnershipFilter>('All')

  const filteredStocks = useMemo(() => {
    return MOCK_STOCKS.filter(s => {
      const matchesSearch = s.symbol.toLowerCase().includes(search.toLowerCase()) || 
                           s.name.toLowerCase().includes(search.toLowerCase());
      const matchesPrice = s.price >= minPrice;
      const matchesOwnership = ownership === 'All' || s.ownership === ownership;
      
      return matchesSearch && matchesPrice && matchesOwnership;
    });
  }, [search, minPrice, ownership]);

  return (
    <div className="space-y-8 pb-20 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter uppercase">Institutional Screener</h1>
          <p className="text-muted-foreground mt-1 text-lg font-medium">Strategic Filtering: Govt (PSU) vs. Private Sector Analysis</p>
        </div>
        <div className="flex items-center gap-2 p-1 bg-muted/20 border border-border/20 rounded-2xl">
          {(['All', 'Government', 'Private'] as OwnershipFilter[]).map(o => (
            <button
              key={o}
              onClick={() => setOwnership(o)}
              className={`px-4 py-2 rounded-xl text-[10px] font-black tracking-widest uppercase transition-all ${ownership === o ? 'bg-app-blue text-white shadow-lg' : 'text-muted-foreground hover:text-foreground'}`}
            >
              {o}
            </button>
          ))}
        </div>
      </header>

      {/* Filter Control Bar */}
      <Card className="bg-card/40 border-border/20 p-6 rounded-[2rem] backdrop-blur-md">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search symbol (e.g. HAL, RELIANCE)..." 
              className="pl-11 bg-muted/20 border-border/20 h-14 rounded-2xl font-bold"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-4 px-5 bg-muted/20 border border-border/20 rounded-2xl h-14">
            <span className="text-[10px] font-black uppercase text-muted-foreground">Min Price</span>
            <input 
              type="number" 
              className="bg-transparent w-full text-lg font-black italic outline-none text-app-blue" 
              value={minPrice}
              onChange={(e) => setMinPrice(Number(e.target.value))}
            />
          </div>
          <div className="bg-app-blue text-white flex items-center justify-center gap-3 rounded-2xl font-black italic uppercase text-xs cursor-pointer hover:bg-app-blue/90 transition-all shadow-xl shadow-app-blue/10">
            <Filter className="w-5 h-5" />
            Apply Smart Filters
          </div>
        </div>
      </Card>

      {/* Stock Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredStocks.map((stock) => (
          <Link key={stock.symbol} href={`/stocks/${stock.symbol}`}>
            <Card className="bg-card/40 border-border/20 group hover:border-app-blue/40 transition-all overflow-hidden rounded-[2.5rem] transform-gpu active:scale-95 cursor-pointer">
              <div className={`h-2 w-full ${stock.signal === 'Buy' ? 'bg-app-green' : 'bg-app-red'}`}></div>
              <CardContent className="p-8 space-y-8">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-3xl font-black italic tracking-tighter uppercase">{stock.symbol}</h3>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stock.sector}</p>
                  </div>
                  <Badge className={`${stock.ownership === 'Government' ? 'bg-app-golden/20 text-app-golden' : 'bg-app-blue/20 text-app-blue'} border-none uppercase text-[8px] font-black italic px-3 py-1`}>
                    {stock.ownership}
                  </Badge>
                </div>

                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-4xl font-black tracking-tighter italic">₹{stock.price.toLocaleString()}</p>
                    <p className={`text-sm font-black italic ${stock.changePercent >= 0 ? 'text-app-green' : 'text-app-red'}`}>
                      {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent}%
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Signal</p>
                    <Badge className={`${stock.signal === 'Buy' ? 'bg-app-green/10 text-app-green' : 'bg-app-red/10 text-app-red'} border-none uppercase text-[10px] font-black italic`}>
                      {stock.signal}
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 border-t border-border/10 pt-6">
                  <div className="text-center">
                    <p className="text-[8px] font-black text-muted-foreground uppercase mb-1">Strength</p>
                    <p className="text-lg font-black italic text-app-blue">{stock.trendScore}</p>
                  </div>
                  <div className="text-center border-x border-border/10">
                    <p className="text-[8px] font-black text-muted-foreground uppercase mb-1">Delivery</p>
                    <p className="text-lg font-black italic">{stock.deliveryPercent}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[8px] font-black text-muted-foreground uppercase mb-1">RSI</p>
                    <p className="text-lg font-black italic">{stock.rsi}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}

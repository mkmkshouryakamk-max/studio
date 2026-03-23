
"use client"

import { MOCK_STOCKS } from "@/lib/mock-data"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, TrendingUp, TrendingDown, MoreHorizontal, Trash2, Zap, ArrowUpRight } from "lucide-react"
import Link from "next/link"

export default function WatchlistPage() {
  // Simulating a filtered watchlist of institutional favorites
  const watchlist = MOCK_STOCKS.filter(s => s.trendScore > 80);

  return (
    <div className="space-y-8 pb-20 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter uppercase">Personal Radar</h1>
          <p className="text-muted-foreground mt-1 text-lg font-medium">High-Liquidity Surveillance: Tracking Institutional Accumulation</p>
        </div>
        <Badge variant="outline" className="px-6 py-2 text-sm bg-app-golden/10 text-app-golden border-app-golden/30 font-black italic uppercase">
          {watchlist.length} / 50 Terminal Slots Active
        </Badge>
      </div>

      <div className="grid gap-6">
        {watchlist.map((stock) => (
          <Card key={stock.symbol} className="bg-card/40 hover:bg-card/60 transition-all border-border/20 group rounded-[2rem] overflow-hidden">
            <CardContent className="p-0">
              <div className="flex flex-col lg:flex-row items-center p-8 gap-8">
                <div className="flex items-center gap-6 min-w-[280px]">
                  <div className="bg-app-blue/10 p-5 rounded-[1.5rem] text-app-blue group-hover:scale-110 transition-transform">
                    <Star className="w-8 h-8 fill-current" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-black italic tracking-tighter uppercase">{stock.symbol}</h3>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stock.name}</p>
                  </div>
                </div>

                <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-8 w-full border-l border-border/10 pl-8">
                  <div>
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Current</p>
                    <p className="font-black text-2xl italic tracking-tighter">₹{stock.price.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Daily Pulse</p>
                    <div className={`flex items-center gap-2 font-black text-xl italic ${stock.changePercent >= 0 ? 'text-app-green' : 'text-app-red'}`}>
                      {stock.changePercent >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                      {stock.changePercent.toFixed(2)}%
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Institutional Signal</p>
                    <Badge className={`${stock.signal === 'Buy' ? 'bg-app-green/10 text-app-green' : 'bg-app-red/10 text-app-red'} border-none font-black italic uppercase`}>
                      {stock.signal}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Volume Context</p>
                    <p className="font-black text-lg italic text-app-blue">{stock.volume}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Link href={`/stocks/${stock.symbol}`}>
                    <button className="bg-app-blue/10 hover:bg-app-blue/20 text-app-blue p-4 rounded-2xl transition-all">
                      <ArrowUpRight className="w-6 h-6" />
                    </button>
                  </Link>
                  <button className="p-4 hover:bg-app-red/10 text-muted-foreground hover:text-app-red rounded-2xl transition-colors">
                    <Trash2 className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Link href="/stocks">
        <div className="mt-12 p-16 flex flex-col items-center justify-center border-4 border-dashed border-border/10 rounded-[3rem] bg-muted/5 text-center group cursor-pointer hover:bg-muted/10 transition-all">
          <div className="bg-muted p-6 rounded-full mb-6 group-hover:scale-110 transition-transform">
            <Zap className="w-12 h-12 text-app-golden" />
          </div>
          <h3 className="text-2xl font-black italic tracking-tighter uppercase">Add Strategic Assets</h3>
          <p className="text-muted-foreground max-w-sm mt-3 mb-8 font-medium">
            Deploy institutional filters to identify high-probability setups and add them to your surveillance grid.
          </p>
          <button className="bg-app-blue hover:bg-app-blue/90 text-white font-black italic uppercase tracking-widest px-10 py-4 rounded-2xl transition-all shadow-2xl shadow-app-blue/20">
            Open Market Screener
          </button>
        </div>
      </Link>
    </div>
  )
}

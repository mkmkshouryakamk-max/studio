"use client"

import { MOCK_STOCKS } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Target, Zap, ShieldAlert, ChevronRight } from "lucide-react"

export default function SignalsPage() {
  const buySignals = MOCK_STOCKS.filter(s => s.signal === 'Buy')
  const sellSignals = MOCK_STOCKS.filter(s => s.signal === 'Sell')

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Real-time Signals</h1>
        <p className="text-muted-foreground">Consolidated institutional buy and sell alerts based on technical confluences.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Buying Signals Column */}
        <section className="space-y-6">
           <div className="bg-app-green/10 border border-app-green/20 rounded-2xl p-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-app-green flex items-center gap-2">
                  <TrendingUp className="w-6 h-6" /> BULLISH RADAR
                </h2>
                <p className="text-sm text-app-green/80">Stocks showing strong institutional long buildup.</p>
              </div>
              <Badge className="bg-app-green text-white px-4 py-1.5 text-lg font-black">{buySignals.length}</Badge>
           </div>

           <div className="space-y-4">
              {buySignals.map((stock) => (
                <Card key={stock.symbol} className="bg-card/40 border-border/20 group hover:border-app-green/40 transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 bg-app-green/10 rounded-xl flex items-center justify-center">
                            <Zap className="w-5 h-5 text-app-green" />
                         </div>
                         <div>
                            <h3 className="text-xl font-bold">{stock.symbol}</h3>
                            <p className="text-xs text-muted-foreground uppercase">{stock.sector}</p>
                         </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold">₹{stock.price}</p>
                        <p className="text-xs font-bold text-app-green flex items-center gap-1 justify-end">
                          <TrendingUp className="w-3 h-3" /> {stock.changePercent}%
                        </p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-3 p-3 bg-muted/20 rounded-xl">
                       <div className="text-center">
                          <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">RSI</p>
                          <p className="text-sm font-bold">64.2</p>
                       </div>
                       <div className="text-center border-x border-border/20">
                          <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">VWAP</p>
                          <p className="text-sm font-bold text-app-green">ABOVE</p>
                       </div>
                       <div className="text-center">
                          <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">OI CHG</p>
                          <p className="text-sm font-bold">+12%</p>
                       </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
           </div>
        </section>

        {/* Selling Signals Column */}
        <section className="space-y-6">
           <div className="bg-app-red/10 border border-app-red/20 rounded-2xl p-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-app-red flex items-center gap-2">
                  <TrendingDown className="w-6 h-6" /> BEARISH ALERTS
                </h2>
                <p className="text-sm text-app-red/80">Stocks facing heavy resistance or short buildup.</p>
              </div>
              <Badge className="bg-app-red text-white px-4 py-1.5 text-lg font-black">{sellSignals.length}</Badge>
           </div>

           <div className="space-y-4">
              {sellSignals.map((stock) => (
                <Card key={stock.symbol} className="bg-card/40 border-border/20 group hover:border-app-red/40 transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 bg-app-red/10 rounded-xl flex items-center justify-center">
                            <ShieldAlert className="w-5 h-5 text-app-red" />
                         </div>
                         <div>
                            <h3 className="text-xl font-bold">{stock.symbol}</h3>
                            <p className="text-xs text-muted-foreground uppercase">{stock.sector}</p>
                         </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold">₹{stock.price}</p>
                        <p className="text-xs font-bold text-app-red flex items-center gap-1 justify-end">
                          <TrendingDown className="w-3 h-3" /> {stock.changePercent}%
                        </p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-3 p-3 bg-muted/20 rounded-xl">
                       <div className="text-center">
                          <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">RSI</p>
                          <p className="text-sm font-bold">38.5</p>
                       </div>
                       <div className="text-center border-x border-border/20">
                          <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">VWAP</p>
                          <p className="text-sm font-bold text-app-red">BELOW</p>
                       </div>
                       <div className="text-center">
                          <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">OI CHG</p>
                          <p className="text-sm font-bold">-8%</p>
                       </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
           </div>
        </section>
      </div>
    </div>
  )
}

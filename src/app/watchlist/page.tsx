"use client"

import { MOCK_STOCKS } from "@/lib/mock-data"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, TrendingUp, TrendingDown, MoreHorizontal, Trash2 } from "lucide-react"

export default function WatchlistPage() {
  const watchlist = MOCK_STOCKS.slice(0, 5)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Personal Watchlist</h1>
          <p className="text-muted-foreground">Keep track of your favorite high-liquidity NSE stocks.</p>
        </div>
        <Badge variant="outline" className="px-4 py-1.5 text-sm bg-app-golden/10 text-app-golden border-app-golden/30">
          5 / 50 STOCKS
        </Badge>
      </div>

      <div className="grid gap-4">
        {watchlist.map((stock) => (
          <Card key={stock.symbol} className="bg-card/40 hover:bg-card/60 transition-all border-border/20 group">
            <CardContent className="p-0">
              <div className="flex flex-col md:flex-row items-center p-6 gap-6">
                <div className="flex items-center gap-4 min-w-[200px]">
                  <div className="bg-app-blue/10 p-3 rounded-xl text-app-blue group-hover:scale-110 transition-transform">
                    <Star className="w-6 h-6 fill-current" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{stock.symbol}</h3>
                    <p className="text-sm text-muted-foreground">{stock.name}</p>
                  </div>
                </div>

                <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
                  <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Price</p>
                    <p className="font-bold text-lg">₹{stock.price.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Today's Move</p>
                    <div className={`flex items-center gap-1 font-bold ${stock.change >= 0 ? 'text-app-green' : 'text-app-red'}`}>
                      {stock.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      {stock.changePercent.toFixed(2)}%
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Signal Status</p>
                    <Badge className={`${stock.signal === 'Buy' ? 'bg-app-green/10 text-app-green' : stock.signal === 'Sell' ? 'bg-app-red/10 text-app-red' : 'bg-muted text-muted-foreground'} border-none`}>
                      {stock.signal}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Vol Context</p>
                    <p className="font-medium text-muted-foreground">{stock.volume}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-app-red/10 hover:text-app-red rounded-lg transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 p-12 flex flex-col items-center justify-center border-2 border-dashed border-border/20 rounded-3xl bg-muted/10 text-center">
        <div className="bg-muted p-4 rounded-full mb-4">
          <Star className="w-10 h-10 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-bold">Add More Stocks</h3>
        <p className="text-muted-foreground max-w-sm mt-2 mb-6">
          Use the market screener to find high-probability setups and add them to your watchlist.
        </p>
        <button className="bg-app-blue hover:bg-app-blue/90 text-white font-bold px-6 py-2.5 rounded-xl transition-all shadow-lg">
          Browse Market Screener
        </button>
      </div>
    </div>
  )
}

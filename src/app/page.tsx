import { MARKET_SUMMARY, MOCK_STOCKS } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Info, ShieldAlert, BarChart, ChevronRight } from "lucide-react"
import Link from "next/link"

export default function Dashboard() {
  const buyingSignals = MOCK_STOCKS.filter(s => s.signal === 'Buy').slice(0, 4)
  const sellingSignals = MOCK_STOCKS.filter(s => s.signal === 'Sell').slice(0, 4)

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Market Dashboard</h1>
          <p className="text-muted-foreground mt-1 text-lg">Real-time signals and institutional analysis overview.</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="px-3 py-1.5 text-sm border-app-blue/20 bg-app-blue/5 text-app-blue flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-app-blue animate-pulse"></span>
            LIVE NSE DATA
          </Badge>
          <Link href="/premium">
            <button className="premium-gradient px-4 py-2 rounded-lg font-bold text-sm shadow-lg hover:opacity-90 transition-all flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" />
              GET PRO SIGNALS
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
          <Card key={i} className="bg-card/50 border-border/40 backdrop-blur-sm">
            <CardContent className="p-6">
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">{index.label}</p>
              <div className="flex items-baseline justify-between mt-2">
                <h3 className="text-3xl font-bold tabular-nums tracking-tighter">
                  ₹{index.data.value.toLocaleString()}
                </h3>
                <div className={`flex items-center gap-1 font-bold ${index.data.change >= 0 ? 'text-app-green' : 'text-app-red'}`}>
                  {index.data.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {index.data.changePercent.toFixed(2)}%
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <TrendingUp className="text-app-green w-5 h-5" />
              Strong Buy Signals
            </h2>
            <Link href="/screener" className="text-sm text-app-blue hover:underline">View all</Link>
          </div>
          <div className="grid gap-3">
            {buyingSignals.map((stock) => (
              <Card key={stock.symbol} className="bg-card/30 hover:bg-card/50 transition-colors border-border/20">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-app-green/10 p-2 rounded-lg">
                      <BarChart className="text-app-green w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-lg leading-none">{stock.symbol}</p>
                      <p className="text-sm text-muted-foreground mt-1">{stock.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">₹{stock.price.toFixed(2)}</p>
                    <p className="text-xs font-medium text-app-green">+{stock.changePercent}% Today</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <TrendingDown className="text-app-red w-5 h-5" />
              Sell Alerts
            </h2>
            <Link href="/screener" className="text-sm text-app-blue hover:underline">View all</Link>
          </div>
          <div className="grid gap-3">
            {sellingSignals.map((stock) => (
              <Card key={stock.symbol} className="bg-card/30 hover:bg-card/50 transition-colors border-border/20">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-app-red/10 p-2 rounded-lg">
                      <BarChart className="text-app-red w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-lg leading-none">{stock.symbol}</p>
                      <p className="text-sm text-muted-foreground mt-1">{stock.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">₹{stock.price.toFixed(2)}</p>
                    <p className="text-xs font-medium text-app-red">{stock.changePercent}% Today</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        <Card className="bg-app-blue/5 border-app-blue/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-app-blue">
              <Info className="w-5 h-5" />
              Market Sentiment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-6">
              <div className="relative w-24 h-24 flex items-center justify-center">
                <div className="absolute inset-0 border-8 border-app-green/20 rounded-full"></div>
                <div className="absolute inset-0 border-8 border-app-green border-t-transparent rounded-full transform rotate-45"></div>
                <span className="text-2xl font-bold text-app-green">74</span>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-app-green">EXTREME BULLISH</p>
                <p className="text-muted-foreground">Market breadth is strong with IT and Energy leading the rally.</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
               {MARKET_SUMMARY.sectors.map(s => (
                 <Badge key={s} variant="outline" className="bg-app-blue/10 border-app-blue/30 text-app-blue">{s}</Badge>
               ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-app-red/5 border-app-red/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-app-red">
              <ShieldAlert className="w-5 h-5" />
              Institutional Warnings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {MARKET_SUMMARY.warnings.map((w, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-app-red mt-2"></div>
                <p className="text-muted-foreground">{w}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

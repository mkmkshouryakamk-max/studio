
"use client"

import { TOP_PICKS } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  ShieldCheck, 
  Target, 
  Zap, 
  ArrowUpCircle,
  TrendingUp,
  Sparkles,
  ShieldAlert,
  Loader2
} from "lucide-react"
import { useState } from "react"

export default function PremiumPage() {
  const [loading, setLoading] = useState(false)

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-8 rounded-[3rem] premium-gradient text-black">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6" />
            <h1 className="text-3xl font-black uppercase tracking-tighter italic">TOP 5 HIGH-PROBABILITY PICKS</h1>
          </div>
          <p className="font-medium text-black/80 text-lg max-w-xl">
            Institutional Confluence Picks: Technical Score + Derivatives Confirmation + Risk Reward > 1:2.
          </p>
        </div>
        <Button 
          onClick={() => {
            setLoading(true);
            setTimeout(() => setLoading(false), 1500);
          }}
          disabled={loading}
          size="lg"
          className="bg-black text-white hover:bg-black/80 font-bold px-8 py-6 rounded-[2rem] h-auto shadow-2xl flex items-center gap-3"
        >
          {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />}
          REFRESH AI MODELS
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {TOP_PICKS.map((pick, idx) => (
          <Card key={pick.stockName} className="bg-card/40 border-border/20 overflow-hidden rounded-[2rem] group hover:border-app-golden/40 transition-all cursor-pointer">
            <div className="h-1.5 w-full premium-gradient"></div>
            <CardHeader className="p-6">
              <div className="flex justify-between items-center mb-2">
                <Badge className="bg-app-blue/10 text-app-blue border-none uppercase text-[8px] font-black italic">Rank #{idx + 1}</Badge>
                <div className="flex items-center gap-1 text-app-golden">
                  <Zap className="w-3 h-3 fill-current" />
                  <span className="text-[10px] font-black uppercase">{pick.confidence}%</span>
                </div>
              </div>
              <h3 className="text-xl font-black italic tracking-tighter">{pick.stockName}</h3>
              <p className={`text-[10px] font-black uppercase italic ${pick.direction === 'Bullish' ? 'text-app-green' : 'text-app-red'}`}>
                {pick.direction} BIAS
              </p>
            </CardHeader>
            <CardContent className="px-6 pb-6 space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] font-bold text-muted-foreground uppercase">
                  <span>Entry Zone</span>
                  <span className="text-app-blue">₹{pick.entry}</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-bold text-muted-foreground uppercase">
                  <span>Exit Target</span>
                  <span className="text-app-green">₹{pick.target}</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-bold text-muted-foreground uppercase">
                  <span>Stop Loss</span>
                  <span className="text-app-red">₹{pick.sl}</span>
                </div>
              </div>

              <div className="p-3 bg-app-golden/5 border border-app-golden/20 rounded-2xl">
                <p className="text-[8px] font-black text-app-golden uppercase mb-1">Strategy</p>
                <p className="text-xs font-black italic leading-tight">{pick.strategy}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
        <Card className="bg-app-blue/5 border-app-blue/30 backdrop-blur-md rounded-[2.5rem] overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-app-blue font-black italic uppercase tracking-tight">
              <ShieldAlert className="w-5 h-5" />
              Institutional Exit Logic
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-app-blue/10 border border-app-blue/10 rounded-2xl">
              <p className="text-sm font-bold">Partial Booking Strategy</p>
              <p className="text-xs text-muted-foreground mt-1 font-medium italic">Book 50% profits at Target 1, trail SL to Entry for remaining quantity.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

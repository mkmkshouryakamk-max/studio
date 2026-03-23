"use client"

import { useState } from "react"
import { analyzeBullishTrades, Top5BullishTradesOutput } from "@/ai/flows/top-5-bullish-trades-analysis"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  ShieldCheck, 
  Sparkles, 
  Loader2, 
  ArrowUpCircle, 
  Target, 
  ShieldAlert, 
  TrendingUp, 
  BarChart4,
  CheckCircle,
  Zap
} from "lucide-react"

export default function PremiumAnalystPage() {
  const [loading, setLoading] = useState(false)
  const [analysis, setAnalysis] = useState<Top5BullishTradesOutput | null>(null)

  const handleAnalysis = async () => {
    setLoading(true)
    try {
      const result = await analyzeBullishTrades({ 
        marketContext: "Analyze current Indian market trends for safest high-probability bullish opportunities in F&O." 
      })
      setAnalysis(result)
    } catch (error) {
      console.error("Analysis failed", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-8 rounded-3xl premium-gradient text-black">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6" />
            <h1 className="text-3xl font-black uppercase tracking-tighter italic">INSTITUTIONAL AI ANALYST</h1>
          </div>
          <p className="font-medium text-black/80 text-lg max-w-xl">
            SMC + ICT + Institutional Data integration for the top 5 high-probability bullish setups today.
          </p>
        </div>
        <Button 
          onClick={handleAnalysis} 
          disabled={loading}
          size="lg"
          className="bg-black text-white hover:bg-black/80 font-bold px-8 py-6 rounded-2xl h-auto shadow-2xl flex items-center gap-3"
        >
          {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />}
          {loading ? "ANALYZING MARKET..." : "GENERATE TODAY'S TOP 5"}
        </Button>
      </div>

      {!analysis && !loading && (
        <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-border/40 rounded-3xl bg-card/20">
          <Zap className="w-16 h-16 text-app-golden/20 mb-4" />
          <h2 className="text-2xl font-bold">Ready for Institutional Intelligence?</h2>
          <p className="text-muted-foreground max-w-md mt-2">
            Our AI scans 200+ NSE F&O stocks using strict SMC and ICT filtering to find the SAFEST trades.
          </p>
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="h-64 bg-card/40 rounded-2xl border border-border/20"></div>
          ))}
        </div>
      )}

      {analysis && (
        <div className="space-y-8 animate-in fade-in duration-700">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-2 bg-app-blue/5 border-app-blue/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl flex items-center gap-2">
                    <TrendingUp className="text-app-blue" />
                    Market Sentiment: <span className="text-app-blue font-black">{analysis.summary.marketSentiment}</span>
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  {analysis.summary.strongSectors.map(s => (
                    <Badge key={s} className="bg-app-blue text-white px-3 py-1">{s}</Badge>
                  ))}
                </div>
                <div className="p-4 bg-app-red/10 border border-app-red/20 rounded-xl space-y-2">
                  <h4 className="text-app-red font-bold flex items-center gap-2 text-sm uppercase">
                    <ShieldAlert className="w-4 h-4" /> Risk Warnings
                  </h4>
                  <ul className="grid gap-1">
                    {analysis.summary.riskWarnings.map((w, i) => (
                      <li key={i} className="text-sm text-muted-foreground">• {w}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-app-golden/5 border-app-golden/30">
              <CardHeader>
                <CardTitle className="text-app-golden flex items-center gap-2">
                  <Sparkles className="w-5 h-5" /> Best Trade Identification
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center text-center py-6">
                <div className="text-4xl font-black italic tracking-tighter text-app-golden mb-2">
                  {analysis.summary.bestTrade}
                </div>
                <p className="text-sm text-muted-foreground">Highest confluence setup identified with the most favorable risk-reward ratio.</p>
              </CardContent>
            </Card>
          </div>

          <h2 className="text-2xl font-bold border-l-4 border-app-blue pl-4">The Top 5 High-Probability Setup</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {analysis.topTrades.map((trade, idx) => (
              <Card key={trade.stockName} className="group overflow-hidden border-border/20 bg-card/40 hover:border-app-blue/40 transition-all duration-300">
                <div className="premium-gradient p-1"></div>
                <CardHeader className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-app-blue/10 text-app-blue border-none uppercase text-[10px] font-bold">
                      {trade.tradeType}
                    </Badge>
                    <div className="flex items-center gap-1 text-app-golden">
                      <Zap className="w-3 h-3 fill-current" />
                      <span className="text-xs font-bold uppercase">{trade.probability}</span>
                    </div>
                  </div>
                  <CardTitle className="text-2xl font-black italic flex items-center justify-between">
                    {trade.stockName}
                    <span className="text-lg font-medium text-muted-foreground not-italic">₹{trade.currentPrice}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-6 pb-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-muted/30 p-3 rounded-xl">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Entry Zone</p>
                      <p className="font-bold text-app-green">{trade.entryZone}</p>
                    </div>
                    <div className="bg-muted/30 p-3 rounded-xl">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Stop Loss</p>
                      <p className="font-bold text-app-red">{trade.stopLoss}</p>
                    </div>
                  </div>

                  <div className="space-y-2 p-4 bg-app-blue/5 rounded-xl border border-app-blue/10">
                    <p className="text-xs font-bold uppercase text-app-blue flex items-center gap-2">
                      <Target className="w-3 h-3" /> Profit Targets
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="text-center p-1 border-r border-border/20">
                        <p className="text-[10px] text-muted-foreground">T1</p>
                        <p className="font-bold text-sm tracking-tight">{trade.targets.target1}</p>
                      </div>
                      <div className="text-center p-1 border-r border-border/20">
                        <p className="text-[10px] text-muted-foreground">T2</p>
                        <p className="font-bold text-sm tracking-tight">{trade.targets.target2}</p>
                      </div>
                      <div className="text-center p-1">
                        <p className="text-[10px] text-muted-foreground">T3</p>
                        <p className="font-bold text-sm tracking-tight">{trade.targets.target3}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                     <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-muted-foreground">Institutional Rating</span>
                        <span className="text-app-golden font-black">{trade.rating}/10</span>
                     </div>
                     <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-app-golden" style={{ width: `${trade.rating * 10}%` }}></div>
                     </div>
                  </div>

                  <div className="pt-4 border-t border-border/10">
                     <p className="text-[10px] font-bold uppercase text-muted-foreground mb-2 flex items-center gap-1">
                       <CheckCircle className="w-3 h-3 text-app-green" /> Confluence Reasoning
                     </p>
                     <p className="text-xs text-muted-foreground leading-relaxed italic">
                       "{trade.reason.smartMoneyConfirmation}"
                     </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}


"use client"

import { INDICES } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  ShieldAlert, 
  Zap,
  Activity,
  LineChart
} from "lucide-react"

export default function IndicesPage() {
  return (
    <div className="space-y-8 pb-20">
      <header>
        <h1 className="text-4xl font-black italic tracking-tighter">INDEX ANALYSIS</h1>
        <p className="text-muted-foreground mt-1 text-lg font-medium">Institutional Index Pulse: Trend Direction | PCR Confluence | S/R Mapping</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {INDICES.map((idx) => (
          <Card key={idx.name} className="bg-card/40 border-border/20 overflow-hidden rounded-[2.5rem] group hover:border-app-blue/40 transition-all">
            <div className={`h-2 w-full ${idx.signal === 'Bullish' ? 'bg-app-green' : 'bg-app-red'}`}></div>
            <CardHeader className="p-8">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-app-blue/10 rounded-2xl">
                    <LineChart className="w-6 h-6 text-app-blue" />
                  </div>
                  <h2 className="text-3xl font-black italic tracking-tighter">{idx.name}</h2>
                </div>
                <Badge className={`${idx.signal === 'Bullish' ? 'bg-app-green/20 text-app-green' : 'bg-app-red/20 text-app-red'} border-none text-[10px] font-black uppercase italic px-3 py-1`}>
                  {idx.signal}
                </Badge>
              </div>
              <div className="space-y-2">
                <p className="text-5xl font-black tracking-tighter italic">₹{idx.value.toLocaleString()}</p>
                <div className={`flex items-center gap-2 font-black ${idx.change >= 0 ? 'text-app-green' : 'text-app-red'}`}>
                  {idx.change >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                  {idx.changePercent.toFixed(2)}%
                </div>
              </div>
            </CardHeader>
            <CardContent className="px-8 pb-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-muted/20 rounded-3xl border border-border/10">
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Key Support</p>
                  <p className="text-xl font-black italic tracking-tighter text-app-green">₹{idx.support}</p>
                </div>
                <div className="p-4 bg-muted/20 rounded-3xl border border-border/10">
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Key Resistance</p>
                  <p className="text-xl font-black italic tracking-tighter text-app-red">₹{idx.resistance}</p>
                </div>
              </div>

              <div className="p-6 bg-app-blue/5 border border-app-blue/10 rounded-3xl space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-muted-foreground uppercase">Options PCR</span>
                  <span className="text-lg font-black text-app-blue">{idx.pcr}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-muted-foreground uppercase">Smart Signal</span>
                  <span className={`text-sm font-black italic ${idx.signal === 'Bullish' ? 'text-app-green' : 'text-app-red'}`}>{idx.signal} CONFLUENCE</span>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs font-bold text-muted-foreground italic leading-relaxed">
                <Zap className="w-4 h-4 text-app-golden shrink-0" />
                "Institutional activity suggests {idx.signal === 'Bullish' ? 'long accumulation' : 'profit booking'} near {idx.resistance}."
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

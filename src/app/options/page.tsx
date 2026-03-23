"use client"

import { NIFTY_OPTION_CHAIN, MARKET_SUMMARY } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { SignalHigh, TrendingUp, TrendingDown, Clock, Info } from "lucide-react"

export default function OptionChainPage() {
  const spotPrice = MARKET_SUMMARY.nifty50.value

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter">OPTIONS TERMINAL</h1>
          <p className="text-muted-foreground mt-1 text-lg font-medium">NIFTY 50 Live Institutional Option Chain</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="px-3 py-1.5 text-sm border-app-blue/20 bg-app-blue/5 text-app-blue flex items-center gap-2 font-bold">
            <Clock className="w-3 h-3 animate-pulse" />
            LIVE TICK: ₹{spotPrice.toLocaleString()}
          </Badge>
        </div>
      </div>

      <Card className="bg-card/40 border-border/20 overflow-hidden rounded-3xl">
        <CardHeader className="bg-muted/10 border-b border-border/10 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="text-center">
                <p className="text-[10px] font-black text-muted-foreground uppercase">PCR (Volume)</p>
                <p className="text-lg font-black text-app-blue">1.12</p>
              </div>
              <div className="text-center border-l border-border/20 pl-8">
                <p className="text-[10px] font-black text-muted-foreground uppercase">Max Pain</p>
                <p className="text-lg font-black text-app-red">22150</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase">
              <Info className="w-3 h-3" />
              Institutional Expiry: 28 MAR 2024
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-muted/20">
                <TableRow className="hover:bg-transparent border-border/20">
                  <TableHead colSpan={4} className="text-center text-app-blue font-black border-r border-border/20 uppercase tracking-widest text-[10px]">CALLS (Bulls)</TableHead>
                  <TableHead className="text-center font-black bg-app-dark/50">STRIKE</TableHead>
                  <TableHead colSpan={4} className="text-center text-app-red font-black border-l border-border/20 uppercase tracking-widest text-[10px]">PUTS (Bears)</TableHead>
                </TableRow>
                <TableRow className="text-[10px] font-black border-border/10 uppercase">
                  <TableHead className="text-right">OI (Chg)</TableHead>
                  <TableHead className="text-right">Vol</TableHead>
                  <TableHead className="text-right">IV</TableHead>
                  <TableHead className="text-right border-r border-border/20">LTP</TableHead>
                  <TableHead className="text-center bg-app-dark/30">Price</TableHead>
                  <TableHead className="text-left border-l border-border/20">LTP</TableHead>
                  <TableHead className="text-left">IV</TableHead>
                  <TableHead className="text-left">Vol</TableHead>
                  <TableHead className="text-left">OI (Chg)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {NIFTY_OPTION_CHAIN.map((strike) => {
                  const isCallITM = spotPrice > strike.strikePrice;
                  const isPutITM = spotPrice < strike.strikePrice;
                  return (
                    <TableRow key={strike.strikePrice} className="hover:bg-muted/5 border-border/10 text-[11px] tabular-nums font-bold">
                      {/* CALLS */}
                      <TableCell className={`text-right ${isCallITM ? 'bg-app-blue/5' : ''}`}>
                        <div className="text-foreground">{strike.call.oi}</div>
                        <div className="text-[9px] text-app-green">+{strike.call.oiChg}</div>
                      </TableCell>
                      <TableCell className={`text-right ${isCallITM ? 'bg-app-blue/5' : ''} text-muted-foreground`}>{strike.call.vol}</TableCell>
                      <TableCell className={`text-right ${isCallITM ? 'bg-app-blue/5' : ''} text-muted-foreground`}>{strike.call.iv.toFixed(1)}</TableCell>
                      <TableCell className={`text-right font-black border-r border-border/20 ${isCallITM ? 'bg-app-blue/5' : ''}`}>
                        ₹{strike.call.ltp.toFixed(2)}
                      </TableCell>

                      {/* STRIKE */}
                      <TableCell className="text-center bg-muted/20 font-black text-sm italic py-4">
                        {strike.strikePrice}
                      </TableCell>

                      {/* PUTS */}
                      <TableCell className={`text-left font-black border-l border-border/20 ${isPutITM ? 'bg-app-red/5' : ''}`}>
                        ₹{strike.put.ltp.toFixed(2)}
                      </TableCell>
                      <TableCell className={`text-left ${isPutITM ? 'bg-app-red/5' : ''} text-muted-foreground`}>{strike.put.iv.toFixed(1)}</TableCell>
                      <TableCell className={`text-left ${isPutITM ? 'bg-app-red/5' : ''} text-muted-foreground`}>{strike.put.vol}</TableCell>
                      <TableCell className={`text-left ${isPutITM ? 'bg-app-red/5' : ''}`}>
                        <div className="text-foreground">{strike.put.oi}</div>
                        <div className="text-[9px] text-app-green">+{strike.put.oiChg}</div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-app-blue/5 border-app-blue/20 p-6 rounded-3xl">
          <h3 className="text-app-blue font-black italic flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5" /> Call Writing Sentiment
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Institutional call writing is observed at <span className="text-foreground font-bold">22300</span> strike, creating a temporary resistance zone. Long unwinding suspected in deep ITM calls.
          </p>
        </Card>
        <Card className="bg-app-red/5 border-app-red/20 p-6 rounded-3xl">
          <h3 className="text-app-red font-black italic flex items-center gap-2 mb-4">
            <TrendingDown className="w-5 h-5" /> Put Writing Strength
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Aggressive put writing at <span className="text-foreground font-bold">22000</span> provides a strong psychological demand floor. PCR reflects an overall bullish institutional bias.
          </p>
        </Card>
      </div>
    </div>
  )
}

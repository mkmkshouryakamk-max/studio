
"use client"

import { useState, useMemo } from "react"
import { INDICES, getFocusedOptionChain } from "@/lib/mock-data"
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
import { Info, Target, Zap, TrendingUp, Layers } from "lucide-react"

export default function OptionsPage() {
  const [selectedIndex, setSelectedIndex] = useState(INDICES[0])
  
  // Memoize the expensive option chain generation
  const chain = useMemo(() => getFocusedOptionChain(selectedIndex.value), [selectedIndex.value]);

  return (
    <div className="space-y-8 pb-20 transform-gpu animate-in fade-in duration-300">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter">FOCUSED OPTIONS ENGINE</h1>
          <p className="text-muted-foreground mt-1 text-lg font-medium">Smart Strike Analysis: ATM +/- 5 | High OI Zones | Buildup Signals</p>
        </div>
        <div className="flex items-center gap-2 p-1 bg-muted/20 border border-border/20 rounded-2xl">
          {INDICES.map(idx => (
            <button
              key={idx.name}
              onClick={() => setSelectedIndex(idx)}
              className={`px-4 py-2 rounded-xl text-xs font-black tracking-widest uppercase transition-all ${selectedIndex.name === idx.name ? 'bg-app-blue text-white shadow-lg scale-105' : 'text-muted-foreground hover:text-foreground hover:bg-muted/10'}`}
            >
              {idx.name}
            </button>
          ))}
        </div>
      </header>

      {/* Snapshot Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-app-blue/5 border-app-blue/20 p-6 rounded-3xl transform-gpu">
          <p className="text-[10px] font-black text-muted-foreground uppercase mb-1">ATM Strike</p>
          <p className="text-2xl font-black italic tracking-tighter">{Math.round(selectedIndex.value / 50) * 50}</p>
        </Card>
        <Card className="bg-app-blue/5 border-app-blue/20 p-6 rounded-3xl transform-gpu">
          <p className="text-[10px] font-black text-muted-foreground uppercase mb-1">PCR (Volume)</p>
          <p className="text-2xl font-black italic tracking-tighter text-app-blue">{selectedIndex.pcr}</p>
        </Card>
        <Card className="bg-app-blue/5 border-app-blue/20 p-6 rounded-3xl transform-gpu">
          <p className="text-[10px] font-black text-muted-foreground uppercase mb-1">Max Pain</p>
          <p className="text-2xl font-black italic tracking-tighter text-app-red">{Math.round(selectedIndex.value / 100) * 100 - 50}</p>
        </Card>
        <Card className="bg-app-green/5 border-app-green/20 p-6 rounded-3xl transform-gpu">
          <p className="text-[10px] font-black text-muted-foreground uppercase mb-1">Institutional Signal</p>
          <p className="text-2xl font-black italic tracking-tighter text-app-green">LONG BUILDUP</p>
        </Card>
      </div>

      <Card className="bg-card/40 border-border/20 overflow-hidden rounded-3xl transform-gpu">
        <CardHeader className="bg-muted/10 border-b border-border/10 p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black italic uppercase flex items-center gap-2">
              <Layers className="w-4 h-4 text-app-blue" />
              Focused Strike Terminal (ATM Context)
            </h3>
            <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase">
              <Info className="w-3 h-3" />
              Expiry: 28 MAR 2024
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto custom-scrollbar">
            <Table>
              <TableHeader className="bg-muted/20">
                <TableRow className="hover:bg-transparent border-border/20">
                  <TableHead colSpan={2} className="text-center text-app-blue font-black border-r border-border/20 uppercase tracking-widest text-[10px]">CALLS (Resistance)</TableHead>
                  <TableHead className="text-center font-black bg-app-dark/50 italic">STRIKE</TableHead>
                  <TableHead colSpan={2} className="text-center text-app-red font-black border-l border-border/20 uppercase tracking-widest text-[10px]">PUTS (Support)</TableHead>
                </TableRow>
                <TableRow className="text-[10px] font-black border-border/10 uppercase">
                  <TableHead className="text-right">OI (Chg)</TableHead>
                  <TableHead className="text-right border-r border-border/20">LTP</TableHead>
                  <TableHead className="text-center bg-app-dark/30">Price</TableHead>
                  <TableHead className="text-left border-l border-border/20">LTP</TableHead>
                  <TableHead className="text-left">OI (Chg)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {chain.map((strike) => {
                  const isCallITM = selectedIndex.value > strike.strike;
                  const isPutITM = selectedIndex.value < strike.strike;
                  const isATM = Math.abs(selectedIndex.value - strike.strike) < 25;
                  
                  return (
                    <TableRow key={strike.strike} className={`hover:bg-muted/5 border-border/10 text-[11px] tabular-nums font-bold ${isATM ? 'bg-app-blue/5' : ''}`}>
                      <TableCell className={`text-right ${isCallITM ? 'bg-app-blue/5' : ''}`}>
                        <div className="text-foreground">{strike.callOi.toFixed(1)}L</div>
                        <div className="text-[9px] text-app-green">+{strike.callOiChg.toFixed(1)}L</div>
                      </TableCell>
                      <TableCell className={`text-right font-black border-r border-border/20 ${isCallITM ? 'bg-app-blue/5' : ''}`}>
                        ₹{strike.ltp.toFixed(2)}
                      </TableCell>

                      <TableCell className={`text-center font-black text-sm italic py-4 ${isATM ? 'text-app-blue' : ''}`}>
                        {strike.strike}
                      </TableCell>

                      <TableCell className={`text-left font-black border-l border-border/20 ${isPutITM ? 'bg-app-red/5' : ''}`}>
                        ₹{strike.ltp.toFixed(2)}
                      </TableCell>
                      <TableCell className={`text-left ${isPutITM ? 'bg-app-red/5' : ''}`}>
                        <div className="text-foreground">{strike.putOi.toFixed(1)}L</div>
                        <div className="text-[9px] text-app-green">+{strike.putOiChg.toFixed(1)}L</div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

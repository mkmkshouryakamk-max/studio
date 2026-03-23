
"use client"

import { MARKET_HISTORY } from "@/lib/mock-data"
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
import { History, TrendingUp, TrendingDown, Calendar, Activity } from "lucide-react"

export default function HistoryPage() {
  return (
    <div className="space-y-8 pb-20 animate-in fade-in duration-500">
      <header>
        <h1 className="text-4xl font-black italic tracking-tighter uppercase">Market Archives</h1>
        <p className="text-muted-foreground mt-1 text-lg font-medium">Historical Institutional Flux: Previous Session Data & FII/DII Footprints</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-app-blue/5 border-app-blue/20 rounded-3xl p-6">
          <p className="text-[10px] font-black text-muted-foreground uppercase mb-1">Last Session Nifty</p>
          <div className="flex items-center gap-2">
            <h3 className="text-3xl font-black tracking-tighter italic">₹22,123.40</h3>
            <TrendingUp className="w-5 h-5 text-app-green" />
          </div>
        </Card>
        <Card className="bg-app-blue/5 border-app-blue/20 rounded-3xl p-6">
          <p className="text-[10px] font-black text-muted-foreground uppercase mb-1">Weekly FII Net</p>
          <div className="flex items-center gap-2">
            <h3 className="text-3xl font-black tracking-tighter italic text-app-green">₹14,500 Cr</h3>
          </div>
        </Card>
        <Card className="bg-app-blue/5 border-app-blue/20 rounded-3xl p-6">
          <p className="text-[10px] font-black text-muted-foreground uppercase mb-1">Avg. Monthly VIX</p>
          <h3 className="text-3xl font-black tracking-tighter italic text-app-red">14.2</h3>
        </Card>
      </div>

      <Card className="bg-card/40 border-border/20 rounded-3xl overflow-hidden">
        <CardHeader className="bg-muted/10 border-b border-border/10 p-6">
          <CardTitle className="text-sm font-black italic flex items-center gap-2 uppercase">
            <History className="w-4 h-4 text-app-blue" />
            Previous Session Terminal Log
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/20">
              <TableRow className="border-border/10">
                <TableHead className="font-black uppercase text-[10px]">Date</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-right">Nifty Close</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-right">Bank Nifty</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-right">FII Activity</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-right">DII Activity</TableHead>
                <TableHead className="font-black uppercase text-[10px]">Top Sector</TableHead>
                <TableHead className="font-black uppercase text-[10px]">Sentiment</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MARKET_HISTORY.map((item) => (
                <TableRow key={item.date} className="hover:bg-muted/5 border-border/10 text-xs tabular-nums font-bold">
                  <TableCell className="flex items-center gap-2 py-5">
                    <Calendar className="w-3 h-3 text-muted-foreground" />
                    {item.date}
                  </TableCell>
                  <TableCell className="text-right">₹{item.niftyClose.toLocaleString()}</TableCell>
                  <TableCell className="text-right">₹{item.bankNiftyClose.toLocaleString()}</TableCell>
                  <TableCell className={`text-right ${item.fiiActivity > 0 ? 'text-app-green' : 'text-app-red'}`}>
                    {item.fiiActivity > 0 ? '+' : ''}{item.fiiActivity} Cr
                  </TableCell>
                  <TableCell className={`text-right ${item.diiActivity > 0 ? 'text-app-green' : 'text-app-red'}`}>
                    {item.diiActivity > 0 ? '+' : ''}{item.diiActivity} Cr
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-[9px] font-black uppercase border-app-blue/20 bg-app-blue/5 text-app-blue">
                      {item.topSector}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className={`italic ${item.sentiment === 'Bullish' ? 'text-app-green' : item.sentiment === 'Bearish' ? 'text-app-red' : 'text-muted-foreground'}`}>
                      {item.sentiment}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

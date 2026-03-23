
"use client"

import { TOP_PICKS, MOCK_STOCKS, PERFORMANCE_CHART_DATA } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  ShieldCheck, 
  Zap, 
  Sparkles,
  ShieldAlert,
  Loader2,
  Scale,
  BarChart4,
  LineChart as LineChartIcon,
  TrendingUp,
  CheckCircle2,
  Lock,
  ArrowRight,
  QrCode,
  Copy,
  Wallet
} from "lucide-react"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent 
} from "@/components/ui/chart"
import { 
  Line, 
  LineChart, 
  XAxis, 
  YAxis, 
  CartesianGrid 
} from "recharts"
import { useState, useMemo } from "react"
import { useToast } from "@/hooks/use-toast"

export default function PremiumPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [showPlans, setShowPlans] = useState(false)
  const [showPayment, setShowPayment] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<{name: string, price: string} | null>(null)

  const upiId = "yourname@upi" // Replace with your actual UPI ID

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId)
    toast({
      title: "UPI ID Copied",
      description: "You can now paste it into your payment app.",
    })
  }

  // Join Top Picks with full Stock data for comparison
  const comparedStocks = useMemo(() => {
    return TOP_PICKS.map(pick => {
      const fullData = MOCK_STOCKS.find(s => s.symbol === pick.stockName) || MOCK_STOCKS[0];
      return { ...pick, ...fullData };
    });
  }, []);

  const chartConfig = {
    HAL: { label: "HAL", color: "#3d95ff" },
    SBIN: { label: "SBIN", color: "#2ed92e" },
    RELIANCE: { label: "RELIANCE", color: "#f2cd0d" },
    TCS: { label: "TCS", color: "#e54c4c" },
    COALINDIA: { label: "COALINDIA", color: "#2eb2cd" },
  }

  const subscriptionPlans = [
    {
      name: "Pro Premium",
      price: "₹500",
      period: "Monthly",
      badge: "Institutional Level",
      color: "bg-app-golden",
      textColor: "text-black",
      features: [
        "AI-Powered Institutional Analyst Tool",
        "Top 5 Safest High-Probability Trades",
        "Full SMC & ICT Institutional Analysis",
        "Real-time FII/DII Net Footprints",
        "Advanced Options Buildup Signals",
        "Personalized Surveillance Radar",
        "Priority Alpha Signal Notifications"
      ],
      cta: "Upgrade to Pro Premium",
      active: false
    },
    {
      name: "Pro",
      price: "₹250",
      period: "Monthly",
      badge: "Technical Core",
      color: "bg-app-blue",
      textColor: "text-white",
      features: [
        "Pro Stock Analysis Snapshots",
        "Technical Confluence Matrix",
        "Basic Derivatives Data (OI/PCR)",
        "Daily Market Sentiment Logs",
        "Standard Screener Filters",
        "Email Alert Summaries"
      ],
      cta: "Upgrade to Pro",
      active: false
    }
  ]

  const initiatePayment = (plan: {name: string, price: string}) => {
    setSelectedPlan(plan)
    setShowPayment(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="space-y-8 pb-20 animate-in fade-in duration-500">
      {/* Header & Pricing Toggle */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-8 rounded-[3rem] premium-gradient text-black">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6" />
            <h1 className="text-3xl font-black uppercase tracking-tighter italic">TOP 5 HIGH-PROBABILITY PICKS</h1>
          </div>
          <p className="font-medium text-black/80 text-lg max-w-xl">
            Institutional Confluence Picks: Technical Score + Derivatives Confirmation + Risk Reward &gt; 1:2.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Button 
            onClick={() => setShowPlans(!showPlans)}
            variant="ghost"
            className="bg-black/10 hover:bg-black/20 text-black font-black italic uppercase tracking-tighter rounded-2xl px-6"
          >
            {showPlans ? "Hide Subscription Plans" : "View Institutional Plans"}
          </Button>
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
      </div>

      {/* UPI Payment Modal/Section */}
      {showPayment && selectedPlan && (
        <Card className="bg-app-dark border-app-golden/40 rounded-[3rem] overflow-hidden transform-gpu animate-in zoom-in-95 duration-500 shadow-2xl shadow-app-golden/10 max-w-2xl mx-auto">
          <div className="h-3 w-full bg-app-golden"></div>
          <CardHeader className="p-10 text-center">
            <div className="bg-app-golden/20 w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <Wallet className="w-8 h-8 text-app-golden" />
            </div>
            <CardTitle className="text-3xl font-black italic tracking-tighter uppercase mb-2">Secure Payment Terminal</CardTitle>
            <p className="text-muted-foreground font-medium">You are subscribing to <span className="text-app-golden font-black">{selectedPlan.name}</span> for <span className="text-white font-black">{selectedPlan.price}</span></p>
          </CardHeader>
          <CardContent className="p-10 pt-0 space-y-8 text-center">
            <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 space-y-6">
              <div className="flex flex-col items-center gap-4">
                <div className="bg-white p-4 rounded-3xl">
                  {/* QR Code Placeholder */}
                  <div className="w-48 h-48 bg-muted/20 flex flex-col items-center justify-center border-2 border-dashed border-muted">
                    <QrCode className="w-12 h-12 text-muted mb-2" />
                    <span className="text-[10px] font-black uppercase text-muted">Scan to Pay</span>
                  </div>
                </div>
                <div className="space-y-2 w-full">
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Merchant UPI ID</p>
                  <div className="flex items-center justify-between bg-black/40 border border-white/10 rounded-2xl p-4">
                    <code className="text-app-golden font-black italic">{upiId}</code>
                    <Button variant="ghost" size="icon" onClick={handleCopyUpi} className="hover:bg-app-golden/20 text-app-golden">
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground font-medium italic">
                *After payment, please send the transaction screenshot to our Instagram or Blog for instant activation.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Button 
                onClick={() => setShowPayment(false)}
                className="w-full h-14 rounded-2xl bg-app-golden text-black font-black italic uppercase tracking-tighter hover:bg-app-golden/90"
              >
                Payment Completed
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => setShowPayment(false)}
                className="text-muted-foreground font-bold hover:text-white"
              >
                Cancel Transaction
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Subscription Tiers UI */}
      {showPlans && !showPayment && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in slide-in-from-top-4 duration-500">
          {subscriptionPlans.map((plan) => (
            <Card key={plan.name} className={`bg-card/40 border-border/20 rounded-[3rem] overflow-hidden transform-gpu transition-all hover:scale-[1.02] ${plan.active ? 'ring-2 ring-app-golden' : ''}`}>
              <div className={`h-3 w-full ${plan.color}`}></div>
              <CardHeader className="p-10 pb-6 text-center">
                <Badge className={`${plan.color} ${plan.textColor} font-black italic uppercase text-[10px] px-4 py-1.5 rounded-full mb-4 mx-auto w-fit`}>
                  {plan.badge}
                </Badge>
                <CardTitle className="text-4xl font-black italic tracking-tighter uppercase mb-2">{plan.name}</CardTitle>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-black tracking-tighter italic">{plan.price}</span>
                  <span className="text-muted-foreground font-bold uppercase text-xs">/ {plan.period}</span>
                </div>
              </CardHeader>
              <CardContent className="p-10 pt-0 space-y-8">
                <div className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-4 group">
                      <div className={`p-1 rounded-full ${plan.color} ${plan.textColor} opacity-80 group-hover:opacity-100 transition-opacity`}>
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-bold text-muted-foreground group-hover:text-foreground transition-colors">{feature}</span>
                    </div>
                  ))}
                </div>
                <Button 
                  onClick={() => initiatePayment(plan)}
                  className={`w-full h-16 rounded-3xl font-black italic uppercase text-lg tracking-tighter shadow-2xl transition-all ${plan.active ? 'bg-app-golden text-black hover:bg-app-golden/90' : 'bg-app-blue text-white hover:bg-app-blue/90'}`}
                >
                  {plan.active ? <ShieldCheck className="w-6 h-6 mr-2" /> : <Zap className="w-6 h-6 mr-2" />}
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Relative Performance Chart */}
      <Card className="bg-card/40 border-border/20 rounded-[2.5rem] overflow-hidden transform-gpu">
        <CardHeader className="bg-muted/10 border-b border-border/10 p-8">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-app-golden/20 rounded-2xl">
              <LineChartIcon className="w-6 h-6 text-app-golden" />
            </div>
            <div>
              <CardTitle className="text-xl font-black italic tracking-tighter uppercase">Relative Performance Matrix</CardTitle>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">30-Day Normalized Institutional Pulse (Base 100)</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-8">
          <div className="h-[400px] w-full">
            <ChartContainer config={chartConfig} className="h-full w-full">
              <LineChart data={PERFORMANCE_CHART_DATA} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#888' }}
                  interval={5}
                />
                <YAxis 
                  hide={true} 
                  domain={['dataMin - 5', 'dataMax + 5']} 
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="HAL" stroke={chartConfig.HAL.color} strokeWidth={3} dot={false} animationDuration={1500} />
                <Line type="monotone" dataKey="SBIN" stroke={chartConfig.SBIN.color} strokeWidth={3} dot={false} animationDuration={1500} />
                <Line type="monotone" dataKey="RELIANCE" stroke={chartConfig.RELIANCE.color} strokeWidth={3} dot={false} animationDuration={1500} />
                <Line type="monotone" dataKey="TCS" stroke={chartConfig.TCS.color} strokeWidth={3} dot={false} animationDuration={1500} />
                <Line type="monotone" dataKey="COALINDIA" stroke={chartConfig.COALINDIA.color} strokeWidth={3} dot={false} animationDuration={1500} />
              </LineChart>
            </ChartContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            {Object.entries(chartConfig).map(([key, config]) => (
              <div key={key} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: config.color }}></div>
                <span className="text-[10px] font-black uppercase italic text-muted-foreground">{key}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Comparison Terminal - Pro Exclusive */}
      <Card className="bg-card/40 border-border/20 rounded-[2.5rem] overflow-hidden transform-gpu">
        <CardHeader className="bg-app-blue/5 border-b border-border/10 p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-app-blue/20 rounded-2xl">
                <Scale className="w-6 h-6 text-app-blue" />
              </div>
              <div>
                <CardTitle className="text-xl font-black italic tracking-tighter uppercase">Institutional Comparison Terminal</CardTitle>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Multi-Vector Strategic Benchmarking</p>
              </div>
            </div>
            <Badge className="bg-app-golden text-black font-black italic px-4 py-1 uppercase text-[10px] rounded-full">
              Pro Premium Feature
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto custom-scrollbar">
            <Table>
              <TableHeader className="bg-muted/10">
                <TableRow className="border-border/10">
                  <TableHead className="font-black uppercase text-[10px] py-6 px-8">Stock Asset</TableHead>
                  <TableHead className="font-black uppercase text-[10px] text-center">Trend Strength</TableHead>
                  <TableHead className="font-black uppercase text-[10px] text-center">RSI Momentum</TableHead>
                  <TableHead className="font-black uppercase text-[10px] text-center">Delivery %</TableHead>
                  <TableHead className="font-black uppercase text-[10px] text-center">PCR Signal</TableHead>
                  <TableHead className="font-black uppercase text-[10px] text-center">Strategy Bias</TableHead>
                  <TableHead className="font-black uppercase text-[10px] text-right px-8">Conviction</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparedStocks.map((stock, idx) => (
                  <TableRow key={stock.symbol} className="hover:bg-app-blue/5 border-border/10 group transition-colors">
                    <TableCell className="py-6 px-8">
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-black text-muted-foreground w-4">0{idx + 1}</span>
                        <div>
                          <p className="font-black text-base italic tracking-tighter">{stock.symbol}</p>
                          <p className="text-[10px] font-bold text-muted-foreground uppercase">{stock.sector}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="inline-flex flex-col items-center">
                        <span className="text-sm font-black italic text-app-blue">{stock.trendScore}/100</span>
                        <div className="w-16 h-1 bg-muted rounded-full mt-1 overflow-hidden">
                          <div className="h-full bg-app-blue" style={{ width: `${stock.trendScore}%` }}></div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center font-black italic text-sm">
                      <span className={stock.rsi > 60 ? 'text-app-green' : 'text-muted-foreground'}>{stock.rsi}</span>
                    </TableCell>
                    <TableCell className="text-center font-black italic text-sm">
                      {stock.deliveryPercent}%
                    </TableCell>
                    <TableCell className="text-center">
                       <Badge variant="outline" className="border-app-blue/20 bg-app-blue/5 text-app-blue text-[9px] font-black italic">
                        {stock.derivatives?.pcr || '1.12'}
                       </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <p className="text-[10px] font-black italic uppercase leading-tight text-muted-foreground group-hover:text-foreground transition-colors">
                        {stock.strategy}
                      </p>
                    </TableCell>
                    <TableCell className="text-right px-8">
                       <div className="flex items-center justify-end gap-2">
                        <Zap className="w-3 h-3 text-app-golden fill-current" />
                        <span className="text-lg font-black italic tracking-tighter">{stock.confidence}%</span>
                       </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Individual Pick Cards */}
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

      {/* Institutional Logic Footer */}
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

        <Card className="bg-app-green/5 border-app-green/30 backdrop-blur-md rounded-[2.5rem] overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-app-green font-black italic uppercase tracking-tight">
              <BarChart4 className="w-5 h-5" />
              Volume/OI Validation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-app-green/10 border border-app-green/10 rounded-2xl">
              <p className="text-sm font-bold">Confirmation Signal</p>
              <p className="text-xs text-muted-foreground mt-1 font-medium italic">High probability is only confirmed when Price Move matches OI increase &gt; 5%.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

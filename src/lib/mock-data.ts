
export interface Stock {
  symbol: string;
  name: string;
  price: number;
  changePercent: number;
  sector: string;
  marketCap: string;
  volume: number;
  deliveryPercent: number;
  trendScore: number;
  technicalScore: number;
  fundamentalScore: number;
  rsi: number;
  ema20: number;
  ema50: number;
  ema200: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  signal: 'Buy' | 'Avoid';
  optionsInsight: string;
}

export interface InstitutionalData {
  date: string;
  fiiNet: number;
  diiNet: number;
  sentiment: 'Bullish' | 'Bearish' | 'Neutral';
}

export interface OptionStrike {
  strike: number;
  callOi: number;
  putOi: number;
  callOiChg: number;
  putOiChg: number;
  ltp: number;
}

export const INSTITUTIONAL_DAILY: InstitutionalData = {
  date: new Date().toISOString().split('T')[0],
  fiiNet: 1450.25,
  diiNet: -210.40,
  sentiment: 'Bullish'
};

export const MOCK_STOCKS: Stock[] = [
  {
    symbol: 'RELIANCE',
    name: 'Reliance Industries',
    price: 2945.50,
    changePercent: 1.56,
    sector: 'Energy',
    marketCap: '19.8T',
    volume: 4200000,
    deliveryPercent: 42.5,
    trendScore: 85,
    technicalScore: 78,
    fundamentalScore: 92,
    rsi: 62,
    ema20: 2900,
    ema50: 2850,
    ema200: 2700,
    riskLevel: 'Low',
    signal: 'Buy',
    optionsInsight: 'Strong Call Writing at 3000'
  },
  {
    symbol: 'HDFCBANK',
    name: 'HDFC Bank Ltd',
    price: 1445.20,
    changePercent: -1.53,
    sector: 'Financial Services',
    marketCap: '10.9T',
    volume: 18500000,
    deliveryPercent: 55.2,
    trendScore: 45,
    technicalScore: 42,
    fundamentalScore: 88,
    rsi: 42,
    ema20: 1460,
    ema50: 1480,
    ema200: 1520,
    riskLevel: 'Medium',
    signal: 'Avoid',
    optionsInsight: 'Put Unwinding at 1440'
  },
  {
    symbol: 'HAL',
    name: 'Hindustan Aeronautics',
    price: 3250.40,
    changePercent: 4.67,
    sector: 'Capital Goods',
    marketCap: '2.1T',
    volume: 1200000,
    deliveryPercent: 62.1,
    trendScore: 95,
    technicalScore: 92,
    fundamentalScore: 85,
    rsi: 68,
    ema20: 3100,
    ema50: 3000,
    ema200: 2800,
    riskLevel: 'Low',
    signal: 'Buy',
    optionsInsight: 'Aggressive Put Writing'
  }
];

export const INDICES = [
  { name: 'NIFTY 50', value: 22145.40, change: 125.60, changePercent: 0.57, pcr: 1.12, signal: 'Bullish', support: 22000, resistance: 22300 },
  { name: 'BANK NIFTY', value: 46845.20, change: -45.80, changePercent: -0.10, pcr: 0.85, signal: 'Sideways', support: 46500, resistance: 47200 },
  { name: 'SENSEX', value: 72945.80, change: 345.20, changePercent: 0.48, pcr: 1.05, signal: 'Bullish', support: 72500, resistance: 73500 }
];

export const TOP_PICKS = [
  { stockName: 'TCS', direction: 'Bullish', confidence: 88, entry: 4120, sl: 4080, target: 4250, strategy: '4100 CE Buy' },
  { stockName: 'RELIANCE', direction: 'Bullish', confidence: 82, entry: 2945, sl: 2910, target: 3020, strategy: 'Cash Buy' },
  { stockName: 'TATAMOTORS', direction: 'Bullish', confidence: 85, entry: 925, sl: 910, target: 960, strategy: 'Bull Call Spread' },
  { stockName: 'HAL', direction: 'Bullish', confidence: 91, entry: 3250, sl: 3200, target: 3400, strategy: 'Futures Long' },
  { stockName: 'ONGC', direction: 'Bullish', confidence: 80, entry: 275, sl: 268, target: 290, strategy: '280 CE' }
];

export const getFocusedOptionChain = (spot: number): OptionStrike[] => {
  const strikes = [];
  const base = Math.round(spot / 50) * 50;
  for (let i = -5; i <= 5; i++) {
    const s = base + (i * 50);
    strikes.push({
      strike: s,
      callOi: Math.random() * 50,
      putOi: Math.random() * 50,
      callOiChg: Math.random() * 10,
      putOiChg: Math.random() * 10,
      ltp: Math.max(5, Math.abs(spot - s) * 0.5 + Math.random() * 10)
    });
  }
  return strikes;
};


export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  sector: string;
  marketCap: string;
  volume: string;
  deliveryPercent: number;
  trendScore: number;
  technicalScore: number;
  fundamentalScore: number;
  rsi: number;
  ema20: number;
  ema50: number;
  ema200: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  signal: 'Buy' | 'Avoid' | 'Sell';
  optionsInsight: string;
  ownership: 'Government' | 'Private';
  fundamentals?: {
    pe: string;
    pb: string;
    roe: string;
    debtToEquity: string;
  };
  derivatives?: {
    oiChange: string;
    pcr: number;
    maxPain: number;
    volatility: string;
  };
  optionChain?: Array<{
    strikePrice: number;
    call: { ltp: number; oi: string; oiChg: string };
    put: { ltp: number; oi: string; oiChg: string };
  }>;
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

export interface MarketHistoryItem {
  date: string;
  niftyClose: number;
  bankNiftyClose: number;
  fiiActivity: number;
  diiActivity: number;
  topSector: string;
  sentiment: string;
}

export const INSTITUTIONAL_DAILY: InstitutionalData = {
  date: new Date().toISOString().split('T')[0],
  fiiNet: 1450.25,
  diiNet: -210.40,
  sentiment: 'Bullish'
};

export const MARKET_HISTORY: MarketHistoryItem[] = [
  { date: '2024-03-27', niftyClose: 22123.40, bankNiftyClose: 46780.10, fiiActivity: 1200, diiActivity: -450, topSector: 'Auto', sentiment: 'Bullish' },
  { date: '2024-03-26', niftyClose: 22004.70, bankNiftyClose: 46600.50, fiiActivity: -800, diiActivity: 1100, topSector: 'Energy', sentiment: 'Neutral' },
  { date: '2024-03-22', niftyClose: 22096.75, bankNiftyClose: 46863.75, fiiActivity: -3300, diiActivity: 3700, topSector: 'IT', sentiment: 'Bearish' },
  { date: '2024-03-21', niftyClose: 22011.95, bankNiftyClose: 46684.90, fiiActivity: -1800, diiActivity: 2100, topSector: 'PSU Banks', sentiment: 'Neutral' },
  { date: '2024-03-20', niftyClose: 21839.10, bankNiftyClose: 46310.90, fiiActivity: -2500, diiActivity: 2900, topSector: 'Metals', sentiment: 'Bearish' },
];

export const MOCK_STOCKS: Stock[] = [
  {
    symbol: 'HAL',
    name: 'Hindustan Aeronautics',
    price: 3250.40,
    change: 145.20,
    changePercent: 4.67,
    sector: 'Defense',
    marketCap: '2.1T',
    volume: '1.2M',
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
    ownership: 'Government',
    optionsInsight: 'Aggressive Put Writing',
    fundamentals: { pe: '24.5', pb: '5.2', roe: '28.4%', debtToEquity: '0.02' },
    derivatives: { oiChange: '+15%', pcr: 1.45, maxPain: 3200, volatility: 'Low' },
    optionChain: [
      { strikePrice: 3200, call: { ltp: 85.4, oi: '12K', oiChg: '+2K' }, put: { ltp: 32.1, oi: '45K', oiChg: '+12K' } },
      { strikePrice: 3250, call: { ltp: 55.2, oi: '25K', oiChg: '+5K' }, put: { ltp: 54.8, oi: '22K', oiChg: '+4K' } },
      { strikePrice: 3300, call: { ltp: 32.1, oi: '65K', oiChg: '+18K' }, put: { ltp: 82.4, oi: '8K', oiChg: '+1K' } },
    ]
  },
  {
    symbol: 'RELIANCE',
    name: 'Reliance Industries',
    price: 2945.50,
    change: 45.20,
    changePercent: 1.56,
    sector: 'Energy',
    marketCap: '19.8T',
    volume: '4.2M',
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
    ownership: 'Private',
    optionsInsight: 'Strong Call Writing at 3000',
    fundamentals: { pe: '28.1', pb: '2.4', roe: '12.5%', debtToEquity: '0.35' },
    derivatives: { oiChange: '+8%', pcr: 1.12, maxPain: 2950, volatility: 'Medium' },
    optionChain: [
      { strikePrice: 2900, call: { ltp: 95.4, oi: '8K', oiChg: '+1K' }, put: { ltp: 22.1, oi: '55K', oiChg: '+15K' } },
      { strikePrice: 2950, call: { ltp: 52.2, oi: '45K', oiChg: '+12K' }, put: { ltp: 44.8, oi: '32K', oiChg: '+8K' } },
    ]
  },
  {
    symbol: 'SBIN',
    name: 'State Bank of India',
    price: 745.20,
    change: 12.40,
    changePercent: 1.69,
    sector: 'Banking',
    marketCap: '6.6T',
    volume: '15M',
    deliveryPercent: 38.4,
    trendScore: 78,
    technicalScore: 75,
    fundamentalScore: 82,
    rsi: 58,
    ema20: 730,
    ema50: 710,
    ema200: 650,
    riskLevel: 'Medium',
    signal: 'Buy',
    ownership: 'Government',
    optionsInsight: 'Long Buildup in Futures',
    fundamentals: { pe: '12.4', pb: '1.8', roe: '18.2%', debtToEquity: '0.85' },
    derivatives: { oiChange: '+12%', pcr: 1.05, maxPain: 740, volatility: 'Medium' }
  },
  {
    symbol: 'HDFCBANK',
    name: 'HDFC Bank Ltd',
    price: 1445.20,
    change: -22.50,
    changePercent: -1.53,
    sector: 'Banking',
    marketCap: '10.9T',
    volume: '18M',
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
    ownership: 'Private',
    optionsInsight: 'Put Unwinding at 1440',
    fundamentals: { pe: '18.2', pb: '2.9', roe: '16.8%', debtToEquity: '0.90' },
    derivatives: { oiChange: '-5%', pcr: 0.78, maxPain: 1460, volatility: 'High' }
  },
  {
    symbol: 'COALINDIA',
    name: 'Coal India Ltd',
    price: 432.40,
    change: 8.20,
    changePercent: 1.93,
    sector: 'Mining',
    marketCap: '2.6T',
    volume: '8M',
    deliveryPercent: 48.2,
    trendScore: 82,
    technicalScore: 80,
    fundamentalScore: 75,
    rsi: 61,
    ema20: 420,
    ema50: 410,
    ema200: 350,
    riskLevel: 'Low',
    signal: 'Buy',
    ownership: 'Government',
    optionsInsight: 'Short Covering Observed',
  }
];

export const INDICES = [
  { name: 'NIFTY 50', value: 22145.40, change: 125.60, changePercent: 0.57, pcr: 1.12, signal: 'Bullish', support: 22000, resistance: 22300 },
  { name: 'BANK NIFTY', value: 46845.20, change: -45.80, changePercent: -0.10, pcr: 0.85, signal: 'Sideways', support: 46500, resistance: 47200 },
  { name: 'SENSEX', value: 72945.80, change: 345.20, changePercent: 0.48, pcr: 1.05, signal: 'Bullish', support: 72500, resistance: 73500 }
];

export const TOP_PICKS = [
  { stockName: 'HAL', direction: 'Bullish', confidence: 91, entry: 3250, sl: 3200, target: 3400, strategy: 'Futures Long' },
  { stockName: 'SBIN', direction: 'Bullish', confidence: 85, entry: 745, sl: 730, target: 780, strategy: 'Cash Buy' },
  { stockName: 'RELIANCE', direction: 'Bullish', confidence: 82, entry: 2945, sl: 2910, target: 3020, strategy: 'Bull Call Spread' },
  { stockName: 'TCS', direction: 'Bullish', confidence: 88, entry: 4120, sl: 4080, target: 4250, strategy: '4100 CE Buy' },
  { stockName: 'COALINDIA', direction: 'Bullish', confidence: 80, entry: 430, sl: 422, target: 450, strategy: '440 CE' }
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

// Mock historical performance data for the relative performance chart (Top 5 Picks)
export const PERFORMANCE_CHART_DATA = Array.from({ length: 30 }, (_, i) => ({
  date: `D-${29 - i}`,
  HAL: 100 + Math.sin(i / 5) * 15 + i * 1.5,
  SBIN: 100 + Math.cos(i / 4) * 10 + i * 0.8,
  RELIANCE: 100 + Math.sin(i / 6) * 8 + i * 1.2,
  TCS: 100 + Math.cos(i / 5) * 12 + i * 0.5,
  COALINDIA: 100 + Math.sin(i / 4) * 20 + i * 2.1,
}));

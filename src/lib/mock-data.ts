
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
  strategy?: string;
  confidence?: number;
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
  fiiNet: 2450.75,
  diiNet: 1120.40,
  sentiment: 'Bullish'
};

export const MARKET_HISTORY: MarketHistoryItem[] = [
  { date: '2024-05-20', niftyClose: 24850.25, bankNiftyClose: 51240.60, fiiActivity: 2450, diiActivity: 1120, topSector: 'Defense', sentiment: 'Bullish' },
  { date: '2024-05-19', niftyClose: 24710.15, bankNiftyClose: 50980.20, fiiActivity: -1200, diiActivity: 2300, topSector: 'Energy', sentiment: 'Neutral' },
  { date: '2024-05-18', niftyClose: 24650.40, bankNiftyClose: 50800.50, fiiActivity: -3300, diiActivity: 4500, topSector: 'PSU Banks', sentiment: 'Bearish' },
  { date: '2024-05-17', niftyClose: 24780.95, bankNiftyClose: 51100.90, fiiActivity: 1800, diiActivity: -210, topSector: 'IT', sentiment: 'Bullish' },
  { date: '2024-05-16', niftyClose: 24550.10, bankNiftyClose: 50600.90, fiiActivity: -2500, diiActivity: 3200, topSector: 'Metals', sentiment: 'Neutral' },
];

export const MOCK_STOCKS: Stock[] = [
  {
    symbol: 'HAL',
    name: 'Hindustan Aeronautics',
    price: 4320.50,
    change: 185.20,
    changePercent: 4.48,
    sector: 'Defense',
    marketCap: '2.8T',
    volume: '2.5M',
    deliveryPercent: 65.4,
    trendScore: 96,
    technicalScore: 94,
    fundamentalScore: 88,
    rsi: 72,
    ema20: 4100,
    ema50: 3950,
    ema200: 3500,
    riskLevel: 'Low',
    signal: 'Buy',
    ownership: 'Government',
    optionsInsight: 'Aggressive Put Writing at 4200',
    strategy: 'Futures Long',
    confidence: 94,
    fundamentals: { pe: '26.4', pb: '5.8', roe: '30.2%', debtToEquity: '0.01' },
    derivatives: { oiChange: '+18%', pcr: 1.55, maxPain: 4250, volatility: 'Low' },
    optionChain: [
      { strikePrice: 4250, call: { ltp: 115.4, oi: '15K', oiChg: '+3K' }, put: { ltp: 42.1, oi: '58K', oiChg: '+14K' } },
      { strikePrice: 4300, call: { ltp: 85.2, oi: '32K', oiChg: '+8K' }, put: { ltp: 68.8, oi: '28K', oiChg: '+6K' } },
      { strikePrice: 4350, call: { ltp: 52.1, oi: '72K', oiChg: '+22K' }, put: { ltp: 98.4, oi: '12K', oiChg: '+2K' } },
    ]
  },
  {
    symbol: 'RELIANCE',
    name: 'Reliance Industries',
    price: 2985.20,
    change: 32.40,
    changePercent: 1.10,
    sector: 'Energy',
    marketCap: '20.2T',
    volume: '5.1M',
    deliveryPercent: 44.2,
    trendScore: 84,
    technicalScore: 80,
    fundamentalScore: 94,
    rsi: 61,
    ema20: 2950,
    ema50: 2900,
    ema200: 2750,
    riskLevel: 'Low',
    signal: 'Buy',
    ownership: 'Private',
    optionsInsight: 'Strong Call Writing at 3050',
    strategy: 'Bull Call Spread',
    confidence: 84,
    fundamentals: { pe: '29.2', pb: '2.6', roe: '13.2%', debtToEquity: '0.32' },
    derivatives: { oiChange: '+9%', pcr: 1.15, maxPain: 2980, volatility: 'Medium' },
    optionChain: [
      { strikePrice: 2960, call: { ltp: 105.4, oi: '10K', oiChg: '+2K' }, put: { ltp: 28.1, oi: '62K', oiChg: '+18K' } },
      { strikePrice: 2980, call: { ltp: 62.2, oi: '52K', oiChg: '+15K' }, put: { ltp: 51.8, oi: '38K', oiChg: '+10K' } },
    ]
  },
  {
    symbol: 'SBIN',
    name: 'State Bank of India',
    price: 842.15,
    change: 18.60,
    changePercent: 2.26,
    sector: 'Banking',
    marketCap: '7.5T',
    volume: '18M',
    deliveryPercent: 42.1,
    trendScore: 88,
    technicalScore: 85,
    fundamentalScore: 86,
    rsi: 65,
    ema20: 820,
    ema50: 790,
    ema200: 710,
    riskLevel: 'Medium',
    signal: 'Buy',
    ownership: 'Government',
    optionsInsight: 'Institutional Buildup in 850 Call',
    strategy: 'Cash Buy',
    confidence: 89,
    fundamentals: { pe: '13.8', pb: '1.9', roe: '19.4%', debtToEquity: '0.82' },
    derivatives: { oiChange: '+14%', pcr: 1.22, maxPain: 840, volatility: 'Medium' }
  },
  {
    symbol: 'TCS',
    name: 'Tata Consultancy Services',
    price: 4210.60,
    change: 48.20,
    changePercent: 1.16,
    sector: 'IT',
    marketCap: '15.4T',
    volume: '2.8M',
    deliveryPercent: 61.2,
    trendScore: 90,
    technicalScore: 88,
    fundamentalScore: 96,
    rsi: 68,
    ema20: 4150,
    ema50: 4050,
    ema200: 3800,
    riskLevel: 'Low',
    signal: 'Buy',
    ownership: 'Private',
    optionsInsight: 'Call Unwinding Observed',
    strategy: '4200 CE Buy',
    confidence: 91,
    fundamentals: { pe: '32.4', pb: '15.2', roe: '41.2%', debtToEquity: '0.01' },
    derivatives: { oiChange: '+11%', pcr: 1.32, maxPain: 4180, volatility: 'Low' }
  },
  {
    symbol: 'COALINDIA',
    name: 'Coal India Ltd',
    price: 525.40,
    change: 12.80,
    changePercent: 2.50,
    sector: 'Mining',
    marketCap: '3.2T',
    volume: '12M',
    deliveryPercent: 52.4,
    trendScore: 92,
    technicalScore: 88,
    fundamentalScore: 80,
    rsi: 71,
    ema20: 510,
    ema50: 495,
    ema200: 420,
    riskLevel: 'Low',
    signal: 'Buy',
    ownership: 'Government',
    optionsInsight: 'Short Covering Propelling Move',
    strategy: '540 CE Buy',
    confidence: 88,
    fundamentals: { pe: '9.2', pb: '2.4', roe: '45.4%', debtToEquity: '0.10' },
    derivatives: { oiChange: '+8%', pcr: 1.05, maxPain: 520, volatility: 'Low' }
  },
  {
    symbol: 'BEL',
    name: 'Bharat Electronics',
    price: 305.80,
    change: 14.20,
    changePercent: 4.87,
    sector: 'Defense',
    marketCap: '2.2T',
    volume: '35M',
    deliveryPercent: 58.6,
    trendScore: 98,
    technicalScore: 95,
    fundamentalScore: 84,
    rsi: 78,
    ema20: 290,
    ema50: 275,
    ema200: 240,
    riskLevel: 'Medium',
    signal: 'Buy',
    ownership: 'Government',
    optionsInsight: 'Huge Volume Surge at 310 Strike',
    fundamentals: { pe: '34.2', pb: '7.2', roe: '24.8%', debtToEquity: '0.00' },
    derivatives: { oiChange: '+25%', pcr: 1.72, maxPain: 300, volatility: 'High' }
  }
];

export const INDICES = [
  { name: 'NIFTY 50', value: 24850.25, change: 185.60, changePercent: 0.75, pcr: 1.25, signal: 'Bullish', support: 24600, resistance: 25000 },
  { name: 'BANK NIFTY', value: 51240.60, change: 425.80, changePercent: 0.84, pcr: 1.15, signal: 'Bullish', support: 50800, resistance: 51800 },
  { name: 'SENSEX', value: 81320.45, change: 545.20, changePercent: 0.67, pcr: 1.18, signal: 'Bullish', support: 80800, resistance: 82000 }
];

export const TOP_PICKS = MOCK_STOCKS.filter(s => s.confidence && s.confidence > 75).map(s => ({
  stockName: s.symbol,
  direction: s.signal === 'Buy' ? 'Bullish' : 'Bearish',
  confidence: s.confidence || 80,
  entry: s.price,
  sl: Math.round(s.price * 0.98),
  target: Math.round(s.price * 1.05),
  strategy: s.strategy || 'Intraday'
}));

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

export const PERFORMANCE_CHART_DATA = Array.from({ length: 30 }, (_, i) => ({
  date: `D-${29 - i}`,
  HAL: 100 + Math.sin(i / 5) * 15 + i * 1.5,
  SBIN: 100 + Math.cos(i / 4) * 10 + i * 0.8,
  RELIANCE: 100 + Math.sin(i / 6) * 8 + i * 1.2,
  TCS: 100 + Math.cos(i / 5) * 12 + i * 0.5,
  COALINDIA: 100 + Math.sin(i / 4) * 20 + i * 2.1,
}));

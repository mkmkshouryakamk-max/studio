export interface OptionContract {
  strikePrice: number;
  call: {
    oi: string;
    oiChg: string;
    vol: string;
    iv: number;
    ltp: number;
    chg: number;
  };
  put: {
    oi: string;
    oiChg: string;
    vol: string;
    iv: number;
    ltp: number;
    chg: number;
  };
}

export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  marketCap: string;
  sector: string;
  signal: 'Buy' | 'Sell' | 'Neutral';
  tier: 'Free' | 'Pro' | 'Pro Premium';
  isFnO: boolean;
  ownership: 'PSU' | 'Private';
  scalpingInfo?: {
    entry: number;
    target: number;
    stopLoss: number;
    logic: string;
  };
  fundamentals?: {
    pe: number;
    pb: number;
    roe: string;
    debtToEquity: number;
    promoterHolding: string;
    divYield: string;
  };
  derivatives?: {
    oiChange: string;
    pcr: number;
    maxPain: string;
    volatility: string;
  };
  optionChain?: OptionContract[];
}

const generateOptionChain = (spotPrice: number): OptionContract[] => {
  const strikes = [];
  const baseStrike = Math.round(spotPrice / 50) * 50;
  for (let i = -5; i <= 5; i++) {
    const strike = baseStrike + (i * 50);
    strikes.push({
      strikePrice: strike,
      call: {
        oi: `${(Math.random() * 50).toFixed(1)}L`,
        oiChg: `${(Math.random() * 15).toFixed(1)}L`,
        vol: `${(Math.random() * 100).toFixed(0)}K`,
        iv: 12 + Math.random() * 5,
        ltp: Math.max(5, (spotPrice - strike) + Math.random() * 20),
        chg: (Math.random() * 10 - 5)
      },
      put: {
        oi: `${(Math.random() * 50).toFixed(1)}L`,
        oiChg: `${(Math.random() * 15).toFixed(1)}L`,
        vol: `${(Math.random() * 100).toFixed(0)}K`,
        iv: 14 + Math.random() * 5,
        ltp: Math.max(5, (strike - spotPrice) + Math.random() * 20),
        chg: (Math.random() * 10 - 5)
      }
    });
  }
  return strikes;
};

export const MOCK_STOCKS: Stock[] = [
  { 
    symbol: 'RELIANCE', 
    name: 'Reliance Industries', 
    price: 2945.50, 
    change: 45.20, 
    changePercent: 1.56, 
    volume: '4.2M', 
    marketCap: '19.8T', 
    sector: 'Energy', 
    signal: 'Buy', 
    tier: 'Free', 
    isFnO: true, 
    ownership: 'Private',
    scalpingInfo: { entry: 2950, target: 2975, stopLoss: 2935, logic: 'VWAP Breakout + Volume Surge' },
    fundamentals: { pe: 28.4, pb: 2.1, roe: '12.5%', debtToEquity: 0.38, promoterHolding: '50.3%', divYield: '0.34%' },
    derivatives: { oiChange: '+4.2%', pcr: 1.15, maxPain: '2900', volatility: 'Low' },
    optionChain: generateOptionChain(2945.50)
  },
  { 
    symbol: 'SBIN', 
    name: 'State Bank of India', 
    price: 785.20, 
    change: -12.30, 
    changePercent: -1.54, 
    volume: '12.4M', 
    marketCap: '6.9T', 
    sector: 'Financial Services', 
    signal: 'Neutral', 
    tier: 'Free', 
    isFnO: true, 
    ownership: 'PSU',
    fundamentals: { pe: 9.8, pb: 1.6, roe: '16.5%', debtToEquity: 0.95, promoterHolding: '57.5%', divYield: '1.44%' },
    derivatives: { oiChange: '+0.5%', pcr: 0.98, maxPain: '800', volatility: 'Moderate' },
    optionChain: generateOptionChain(785.20)
  },
  { 
    symbol: 'TATAMOTORS', 
    name: 'Tata Motors Ltd', 
    price: 925.40, 
    change: 48.20, 
    changePercent: 5.50, 
    volume: '15.2M', 
    marketCap: '3.1T', 
    sector: 'Automobile', 
    signal: 'Buy', 
    tier: 'Free', 
    isFnO: true, 
    ownership: 'Private',
    scalpingInfo: { entry: 930, target: 948, stopLoss: 918, logic: 'BOS + FVG Fill' },
    fundamentals: { pe: 12.4, pb: 4.2, roe: '32.5%', debtToEquity: 1.12, promoterHolding: '46.4%', divYield: '0.22%' },
    derivatives: { oiChange: '+18.4%', pcr: 1.54, maxPain: '900', volatility: 'High' },
    optionChain: generateOptionChain(925.40)
  },
  { 
    symbol: 'ICICIBANK', 
    name: 'ICICI Bank Ltd', 
    price: 1120.45, 
    change: 35.20, 
    changePercent: 3.24, 
    volume: '9.4M', 
    marketCap: '7.8T', 
    sector: 'Financial Services', 
    signal: 'Buy', 
    tier: 'Pro', 
    isFnO: true, 
    ownership: 'Private',
    scalpingInfo: { entry: 1125, target: 1142, stopLoss: 1115, logic: 'Order Block Retest' },
    fundamentals: { pe: 17.5, pb: 3.1, roe: '18.4%', debtToEquity: 0.72, promoterHolding: '0.0%', divYield: '0.89%' },
    derivatives: { oiChange: '+8.4%', pcr: 1.24, maxPain: '1100', volatility: 'Low' },
    optionChain: generateOptionChain(1120.45)
  },
  { 
    symbol: 'NTPC', 
    name: 'NTPC Ltd', 
    price: 345.20, 
    change: 15.40, 
    changePercent: 4.67, 
    volume: '18.4M', 
    marketCap: '3.3T', 
    sector: 'Utilities', 
    signal: 'Buy', 
    tier: 'Free', 
    isFnO: true, 
    ownership: 'PSU',
    fundamentals: { pe: 15.2, pb: 1.4, roe: '11.8%', debtToEquity: 1.45, promoterHolding: '51.1%', divYield: '2.17%' },
    derivatives: { oiChange: '+12.5%', pcr: 1.42, maxPain: '330', volatility: 'Low' },
    optionChain: generateOptionChain(345.20)
  },
  { 
    symbol: 'ONGC', 
    name: 'Oil & Natural Gas Corp', 
    price: 275.50, 
    change: 8.40, 
    changePercent: 3.14, 
    volume: '22.1M', 
    marketCap: '3.4T', 
    sector: 'Energy', 
    signal: 'Buy', 
    tier: 'Free', 
    isFnO: true, 
    ownership: 'PSU',
    scalpingInfo: { entry: 277, target: 284, stopLoss: 272, logic: 'Gap Up + High Volume Support' },
    fundamentals: { pe: 8.4, pb: 0.9, roe: '14.2%', debtToEquity: 0.42, promoterHolding: '58.9%', divYield: '4.2%' },
    derivatives: { oiChange: '+5.2%', pcr: 1.12, maxPain: '270', volatility: 'Moderate' },
    optionChain: generateOptionChain(275.50)
  },
  { 
    symbol: 'HDFCBANK', 
    name: 'HDFC Bank Ltd', 
    price: 1445.20, 
    change: -22.50, 
    changePercent: -1.53, 
    volume: '18.5M', 
    marketCap: '10.9T', 
    sector: 'Financial Services', 
    signal: 'Sell', 
    tier: 'Free', 
    isFnO: true, 
    ownership: 'Private',
    fundamentals: { pe: 18.2, pb: 2.8, roe: '17.1%', debtToEquity: 0.84, promoterHolding: '0.0%', divYield: '1.3%' },
    derivatives: { oiChange: '-4.2%', pcr: 0.78, maxPain: '1460', volatility: 'Moderate' },
    optionChain: generateOptionChain(1445.20)
  }
];

export const NIFTY_OPTION_CHAIN = generateOptionChain(22145.40);

export const MARKET_SUMMARY = {
  nifty50: { value: 22145.40, change: 125.60, changePercent: 0.57 },
  bankNifty: { value: 46845.20, change: -45.80, changePercent: -0.10 },
  sensex: { value: 72945.80, change: 345.20, changePercent: 0.48 },
  sentiment: 'Bullish',
  sectors: ['IT', 'Energy', 'Automobile', 'Metals'],
  warnings: ['Wait for Nifty consolidation', 'FII Selling in Private Banks', 'Volatility ahead of Global Cues'],
};

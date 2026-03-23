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
  // PRIVATE SECTOR LEADERS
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
    symbol: 'TCS', 
    name: 'Tata Consultancy Services', 
    price: 4120.30, 
    change: 85.40, 
    changePercent: 2.11, 
    volume: '2.1M', 
    marketCap: '14.9T', 
    sector: 'IT', 
    signal: 'Buy', 
    tier: 'Pro', 
    isFnO: true, 
    ownership: 'Private',
    fundamentals: { pe: 31.2, pb: 12.4, roe: '46.7%', debtToEquity: 0.02, promoterHolding: '72.4%', divYield: '1.2%' },
    derivatives: { oiChange: '+2.1%', pcr: 1.05, maxPain: '4100', volatility: 'Low' },
    optionChain: generateOptionChain(4120.30)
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
    symbol: 'INFY', 
    name: 'Infosys Ltd', 
    price: 1640.15, 
    change: 12.30, 
    changePercent: 0.75, 
    volume: '5.8M', 
    marketCap: '6.8T', 
    sector: 'IT', 
    signal: 'Neutral', 
    tier: 'Free', 
    isFnO: true, 
    ownership: 'Private',
    fundamentals: { pe: 25.4, pb: 8.2, roe: '31.2%', debtToEquity: 0.05, promoterHolding: '14.9%', divYield: '2.1%' },
    derivatives: { oiChange: '+1.2%', pcr: 0.95, maxPain: '1650', volatility: 'Moderate' },
    optionChain: generateOptionChain(1640.15)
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

  // GOVERNMENT (PSU) LEADERS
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
    symbol: 'COALINDIA', 
    name: 'Coal India Ltd', 
    price: 450.70, 
    change: 10.20, 
    changePercent: 2.31, 
    volume: '8.4M', 
    marketCap: '2.8T', 
    sector: 'Metals & Mining', 
    signal: 'Buy', 
    tier: 'Free', 
    isFnO: true, 
    ownership: 'PSU',
    fundamentals: { pe: 8.2, pb: 3.4, roe: '44.1%', debtToEquity: 0.12, promoterHolding: '63.1%', divYield: '5.4%' },
    derivatives: { oiChange: '+6.1%', pcr: 1.25, maxPain: '440', volatility: 'Moderate' },
    optionChain: generateOptionChain(450.70)
  },
  { 
    symbol: 'HAL', 
    name: 'Hindustan Aeronautics Ltd', 
    price: 3250.40, 
    change: 145.20, 
    changePercent: 4.67, 
    volume: '1.2M', 
    marketCap: '2.1T', 
    sector: 'Capital Goods', 
    signal: 'Buy', 
    tier: 'Pro', 
    isFnO: true, 
    ownership: 'PSU',
    scalpingInfo: { entry: 3260, target: 3310, stopLoss: 3240, logic: 'Institutional Buying at POC' },
    fundamentals: { pe: 35.4, pb: 8.1, roe: '27.5%', debtToEquity: 0.01, promoterHolding: '71.6%', divYield: '0.8%' },
    derivatives: { oiChange: '+12.4%', pcr: 1.38, maxPain: '3200', volatility: 'High' },
    optionChain: generateOptionChain(3250.40)
  },
  { 
    symbol: 'BEL', 
    name: 'Bharat Electronics Ltd', 
    price: 210.45, 
    change: 5.20, 
    changePercent: 2.53, 
    volume: '25.4M', 
    marketCap: '1.5T', 
    sector: 'Capital Goods', 
    signal: 'Buy', 
    tier: 'Free', 
    isFnO: true, 
    ownership: 'PSU',
    fundamentals: { pe: 42.1, pb: 9.2, roe: '24.1%', debtToEquity: 0.00, promoterHolding: '51.1%', divYield: '0.9%' },
    derivatives: { oiChange: '+8.2%', pcr: 1.15, maxPain: '200', volatility: 'Moderate' },
    optionChain: generateOptionChain(210.45)
  },
  { 
    symbol: 'BANKBARODA', 
    name: 'Bank of Baroda', 
    price: 265.40, 
    change: -4.20, 
    changePercent: -1.56, 
    volume: '12.4M', 
    marketCap: '1.4T', 
    sector: 'Financial Services', 
    signal: 'Neutral', 
    tier: 'Free', 
    isFnO: true, 
    ownership: 'PSU',
    fundamentals: { pe: 7.4, pb: 1.1, roe: '15.2%', debtToEquity: 0.88, promoterHolding: '64.0%', divYield: '2.1%' },
    derivatives: { oiChange: '-1.2%', pcr: 0.85, maxPain: '270', volatility: 'Moderate' },
    optionChain: generateOptionChain(265.40)
  },
  { 
    symbol: 'GAIL', 
    name: 'GAIL (India) Ltd', 
    price: 185.30, 
    change: 3.10, 
    changePercent: 1.70, 
    volume: '14.2M', 
    marketCap: '1.2T', 
    sector: 'Energy', 
    signal: 'Buy', 
    tier: 'Free', 
    isFnO: true, 
    ownership: 'PSU',
    fundamentals: { pe: 11.2, pb: 1.6, roe: '14.5%', debtToEquity: 0.45, promoterHolding: '51.9%', divYield: '3.1%' },
    derivatives: { oiChange: '+4.1%', pcr: 1.05, maxPain: '180', volatility: 'Low' },
    optionChain: generateOptionChain(185.30)
  },
  { 
    symbol: 'PFC', 
    name: 'Power Finance Corp Ltd', 
    price: 420.45, 
    change: 12.50, 
    changePercent: 3.06, 
    volume: '9.2M', 
    marketCap: '1.4T', 
    sector: 'Financial Services', 
    signal: 'Buy', 
    tier: 'Free', 
    isFnO: true, 
    ownership: 'PSU',
    fundamentals: { pe: 7.2, pb: 1.4, roe: '21.5%', debtToEquity: 5.42, promoterHolding: '55.9%', divYield: '2.4%' },
    derivatives: { oiChange: '+10.2%', pcr: 1.45, maxPain: '400', volatility: 'Moderate' },
    optionChain: generateOptionChain(420.45)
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

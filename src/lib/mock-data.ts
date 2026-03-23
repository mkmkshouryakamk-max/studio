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
}

export const MOCK_STOCKS: Stock[] = [
  { symbol: 'RELIANCE', name: 'Reliance Industries', price: 2945.50, change: 45.20, changePercent: 1.56, volume: '4.2M', marketCap: '19.8T', sector: 'Energy', signal: 'Buy', tier: 'Free', isFnO: true },
  { symbol: 'HDFCBANK', name: 'HDFC Bank Ltd', price: 1642.15, change: -12.40, changePercent: -0.75, volume: '8.1M', marketCap: '12.4T', sector: 'Financial Services', signal: 'Sell', tier: 'Free', isFnO: true },
  { symbol: 'TCS', name: 'Tata Consultancy Svcs', price: 3982.90, change: 88.30, changePercent: 2.27, volume: '1.5M', marketCap: '14.5T', sector: 'IT', signal: 'Buy', tier: 'Free', isFnO: true },
  { symbol: 'INFY', name: 'Infosys Ltd', price: 1545.00, change: -5.40, changePercent: -0.35, volume: '5.2M', marketCap: '6.4T', sector: 'IT', signal: 'Neutral', tier: 'Free', isFnO: true },
  { symbol: 'ICICIBANK', name: 'ICICI Bank Ltd', price: 1120.45, change: 15.20, changePercent: 1.37, volume: '9.4M', marketCap: '7.8T', sector: 'Financial Services', signal: 'Buy', tier: 'Pro', isFnO: true },
  { symbol: 'BHARTIARTL', name: 'Bharti Airtel Ltd', price: 1245.80, change: 22.10, changePercent: 1.81, volume: '3.1M', marketCap: '7.1T', sector: 'Telecom', signal: 'Buy', tier: 'Pro', isFnO: true },
  { symbol: 'SBIN', name: 'State Bank of India', price: 785.20, change: -2.30, changePercent: -0.29, volume: '12.4M', marketCap: '6.9T', sector: 'Financial Services', signal: 'Neutral', tier: 'Free', isFnO: true },
  { symbol: 'LT', name: 'Larsen & Toubro Ltd', price: 3450.00, change: 56.40, changePercent: 1.66, volume: '1.2M', marketCap: '4.8T', sector: 'Construction', signal: 'Buy', tier: 'Pro Premium', isFnO: true },
  { symbol: 'AXISBANK', name: 'Axis Bank Ltd', price: 1085.30, change: -8.50, changePercent: -0.78, volume: '4.5M', marketCap: '3.3T', sector: 'Financial Services', signal: 'Sell', tier: 'Pro', isFnO: true },
  { symbol: 'KOTAKBANK', name: 'Kotak Mahindra Bank', price: 1745.50, change: 12.10, changePercent: 0.70, volume: '2.8M', marketCap: '3.4T', sector: 'Financial Services', signal: 'Neutral', tier: 'Free', isFnO: true },
  { symbol: 'ADANIENT', name: 'Adani Enterprises', price: 3120.00, change: 110.50, changePercent: 3.67, volume: '2.1M', marketCap: '3.5T', sector: 'Metals & Mining', signal: 'Buy', tier: 'Pro Premium', isFnO: true },
  { symbol: 'BAJFINANCE', name: 'Bajaj Finance Ltd', price: 6540.00, change: -45.00, changePercent: -0.68, volume: '0.8M', marketCap: '4.0T', sector: 'Financial Services', signal: 'Sell', tier: 'Pro', isFnO: true },
  { symbol: 'MARUTI', name: 'Maruti Suzuki India', price: 11245.00, change: 245.00, changePercent: 2.23, volume: '0.4M', marketCap: '3.5T', sector: 'Automobile', signal: 'Buy', tier: 'Pro Premium', isFnO: true },
  { symbol: 'TITAN', name: 'Titan Company Ltd', price: 3645.00, change: 15.00, changePercent: 0.41, volume: '1.1M', marketCap: '3.2T', sector: 'Consumer Durables', signal: 'Neutral', tier: 'Free', isFnO: true },
  { symbol: 'SUNPHARMA', name: 'Sun Pharma Inds', price: 1585.00, change: 12.40, changePercent: 0.79, volume: '1.9M', marketCap: '3.8T', sector: 'Healthcare', signal: 'Buy', tier: 'Pro', isFnO: true },
];

export const MARKET_SUMMARY = {
  nifty50: { value: 22145.40, change: 125.60, changePercent: 0.57 },
  bankNifty: { value: 46845.20, change: -45.80, changePercent: -0.10 },
  sensex: { value: 72945.80, change: 345.20, changePercent: 0.48 },
  sentiment: 'Bullish',
  sectors: ['IT', 'Energy', 'Automobile'],
  warnings: ['Wait for Nifty consolidation', 'FII Selling in Private Banks'],
};

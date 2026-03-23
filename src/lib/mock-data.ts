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
}

export const MOCK_STOCKS: Stock[] = [
  // Financial Services
  { symbol: 'RELIANCE', name: 'Reliance Industries', price: 2945.50, change: 45.20, changePercent: 1.56, volume: '4.2M', marketCap: '19.8T', sector: 'Energy', signal: 'Buy', tier: 'Free', isFnO: true, ownership: 'Private' },
  { symbol: 'HDFCBANK', name: 'HDFC Bank Ltd', price: 1642.15, change: -42.40, changePercent: -2.52, volume: '8.1M', marketCap: '12.4T', sector: 'Financial Services', signal: 'Sell', tier: 'Free', isFnO: true, ownership: 'Private' },
  { symbol: 'ICICIBANK', name: 'ICICI Bank Ltd', price: 1120.45, change: 35.20, changePercent: 3.24, volume: '9.4M', marketCap: '7.8T', sector: 'Financial Services', signal: 'Buy', tier: 'Pro', isFnO: true, ownership: 'Private' },
  { symbol: 'SBIN', name: 'State Bank of India', price: 785.20, change: -12.30, changePercent: -1.54, volume: '12.4M', marketCap: '6.9T', sector: 'Financial Services', signal: 'Neutral', tier: 'Free', isFnO: true, ownership: 'PSU' },
  { symbol: 'AXISBANK', name: 'Axis Bank Ltd', price: 1085.30, change: -38.50, changePercent: -3.42, volume: '4.5M', marketCap: '3.3T', sector: 'Financial Services', signal: 'Sell', tier: 'Pro', isFnO: true, ownership: 'Private' },
  { symbol: 'KOTAKBANK', name: 'Kotak Mahindra Bank', price: 1745.50, change: 12.10, changePercent: 0.70, volume: '2.8M', marketCap: '3.4T', sector: 'Financial Services', signal: 'Neutral', tier: 'Free', isFnO: true, ownership: 'Private' },
  { symbol: 'BAJFINANCE', name: 'Bajaj Finance Ltd', price: 6540.00, change: -145.00, changePercent: -2.17, volume: '0.8M', marketCap: '4.0T', sector: 'Financial Services', signal: 'Sell', tier: 'Pro', isFnO: true, ownership: 'Private' },
  
  // IT Sector
  { symbol: 'TCS', name: 'Tata Consultancy Svcs', price: 3982.90, change: 88.30, changePercent: 2.27, volume: '1.5M', marketCap: '14.5T', sector: 'IT', signal: 'Buy', tier: 'Free', isFnO: true, ownership: 'Private' },
  { symbol: 'INFY', name: 'Infosys Ltd', price: 1545.00, change: -25.40, changePercent: -1.62, volume: '5.2M', marketCap: '6.4T', sector: 'IT', signal: 'Neutral', tier: 'Free', isFnO: true, ownership: 'Private' },
  { symbol: 'HCLTECH', name: 'HCL Technologies', price: 1620.40, change: 65.15, changePercent: 4.19, volume: '2.1M', marketCap: '4.4T', sector: 'IT', signal: 'Buy', tier: 'Pro', isFnO: true, ownership: 'Private' },
  { symbol: 'WIPRO', name: 'Wipro Ltd', price: 485.60, change: 12.10, changePercent: 2.56, volume: '3.8M', marketCap: '2.5T', sector: 'IT', signal: 'Neutral', tier: 'Free', isFnO: true, ownership: 'Private' },
  { symbol: 'TECHM', name: 'Tech Mahindra Ltd', price: 1285.00, change: 55.40, changePercent: 4.50, volume: '1.1M', marketCap: '1.2T', sector: 'IT', signal: 'Buy', tier: 'Pro', isFnO: true, ownership: 'Private' },

  // Automobile
  { symbol: 'TATAMOTORS', name: 'Tata Motors Ltd', price: 925.40, change: 48.20, changePercent: 5.50, volume: '15.2M', marketCap: '3.1T', sector: 'Automobile', signal: 'Buy', tier: 'Free', isFnO: true, ownership: 'Private' },
  { symbol: 'M&M', name: 'Mahindra & Mahindra', price: 1845.00, change: -42.15, changePercent: -2.23, volume: '2.4M', marketCap: '2.3T', sector: 'Automobile', signal: 'Buy', tier: 'Pro', isFnO: true, ownership: 'Private' },
  { symbol: 'MARUTI', name: 'Maruti Suzuki India', price: 11245.00, change: 145.00, changePercent: 1.31, volume: '0.4M', marketCap: '3.5T', sector: 'Automobile', signal: 'Buy', tier: 'Pro Premium', isFnO: true, ownership: 'Private' },

  // Energy & Utilities
  { symbol: 'NTPC', name: 'NTPC Ltd', price: 345.20, change: 15.40, changePercent: 4.67, volume: '18.4M', marketCap: '3.3T', sector: 'Utilities', signal: 'Buy', tier: 'Free', isFnO: true, ownership: 'PSU' },
  { symbol: 'ONGC', name: 'ONGC Ltd', price: 275.40, change: 11.20, changePercent: 4.24, volume: '22.1M', marketCap: '3.5T', sector: 'Energy', signal: 'Buy', tier: 'Free', isFnO: true, ownership: 'PSU' },
  { symbol: 'BPCL', name: 'Bharat Petroleum', price: 615.40, change: -22.20, changePercent: -3.48, volume: '8.4M', marketCap: '1.3T', sector: 'Energy', signal: 'Buy', tier: 'Free', isFnO: true, ownership: 'PSU' },
  { symbol: 'COALINDIA', name: 'Coal India Ltd', price: 442.30, change: 11.20, changePercent: 2.60, volume: '9.2M', marketCap: '2.7T', sector: 'Energy', signal: 'Buy', tier: 'Free', isFnO: true, ownership: 'PSU' },
  { symbol: 'ADANIENT', name: 'Adani Enterprises', price: 3120.00, change: 180.50, changePercent: 6.14, volume: '2.1M', marketCap: '3.5T', sector: 'Metals & Mining', signal: 'Buy', tier: 'Pro Premium', isFnO: true, ownership: 'Private' },
  { symbol: 'ADANIPORTS', name: 'Adani Ports', price: 1285.00, change: -75.40, changePercent: -5.54, volume: '3.4M', marketCap: '2.8T', sector: 'Infrastructure', signal: 'Sell', tier: 'Pro Premium', isFnO: true, ownership: 'Private' },
];

export const MARKET_SUMMARY = {
  nifty50: { value: 22145.40, change: 125.60, changePercent: 0.57 },
  bankNifty: { value: 46845.20, change: -45.80, changePercent: -0.10 },
  sensex: { value: 72945.80, change: 345.20, changePercent: 0.48 },
  sentiment: 'Bullish',
  sectors: ['IT', 'Energy', 'Automobile', 'Metals'],
  warnings: ['Wait for Nifty consolidation', 'FII Selling in Private Banks', 'Volatility ahead of Global Cues'],
};

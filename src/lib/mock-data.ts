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
  { symbol: 'HDFCBANK', name: 'HDFC Bank Ltd', price: 1642.15, change: -12.40, changePercent: -0.75, volume: '8.1M', marketCap: '12.4T', sector: 'Financial Services', signal: 'Sell', tier: 'Free', isFnO: true, ownership: 'Private' },
  { symbol: 'ICICIBANK', name: 'ICICI Bank Ltd', price: 1120.45, change: 15.20, changePercent: 1.37, volume: '9.4M', marketCap: '7.8T', sector: 'Financial Services', signal: 'Buy', tier: 'Pro', isFnO: true, ownership: 'Private' },
  { symbol: 'SBIN', name: 'State Bank of India', price: 785.20, change: -2.30, changePercent: -0.29, volume: '12.4M', marketCap: '6.9T', sector: 'Financial Services', signal: 'Neutral', tier: 'Free', isFnO: true, ownership: 'PSU' },
  { symbol: 'AXISBANK', name: 'Axis Bank Ltd', price: 1085.30, change: -8.50, changePercent: -0.78, volume: '4.5M', marketCap: '3.3T', sector: 'Financial Services', signal: 'Sell', tier: 'Pro', isFnO: true, ownership: 'Private' },
  { symbol: 'KOTAKBANK', name: 'Kotak Mahindra Bank', price: 1745.50, change: 12.10, changePercent: 0.70, volume: '2.8M', marketCap: '3.4T', sector: 'Financial Services', signal: 'Neutral', tier: 'Free', isFnO: true, ownership: 'Private' },
  { symbol: 'BAJFINANCE', name: 'Bajaj Finance Ltd', price: 6540.00, change: -45.00, changePercent: -0.68, volume: '0.8M', marketCap: '4.0T', sector: 'Financial Services', signal: 'Sell', tier: 'Pro', isFnO: true, ownership: 'Private' },
  { symbol: 'BAJAJFINSV', name: 'Bajaj Finserv Ltd', price: 1582.30, change: 10.45, changePercent: 0.66, volume: '1.2M', marketCap: '2.5T', sector: 'Financial Services', signal: 'Neutral', tier: 'Free', isFnO: true, ownership: 'Private' },
  
  // IT Sector
  { symbol: 'TCS', name: 'Tata Consultancy Svcs', price: 3982.90, change: 88.30, changePercent: 2.27, volume: '1.5M', marketCap: '14.5T', sector: 'IT', signal: 'Buy', tier: 'Free', isFnO: true, ownership: 'Private' },
  { symbol: 'INFY', name: 'Infosys Ltd', price: 1545.00, change: -5.40, changePercent: -0.35, volume: '5.2M', marketCap: '6.4T', sector: 'IT', signal: 'Neutral', tier: 'Free', isFnO: true, ownership: 'Private' },
  { symbol: 'HCLTECH', name: 'HCL Technologies', price: 1620.40, change: 25.15, changePercent: 1.58, volume: '2.1M', marketCap: '4.4T', sector: 'IT', signal: 'Buy', tier: 'Pro', isFnO: true, ownership: 'Private' },
  { symbol: 'WIPRO', name: 'Wipro Ltd', price: 485.60, change: -2.10, changePercent: -0.43, volume: '3.8M', marketCap: '2.5T', sector: 'IT', signal: 'Neutral', tier: 'Free', isFnO: true, ownership: 'Private' },
  { symbol: 'TECHM', name: 'Tech Mahindra Ltd', price: 1285.00, change: 15.40, changePercent: 1.21, volume: '1.1M', marketCap: '1.2T', sector: 'IT', signal: 'Buy', tier: 'Pro', isFnO: true, ownership: 'Private' },
  { symbol: 'LTIM', name: 'LTIMindtree Ltd', price: 5120.00, change: -45.00, changePercent: -0.87, volume: '0.4M', marketCap: '1.5T', sector: 'IT', signal: 'Sell', tier: 'Pro Premium', isFnO: true, ownership: 'Private' },

  // Automobile
  { symbol: 'MARUTI', name: 'Maruti Suzuki India', price: 11245.00, change: 245.00, changePercent: 2.23, volume: '0.4M', marketCap: '3.5T', sector: 'Automobile', signal: 'Buy', tier: 'Pro Premium', isFnO: true, ownership: 'Private' },
  { symbol: 'TATAMOTORS', name: 'Tata Motors Ltd', price: 925.40, change: 18.20, changePercent: 2.01, volume: '15.2M', marketCap: '3.1T', sector: 'Automobile', signal: 'Buy', tier: 'Free', isFnO: true, ownership: 'Private' },
  { symbol: 'M&M', name: 'Mahindra & Mahindra', price: 1845.00, change: 32.15, changePercent: 1.77, volume: '2.4M', marketCap: '2.3T', sector: 'Automobile', signal: 'Buy', tier: 'Pro', isFnO: true, ownership: 'Private' },
  { symbol: 'EICHERMOT', name: 'Eicher Motors Ltd', price: 3845.00, change: -12.40, changePercent: -0.32, volume: '0.6M', marketCap: '1.1T', sector: 'Automobile', signal: 'Neutral', tier: 'Pro', isFnO: true, ownership: 'Private' },
  { symbol: 'BAJAJ-AUTO', name: 'Bajaj Auto Ltd', price: 8245.00, change: 115.00, changePercent: 1.41, volume: '0.5M', marketCap: '2.3T', sector: 'Automobile', signal: 'Buy', tier: 'Pro Premium', isFnO: true, ownership: 'Private' },

  // Healthcare
  { symbol: 'SUNPHARMA', name: 'Sun Pharma Inds', price: 1585.00, change: 12.40, changePercent: 0.79, volume: '1.9M', marketCap: '3.8T', sector: 'Healthcare', signal: 'Buy', tier: 'Pro', isFnO: true, ownership: 'Private' },
  { symbol: 'CIPLA', name: 'Cipla Ltd', price: 1420.50, change: -5.20, changePercent: -0.36, volume: '1.1M', marketCap: '1.1T', sector: 'Healthcare', signal: 'Neutral', tier: 'Free', isFnO: true, ownership: 'Private' },
  { symbol: 'DRREDDY', name: 'Dr Reddys Labs', price: 6145.00, change: 45.20, changePercent: 0.74, volume: '0.3M', marketCap: '1.0T', sector: 'Healthcare', signal: 'Buy', tier: 'Pro', isFnO: true, ownership: 'Private' },
  { symbol: 'APOLLOHOSP', name: 'Apollo Hospitals', price: 6245.00, change: 110.00, changePercent: 1.79, volume: '0.5M', marketCap: '0.9T', sector: 'Healthcare', signal: 'Buy', tier: 'Pro Premium', isFnO: true, ownership: 'Private' },

  // Energy & Utilities
  { symbol: 'NTPC', name: 'NTPC Ltd', price: 345.20, change: 8.40, changePercent: 2.49, volume: '18.4M', marketCap: '3.3T', sector: 'Utilities', signal: 'Buy', tier: 'Free', isFnO: true, ownership: 'PSU' },
  { symbol: 'ONGC', name: 'ONGC Ltd', price: 275.40, change: 5.20, changePercent: 1.92, volume: '22.1M', marketCap: '3.5T', sector: 'Energy', signal: 'Buy', tier: 'Free', isFnO: true, ownership: 'PSU' },
  { symbol: 'POWERGRID', name: 'Power Grid Corp', price: 285.00, change: -2.40, changePercent: -0.84, volume: '12.4M', marketCap: '2.7T', sector: 'Utilities', signal: 'Neutral', tier: 'Free', isFnO: true, ownership: 'PSU' },
  { symbol: 'BPCL', name: 'Bharat Petroleum', price: 615.40, change: 12.20, changePercent: 2.02, volume: '8.4M', marketCap: '1.3T', sector: 'Energy', signal: 'Buy', tier: 'Free', isFnO: true, ownership: 'PSU' },
  { symbol: 'COALINDIA', name: 'Coal India Ltd', price: 442.30, change: 11.20, changePercent: 2.60, volume: '9.2M', marketCap: '2.7T', sector: 'Energy', signal: 'Buy', tier: 'Free', isFnO: true, ownership: 'PSU' },
  { symbol: 'GAIL', name: 'GAIL (India) Ltd', price: 185.40, change: 4.50, changePercent: 2.49, volume: '14.1M', marketCap: '1.2T', sector: 'Utilities', signal: 'Buy', tier: 'Free', isFnO: true, ownership: 'PSU' },

  // Consumer Goods
  { symbol: 'HINDUNILVR', name: 'Hindustan Unilever', price: 2420.00, change: -15.40, changePercent: -0.63, volume: '1.8M', marketCap: '5.7T', sector: 'Consumer Goods', signal: 'Sell', tier: 'Pro', isFnO: true, ownership: 'Private' },
  { symbol: 'ITC', name: 'ITC Ltd', price: 415.20, change: 2.30, changePercent: 0.56, volume: '14.2M', marketCap: '5.2T', sector: 'Consumer Goods', signal: 'Neutral', tier: 'Free', isFnO: true, ownership: 'Private' },
  { symbol: 'NESTLEIND', name: 'Nestle India Ltd', price: 2545.00, change: -22.40, changePercent: -0.87, volume: '0.4M', marketCap: '2.5T', sector: 'Consumer Goods', signal: 'Sell', tier: 'Pro Premium', isFnO: true, ownership: 'Private' },
  { symbol: 'TITAN', name: 'Titan Company Ltd', price: 3645.00, change: 15.00, changePercent: 0.41, volume: '1.1M', marketCap: '3.2T', sector: 'Consumer Goods', signal: 'Neutral', tier: 'Free', isFnO: true, ownership: 'Private' },
  { symbol: 'ASIANPAINT', name: 'Asian Paints Ltd', price: 2845.00, change: -12.40, changePercent: -0.43, volume: '1.1M', marketCap: '2.7T', sector: 'Consumer Goods', signal: 'Neutral', tier: 'Free', isFnO: true, ownership: 'Private' },

  // Construction & Metals
  { symbol: 'LT', name: 'Larsen & Toubro Ltd', price: 3450.00, change: 56.40, changePercent: 1.66, volume: '1.2M', marketCap: '4.8T', sector: 'Construction', signal: 'Buy', tier: 'Pro Premium', isFnO: true, ownership: 'Private' },
  { symbol: 'ADANIENT', name: 'Adani Enterprises', price: 3120.00, change: 110.50, changePercent: 3.67, volume: '2.1M', marketCap: '3.5T', sector: 'Metals & Mining', signal: 'Buy', tier: 'Pro Premium', isFnO: true, ownership: 'Private' },
  { symbol: 'JINDALSTEL', name: 'Jindal Steel & Power', price: 845.20, change: 25.40, changePercent: 3.10, volume: '4.2M', marketCap: '0.9T', sector: 'Metals & Mining', signal: 'Buy', tier: 'Pro', isFnO: true, ownership: 'Private' },
  { symbol: 'TATASTEEL', name: 'Tata Steel Ltd', price: 145.20, change: 2.30, changePercent: 1.61, volume: '45.2M', marketCap: '1.8T', sector: 'Metals & Mining', signal: 'Buy', tier: 'Free', isFnO: true, ownership: 'Private' },
  { symbol: 'JSWSTEEL', name: 'JSW Steel Ltd', price: 825.40, change: -12.40, changePercent: -1.48, volume: '2.8M', marketCap: '2.0T', sector: 'Metals & Mining', signal: 'Sell', tier: 'Pro', isFnO: true, ownership: 'Private' },
  
  // Others
  { symbol: 'BHARTIARTL', name: 'Bharti Airtel Ltd', price: 1245.80, change: 22.10, changePercent: 1.81, volume: '3.1M', marketCap: '7.1T', sector: 'Telecom', signal: 'Buy', tier: 'Pro', isFnO: true, ownership: 'Private' },
  { symbol: 'ULTRACEMCO', name: 'UltraTech Cement', price: 9845.00, change: 125.40, changePercent: 1.29, volume: '0.3M', marketCap: '2.8T', sector: 'Construction', signal: 'Buy', tier: 'Pro Premium', isFnO: true, ownership: 'Private' },
  { symbol: 'GRASIM', name: 'Grasim Industries', price: 2185.00, change: -15.20, changePercent: -0.69, volume: '0.8M', marketCap: '1.4T', sector: 'Construction', signal: 'Neutral', tier: 'Free', isFnO: true, ownership: 'Private' },
];

export const MARKET_SUMMARY = {
  nifty50: { value: 22145.40, change: 125.60, changePercent: 0.57 },
  bankNifty: { value: 46845.20, change: -45.80, changePercent: -0.10 },
  sensex: { value: 72945.80, change: 345.20, changePercent: 0.48 },
  sentiment: 'Bullish',
  sectors: ['IT', 'Energy', 'Automobile', 'Metals'],
  warnings: ['Wait for Nifty consolidation', 'FII Selling in Private Banks', 'Volatility ahead of Global Cues'],
};

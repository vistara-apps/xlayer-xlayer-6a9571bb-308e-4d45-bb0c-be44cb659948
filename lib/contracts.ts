export const MOCK_ORACLE_ADDRESS = '0x0000000000000000000000000000000000000001';
export const MOCK_DEX_ADDRESS = '0x0000000000000000000000000000000000000002';

export const SUPPORTED_TOKENS = [
  { symbol: 'OKB', address: 'native', decimals: 18 },
  { symbol: 'USDC', address: '0x74b7F16337b8972027F6196A17a631aC6dE26d22', decimals: 6 },
  { symbol: 'USDT', address: '0x1E4a5963aBFD975d8c9021ce480b42188849D41d', decimals: 6 },
];

export const REGIONS = [
  'North America',
  'Europe',
  'Asia Pacific',
  'Latin America',
  'Middle East',
  'Africa',
];

export const RISK_PROFILES = ['Conservative', 'Moderate', 'Aggressive'] as const;
export type RiskProfile = typeof RISK_PROFILES[number];

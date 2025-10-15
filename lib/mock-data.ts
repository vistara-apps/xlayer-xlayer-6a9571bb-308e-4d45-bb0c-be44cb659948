export const getMockExchangeRate = (from: string, to: string): number => {
  const rates: Record<string, number> = {
    'OKB-USDC': 45.32,
    'OKB-USDT': 45.28,
    'USDC-OKB': 0.022,
    'USDT-OKB': 0.022,
    'USDC-USDT': 1.0,
    'USDT-USDC': 1.0,
  };
  return rates[`${from}-${to}`] || 1;
};

export const getMockInflationData = (region: string) => {
  const baseRate = Math.random() * 5 + 2;
  return {
    region,
    currentRate: baseRate,
    monthlyData: Array.from({ length: 12 }, (_, i) => ({
      month: new Date(2024, i, 1).toLocaleDateString('en-US', { month: 'short' }),
      rate: baseRate + (Math.random() - 0.5) * 2,
    })),
    forecast: baseRate + (Math.random() - 0.5),
    lastUpdated: new Date().toISOString(),
  };
};

export const getAssetRecommendations = (riskProfile: string, inflationRate: number) => {
  const recommendations = [
    {
      asset: 'USDC',
      allocation: riskProfile === 'Conservative' ? 60 : riskProfile === 'Moderate' ? 40 : 20,
      reason: 'Stable value preservation against inflation',
    },
    {
      asset: 'USDT',
      allocation: riskProfile === 'Conservative' ? 30 : riskProfile === 'Moderate' ? 30 : 20,
      reason: 'Additional stablecoin diversification',
    },
    {
      asset: 'OKB',
      allocation: riskProfile === 'Conservative' ? 10 : riskProfile === 'Moderate' ? 30 : 60,
      reason: 'Growth potential with X Layer ecosystem',
    },
  ];
  return recommendations;
};

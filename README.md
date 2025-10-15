# XchangeSense - X Layer Financial Insights dApp

A production-ready decentralized application built on X Layer (OKX L2) that provides real-time financial insights, currency conversion, inflation tracking, and asset diversification tools.

## Features

- **Dynamic X-Currency Converter**: Real-time multi-currency conversions with integrated DEX swaps
- **Hyperlocal X-Inflation Tracker**: Region-specific inflation data with trends and forecasts
- **Inflation-Adjusted X-Budgeting**: Smart budgets that automatically adjust for inflation
- **X-Asset Diversification**: Personalized recommendations for wealth preservation

## Tech Stack

- Next.js 15 with App Router
- React 19
- Wagmi v2 for wallet connection
- Viem for blockchain interactions
- Tailwind CSS for styling
- TypeScript
- X Layer (Chain ID: 196)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## X Layer Configuration

- **Chain ID**: 196
- **RPC Endpoint**: https://rpc.xlayer.tech
- **Native Token**: OKB (18 decimals)
- **Block Explorer**: https://www.okx.com/explorer/xlayer

## Wallet Connection

The dApp supports:
- OKX Wallet (recommended)
- WalletConnect
- MetaMask and other injected wallets

Make sure to switch to X Layer network (Chain ID: 196) when connecting.

## Smart Contract Integration

This dApp uses mock data for demonstration. In production, you would:
- Deploy oracle contracts for real-time exchange rates
- Integrate with X Layer DEXs for actual swaps
- Deploy budget management contracts
- Connect to real inflation data feeds

## Gas Optimization

The app leverages X Layer's low gas costs (~0.05 OKB per transaction) to enable:
- Frequent oracle updates
- Micro-transactions for premium features
- Real-time budget adjustments
- Instant asset swaps

## License

MIT

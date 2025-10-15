'use client';

import { useState } from 'react';
import { ArrowsRightLeftIcon } from '@heroicons/react/24/outline';
import { SUPPORTED_TOKENS } from '@/lib/contracts';
import { getMockExchangeRate } from '@/lib/mock-data';
import { useAccount } from 'wagmi';

export default function CurrencyConverter() {
  const { isConnected } = useAccount();
  const [fromToken, setFromToken] = useState(SUPPORTED_TOKENS[0].symbol);
  const [toToken, setToToken] = useState(SUPPORTED_TOKENS[1].symbol);
  const [amount, setAmount] = useState('');
  const [isSwapping, setIsSwapping] = useState(false);

  const rate = getMockExchangeRate(fromToken, toToken);
  const convertedAmount = amount ? (parseFloat(amount) * rate).toFixed(6) : '0';

  const handleSwap = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setIsSwapping(true);
    // Simulate transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSwapping(false);
    alert(`Swap successful! ${amount} ${fromToken} → ${convertedAmount} ${toToken}`);
  };

  const swapTokens = () => {
    setFromToken(toToken);
    setToToken(fromToken);
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-xl">
      <h2 className="text-xl font-bold text-white mb-6">Dynamic X-Currency Converter</h2>
      
      <div className="space-y-4">
        <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
          <label className="text-sm text-gray-400 mb-2 block">From</label>
          <div className="flex gap-3">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="flex-1 bg-gray-800 text-white text-2xl font-bold outline-none border-none"
            />
            <select
              value={fromToken}
              onChange={(e) => setFromToken(e.target.value)}
              className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 font-medium"
            >
              {SUPPORTED_TOKENS.map(token => (
                <option key={token.symbol} value={token.symbol}>{token.symbol}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex justify-center">
          <button
            onClick={swapTokens}
            className="p-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors border border-gray-600"
          >
            <ArrowsRightLeftIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
          <label className="text-sm text-gray-400 mb-2 block">To</label>
          <div className="flex gap-3">
            <input
              type="text"
              value={convertedAmount}
              readOnly
              placeholder="0.00"
              className="flex-1 bg-gray-800 text-white text-2xl font-bold outline-none border-none"
            />
            <select
              value={toToken}
              onChange={(e) => setToToken(e.target.value)}
              className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 font-medium"
            >
              {SUPPORTED_TOKENS.map(token => (
                <option key={token.symbol} value={token.symbol}>{token.symbol}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-3 border border-gray-700">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Exchange Rate</span>
            <span className="text-white font-medium">1 {fromToken} = {rate.toFixed(6)} {toToken}</span>
          </div>
          <div className="flex justify-between text-sm mt-2">
            <span className="text-gray-400">Network Fee</span>
            <span className="text-green-500 font-medium">~0.05 OKB</span>
          </div>
        </div>

        <button
          onClick={handleSwap}
          disabled={!amount || !isConnected || isSwapping}
          className="w-full py-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-bold text-lg disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed shadow-lg"
        >
          {isSwapping ? 'Swapping...' : 'Swap Now'}
        </button>
      </div>
    </div>
  );
}

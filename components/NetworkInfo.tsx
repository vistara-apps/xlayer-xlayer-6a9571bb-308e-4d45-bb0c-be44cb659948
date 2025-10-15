'use client';

import { useBlockNumber, useChainId } from 'wagmi';
import { xlayer } from '@/lib/xlayer-config';

export default function NetworkInfo() {
  const chainId = useChainId();
  const { data: blockNumber } = useBlockNumber({ watch: true });
  const isCorrectChain = chainId === xlayer.id;

  return (
    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-400">Network</p>
          <p className={`text-lg font-bold ${isCorrectChain ? 'text-green-500' : 'text-red-500'}`}>
            {isCorrectChain ? 'X Layer (196)' : `Wrong Network (${chainId})`}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-400">Latest Block</p>
          <p className="text-lg font-bold text-white">{blockNumber?.toString() || '...'}</p>
        </div>
        <div>
          <p className="text-sm text-gray-400">Gas Token</p>
          <p className="text-lg font-bold text-blue-500">OKB</p>
        </div>
      </div>
    </div>
  );
}

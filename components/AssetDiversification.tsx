'use client';

import { useState } from 'react';
import { RISK_PROFILES, type RiskProfile } from '@/lib/contracts';
import { getAssetRecommendations } from '@/lib/mock-data';
import { ShieldCheckIcon } from '@heroicons/react/24/outline';

export default function AssetDiversification() {
  const [riskProfile, setRiskProfile] = useState<RiskProfile>('Moderate');
  const inflationRate = 5.2;
  const recommendations = getAssetRecommendations(riskProfile, inflationRate);

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <ShieldCheckIcon className="w-6 h-6 text-green-500" />
        <h2 className="text-xl font-bold text-white">X-Asset Diversification & Preservation</h2>
      </div>

      <div className="mb-6">
        <label className="text-sm text-gray-400 mb-2 block">Select Risk Profile</label>
        <div className="grid grid-cols-3 gap-3">
          {RISK_PROFILES.map(profile => (
            <button
              key={profile}
              onClick={() => setRiskProfile(profile)}
              className={`py-3 px-4 rounded-lg font-medium transition-colors ${
                riskProfile === profile
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {profile}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-gray-900 rounded-lg p-4 border border-gray-700 mb-6">
        <p className="text-sm text-gray-400 mb-3">Recommended Allocation</p>
        <div className="space-y-3">
          {recommendations.map(rec => (
            <div key={rec.asset} className="bg-gray-800 rounded-lg p-3 border border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-bold">{rec.asset}</span>
                <span className="text-blue-500 font-bold text-lg">{rec.allocation}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all"
                  style={{ width: `${rec.allocation}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-400">{rec.reason}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-4 mb-6">
        <p className="text-sm text-green-500 mb-2">
          💡 Based on {inflationRate}% inflation rate and your {riskProfile.toLowerCase()} risk profile
        </p>
        <p className="text-xs text-gray-400">
          Diversifying into stablecoins can help preserve purchasing power against local currency depreciation
        </p>
      </div>

      <button className="w-full py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-bold shadow-lg">
        Execute Diversification Strategy
      </button>
    </div>
  );
}

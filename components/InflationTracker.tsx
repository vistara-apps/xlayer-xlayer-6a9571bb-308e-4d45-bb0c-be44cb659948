'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { REGIONS } from '@/lib/contracts';
import { getMockInflationData } from '@/lib/mock-data';
import { ChartBarIcon } from '@heroicons/react/24/outline';

export default function InflationTracker() {
  const [selectedRegion, setSelectedRegion] = useState(REGIONS[0]);
  const [inflationData, setInflationData] = useState<any>(null);

  useEffect(() => {
    const data = getMockInflationData(selectedRegion);
    setInflationData(data);
  }, [selectedRegion]);

  if (!inflationData) return null;

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <ChartBarIcon className="w-6 h-6 text-blue-500" />
          <h2 className="text-xl font-bold text-white">Hyperlocal X-Inflation Tracker</h2>
        </div>
        <select
          value={selectedRegion}
          onChange={(e) => setSelectedRegion(e.target.value)}
          className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 font-medium"
        >
          {REGIONS.map(region => (
            <option key={region} value={region}>{region}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
          <p className="text-sm text-gray-400 mb-1">Current Rate</p>
          <p className="text-2xl font-bold text-red-500">{inflationData.currentRate.toFixed(2)}%</p>
        </div>
        <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
          <p className="text-sm text-gray-400 mb-1">Forecast</p>
          <p className="text-2xl font-bold text-blue-500">{inflationData.forecast.toFixed(2)}%</p>
        </div>
        <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
          <p className="text-sm text-gray-400 mb-1">Last Updated</p>
          <p className="text-sm font-medium text-white">
            {new Date(inflationData.lastUpdated).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={inflationData.monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="month" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
              labelStyle={{ color: '#F3F4F6' }}
            />
            <Line type="monotone" dataKey="rate" stroke="#3B82F6" strokeWidth={2} dot={{ fill: '#3B82F6' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-3">
        <p className="text-sm text-blue-500">
          💡 Premium data updated every 5 minutes on X Layer. Fee: 0.05 OKB per query.
        </p>
      </div>
    </div>
  );
}

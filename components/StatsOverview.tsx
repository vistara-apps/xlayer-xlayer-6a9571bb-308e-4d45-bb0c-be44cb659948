'use client';

import { ArrowTrendingUpIcon, BanknotesIcon, ChartBarIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

export default function StatsOverview() {
  const stats = [
    {
      label: 'Total Conversions',
      value: '1,234',
      icon: BanknotesIcon,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500',
    },
    {
      label: 'Avg Inflation Rate',
      value: '5.2%',
      icon: ArrowTrendingUpIcon,
      color: 'text-red-500',
      bgColor: 'bg-red-500',
    },
    {
      label: 'Active Budgets',
      value: '42',
      icon: ChartBarIcon,
      color: 'text-green-500',
      bgColor: 'bg-green-500',
    },
    {
      label: 'Assets Protected',
      value: '$12.5K',
      icon: ShieldCheckIcon,
      color: 'text-green-500',
      bgColor: 'bg-green-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <div key={index} className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 ${stat.bgColor} bg-opacity-10 rounded-lg flex items-center justify-center`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
          </div>
          <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
          <p className="text-sm text-gray-400">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}

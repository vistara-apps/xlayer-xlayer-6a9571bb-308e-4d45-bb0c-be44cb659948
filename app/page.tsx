import Header from '@/components/Header';
import StatsOverview from '@/components/StatsOverview';
import NetworkInfo from '@/components/NetworkInfo';
import CurrencyConverter from '@/components/CurrencyConverter';
import InflationTracker from '@/components/InflationTracker';
import BudgetPlanner from '@/components/BudgetPlanner';
import AssetDiversification from '@/components/AssetDiversification';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            Unlock Real-Time Financial Insights
          </h2>
          <p className="text-gray-400 text-lg">
            Your money's true worth, instantly - powered by X Layer's lightning-fast finality
          </p>
        </div>

        <NetworkInfo />

        <div className="mt-8">
          <StatsOverview />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <CurrencyConverter />
          <InflationTracker />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <BudgetPlanner />
          <AssetDiversification />
        </div>

        <div className="mt-8 bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
          <h3 className="text-lg font-bold text-white mb-4">Why X Layer?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
              <p className="text-blue-500 font-bold mb-2">⚡ 5,000 TPS</p>
              <p className="text-sm text-gray-400">Lightning-fast transaction processing for real-time updates</p>
            </div>
            <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
              <p className="text-green-500 font-bold mb-2">💰 Negligible Fees</p>
              <p className="text-sm text-gray-400">Micro-transactions as low as 0.05 OKB make premium features accessible</p>
            </div>
            <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
              <p className="text-blue-500 font-bold mb-2">🔗 OKX Ecosystem</p>
              <p className="text-sm text-gray-400">Seamless integration with OKX DEX and wallet for instant swaps</p>
            </div>
          </div>
        </div>

        <footer className="mt-12 text-center text-gray-500 text-sm pb-8">
          <p>Built on X Layer (Chain ID: 196) • Powered by OKB</p>
          <p className="mt-2">
            <a 
              href="https://www.okx.com/explorer/xlayer" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-500 hover:text-blue-400 transition-colors"
            >
              View on Block Explorer
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}

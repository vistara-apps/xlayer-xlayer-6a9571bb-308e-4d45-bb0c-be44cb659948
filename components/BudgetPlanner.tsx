'use client';

import { useState } from 'react';
import { PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import { useAccount } from 'wagmi';

interface BudgetItem {
  id: string;
  category: string;
  amount: string;
  adjustedAmount: string;
}

export default function BudgetPlanner() {
  const { isConnected } = useAccount();
  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>([
    { id: '1', category: 'Food & Groceries', amount: '500', adjustedAmount: '525' },
    { id: '2', category: 'Transportation', amount: '200', adjustedAmount: '210' },
  ]);
  const [newCategory, setNewCategory] = useState('');
  const [newAmount, setNewAmount] = useState('');

  const inflationRate = 5.2; // Mock inflation rate

  const addBudgetItem = () => {
    if (!newCategory || !newAmount) return;
    
    const adjusted = (parseFloat(newAmount) * (1 + inflationRate / 100)).toFixed(2);
    const newItem: BudgetItem = {
      id: Date.now().toString(),
      category: newCategory,
      amount: newAmount,
      adjustedAmount: adjusted,
    };
    
    setBudgetItems([...budgetItems, newItem]);
    setNewCategory('');
    setNewAmount('');
  };

  const removeItem = (id: string) => {
    setBudgetItems(budgetItems.filter(item => item.id !== id));
  };

  const totalOriginal = budgetItems.reduce((sum, item) => sum + parseFloat(item.amount), 0);
  const totalAdjusted = budgetItems.reduce((sum, item) => sum + parseFloat(item.adjustedAmount), 0);

  const saveBudget = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }
    // Simulate on-chain transaction
    await new Promise(resolve => setTimeout(resolve, 1500));
    alert('Budget saved on X Layer! Gas fee: ~0.05 OKB');
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-xl">
      <h2 className="text-xl font-bold text-white mb-6">Inflation-Adjusted X-Budgeting</h2>

      <div className="bg-red-500 bg-opacity-10 border border-red-500 rounded-lg p-3 mb-6">
        <p className="text-sm text-red-500">
          ⚠️ Current inflation rate: {inflationRate}% - Your budget has been adjusted accordingly
        </p>
      </div>

      <div className="space-y-3 mb-6">
        {budgetItems.map(item => (
          <div key={item.id} className="bg-gray-900 rounded-lg p-4 border border-gray-700">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-white font-medium">{item.category}</p>
                <div className="flex gap-4 mt-2">
                  <div>
                    <p className="text-xs text-gray-400">Original</p>
                    <p className="text-sm text-gray-300">${item.amount}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Adjusted</p>
                    <p className="text-sm text-green-500 font-medium">${item.adjustedAmount}</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => removeItem(item.id)}
                className="p-2 text-red-500 hover:bg-red-500 hover:bg-opacity-10 rounded-lg transition-colors"
              >
                <TrashIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-900 rounded-lg p-4 border border-gray-700 mb-6">
        <div className="grid grid-cols-2 gap-3 mb-3">
          <input
            type="text"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="Category name"
            className="bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-600 outline-none"
          />
          <input
            type="number"
            value={newAmount}
            onChange={(e) => setNewAmount(e.target.value)}
            placeholder="Amount"
            className="bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-600 outline-none"
          />
        </div>
        <button
          onClick={addBudgetItem}
          className="w-full py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium flex items-center justify-center gap-2"
        >
          <PlusIcon className="w-5 h-5" />
          Add Category
        </button>
      </div>

      <div className="bg-gray-900 rounded-lg p-4 border border-gray-700 mb-6">
        <div className="flex justify-between mb-2">
          <span className="text-gray-400">Total Original</span>
          <span className="text-white font-bold">${totalOriginal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">Total Adjusted</span>
          <span className="text-green-500 font-bold">${totalAdjusted.toFixed(2)}</span>
        </div>
      </div>

      <button
        onClick={saveBudget}
        disabled={!isConnected || budgetItems.length === 0}
        className="w-full py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-bold disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed shadow-lg"
      >
        Save Budget on X Layer
      </button>
    </div>
  );
}

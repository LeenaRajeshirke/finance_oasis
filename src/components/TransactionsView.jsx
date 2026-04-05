import React, { useState } from 'react';
import { Search, Filter, ArrowUpRight, ArrowDownRight, Edit2, Trash2, Download } from 'lucide-react';

const MOCK_TRANSACTIONS = [
  { id: 1, date: 'Apr 3', merchant: 'Netflix', category: 'Streaming', type: 'Income', amount: 15.99 },
  { id: 2, date: 'Apr 3', merchant: 'Amazon', category: 'Shopping', type: 'Expense', amount: -95.10 },
  { id: 3, date: 'Apr 3', merchant: 'Coffee Shop', category: 'Food & Drink', type: 'Expense', amount: -5.50 },
  { id: 4, date: 'Apr 2', merchant: 'Whole Foods', category: 'Groceries', type: 'Expense', amount: -132.10 },
  { id: 5, date: 'Apr 1', merchant: 'Acme Corp', category: 'Salary', type: 'Income', amount: 3200.00 },
  { id: 6, date: 'Mar 30', merchant: 'Uber', category: 'Transport', type: 'Expense', amount: -24.50 },
  { id: 7, date: 'Mar 28', merchant: 'Electric Bill', category: 'Utilities', type: 'Expense', amount: -85.00 },
];

export default function TransactionsView() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = MOCK_TRANSACTIONS.filter(t => 
    t.merchant.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 md:p-8 animate-in fade-in duration-500 pb-24 md:pb-8">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-8 gap-4">
        <header>
          <h2 className="text-2xl font-bold text-app-textMain">Transactions</h2>
          <p className="text-app-textMuted">View and manage your recent activity.</p>
        </header>
        <button className="bg-app-surfaceHover text-app-textMain px-4 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-app-surface transition-colors border border-app-surfaceHover">
          <Download size={18} /> Export
        </button>
      </div>

      <div className="bg-app-surface border border-app-surfaceHover rounded-xl p-4 shadow-lg flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-app-textMuted" />
          <input 
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-app-bg text-app-textMain border border-app-surfaceHover rounded-lg pl-10 pr-4 py-2 outline-none focus:border-app-primary transition-colors"
          />
        </div>
        <div className="flex gap-4">
          <select className="bg-app-bg border border-app-surfaceHover text-app-textMain rounded-lg px-4 py-2 outline-none focus:border-app-primary">
            <option>All Categories</option>
            <option>Food & Drink</option>
            <option>Shopping</option>
            <option>Income</option>
          </select>
          <button className="bg-app-bg border border-app-surfaceHover text-app-textMain px-4 py-2 rounded-lg hover:bg-app-surfaceHover transition-colors flex items-center gap-2">
            <Filter size={18} /> <span className="hidden md:inline">Filters</span>
          </button>
        </div>
      </div>

      <div className="bg-app-surface border border-app-surfaceHover rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-app-surfaceHover bg-app-surfaceHover/30">
                <th className="p-4 text-app-textMuted font-medium text-sm">Date</th>
                <th className="p-4 text-app-textMuted font-medium text-sm">Description</th>
                <th className="p-4 text-app-textMuted font-medium text-sm">Category</th>
                <th className="p-4 text-app-textMuted font-medium text-sm text-right">Amount</th>
                <th className="p-4 text-app-textMuted font-medium text-sm text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((txn) => (
                <tr key={txn.id} className="border-b border-app-surfaceHover/50 hover:bg-app-surfaceHover/20 transition-colors">
                  <td className="p-4 text-sm text-app-textMain">{txn.date}</td>
                  <td className="p-4 text-sm text-app-textMain font-medium flex items-center gap-3">
                    <div className={`p-1.5 rounded-full ${txn.amount > 0 ? 'bg-app-primary/10 text-app-primary' : 'bg-blue-500/10 text-blue-400'}`}>
                      {txn.amount > 0 ? <ArrowDownRight size={16} /> : <ArrowUpRight size={16} />}
                    </div>
                    {txn.merchant}
                  </td>
                  <td className="p-4 text-sm">
                    <span className="bg-app-surfaceHover px-2 py-1 rounded text-app-textMuted text-xs font-medium">
                      {txn.category}
                    </span>
                  </td>
                  <td className={`p-4 text-sm font-bold text-right ${txn.amount > 0 ? 'text-app-primary' : 'text-app-textMain'}`}>
                    {txn.amount > 0 ? '+' : ''}{txn.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                  </td>
                  <td className="p-4 flex justify-center gap-2">
                    <button className="p-1.5 text-app-textMuted hover:text-app-primary hover:bg-app-primary/10 rounded transition-colors">
                      <Edit2 size={16} />
                    </button>
                    <button className="p-1.5 text-app-textMuted hover:text-app-danger hover:bg-app-danger/10 rounded transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-app-textMuted">
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

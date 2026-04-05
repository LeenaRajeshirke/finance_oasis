import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const MOCK_INSIGHTS_DATA = [
  { month: 'Jan', income: 5000, expenses: 3200 },
  { month: 'Feb', income: 5200, expenses: 3400 },
  { month: 'Mar', income: 5100, expenses: 2900 },
  { month: 'Apr', income: 5600, expenses: 3800 },
  { month: 'May', income: 5400, expenses: 3500 },
  { month: 'Jun', income: 5900, expenses: 4100 },
];

const CATEGORY_BREAKDOWN = [
  { name: 'Housing & Rent', amount: 1500, color: 'bg-blue-500', percentage: 40 },
  { name: 'Food & Dining', amount: 600, color: 'bg-app-primary', percentage: 16 },
  { name: 'Transportation', amount: 400, color: 'bg-purple-500', percentage: 11 },
  { name: 'Entertainment', amount: 300, color: 'bg-pink-500', percentage: 8 },
  { name: 'Utilities', amount: 250, color: 'bg-yellow-500', percentage: 7 },
  { name: 'Other', amount: 650, color: 'bg-app-textMuted', percentage: 18 },
];

export default function InsightsView() {
  return (
    <div className="p-4 md:p-8 animate-in fade-in duration-500 pb-24 md:pb-8">
      <header className="mb-8">
        <h2 className="text-2xl font-bold text-app-textMain">Insights & Analytics</h2>
        <p className="text-app-textMuted">Dive deep into your spending habits.</p>
      </header>

      {/* Main Chart */}
      <div className="bg-app-surface border border-app-surfaceHover rounded-xl p-6 shadow-lg mb-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-lg font-bold text-app-textMain">Cash Flow Overview</h3>
            <p className="text-sm text-app-textMuted">Income vs Expenses over time</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-app-primary"></span>
              <span className="text-sm text-app-textMuted">Income</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-500"></span>
              <span className="text-sm text-app-textMuted">Expenses</span>
            </div>
          </div>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MOCK_INSIGHTS_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="month" stroke="#94A3B8" tickLine={false} axisLine={false} />
              <YAxis stroke="#94A3B8" tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '8px' }}
                itemStyle={{ color: '#F8FAFC' }}
              />
              <Area type="monotone" dataKey="income" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" />
              <Area type="monotone" dataKey="expenses" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorExpenses)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Breakdown */}
        <div className="bg-app-surface border border-app-surfaceHover rounded-xl p-6 shadow-lg">
          <h3 className="text-lg font-bold text-app-textMain mb-6">Spending by Category</h3>
          <div className="space-y-6">
            {CATEGORY_BREAKDOWN.map((cat, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-app-textMain font-medium">{cat.name}</span>
                  <div className="text-right">
                    <span className="text-app-textMain font-bold block">${cat.amount}</span>
                    <span className="text-app-textMuted text-xs">{cat.percentage}%</span>
                  </div>
                </div>
                <div className="w-full bg-app-bg rounded-full h-2">
                  <div className={`${cat.color} h-2 rounded-full`} style={{ width: `${cat.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actionable Observations Mock */}
        <div className="bg-app-surface border border-app-surfaceHover rounded-xl p-6 shadow-lg">
          <h3 className="text-lg font-bold text-app-textMain mb-6">Actionable Observations</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 p-3 bg-app-primary/10 rounded-lg border border-app-primary/20">
              <span className="text-xl">💡</span>
              <div>
                <p className="text-app-textMain text-sm font-medium">Dining Out expenses up 20%</p>
                <p className="text-app-textMuted text-xs mt-1">You spent $120 more on food this month. Consider cooking at home to save.</p>
              </div>
            </li>
            <li className="flex items-start gap-3 p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
              <span className="text-xl">⚠️</span>
              <div>
                <p className="text-app-textMain text-sm font-medium">Consider reducing subscriptions</p>
                <p className="text-app-textMuted text-xs mt-1">You have 4 active streaming services ($55/mo).</p>
              </div>
            </li>
            <li className="flex items-start gap-3 p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
              <span className="text-xl">📈</span>
              <div>
                <p className="text-app-textMain text-sm font-medium">Savings rate increased by 5%</p>
                <p className="text-app-textMuted text-xs mt-1">Great job! You saved more. Keep up the good work.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

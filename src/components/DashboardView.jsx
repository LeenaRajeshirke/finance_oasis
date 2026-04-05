import React from 'react';
import { RadialBarChart, RadialBar, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { ArrowUpRight, ArrowDownRight, Wallet, CreditCard, Building, Plus } from 'lucide-react';

const MOCK_TRANSACTIONS = [
  { id: 1, merchant: 'Netflix', category: 'Entertainment', amount: -15.99, date: 'Apr 3' },
  { id: 2, merchant: 'Acme Corp', category: 'Salary', amount: 3200.00, date: 'Apr 1' },
  { id: 3, merchant: 'Whole Foods', category: 'Groceries', amount: -95.10, date: 'Mar 30' },
  { id: 4, merchant: 'Amazon', category: 'Shopping', amount: -45.00, date: 'Mar 29' },
];

const MOCK_FLOW_DATA = [
  { name: 'Mon', value: 4000 }, { name: 'Tue', value: 3000 }, { name: 'Wed', value: 2000 },
  { name: 'Thu', value: 2780 }, { name: 'Fri', value: 1890 }, { name: 'Sat', value: 2390 },
  { name: 'Sun', value: 3490 },
];

export default function DashboardView() {
  return (
    <div className="p-4 md:p-8 animate-in fade-in duration-500">
      <header className="mb-8">
        <h2 className="text-2xl font-bold text-app-textMain">Dashboard</h2>
        <p className="text-app-textMuted">Welcome back! Here's your financial overview.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Total Balance Card */}
        <div className="bg-app-surface border border-app-surfaceHover rounded-xl p-6 shadow-lg lg:col-span-1 drop-shadow-md relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Wallet size={120} />
          </div>
          <h3 className="text-app-textMuted font-medium mb-1 relative z-10">Total Balance</h3>
          <h2 className="text-4xl font-bold text-app-textMain mb-6 relative z-10">$15,340.00</h2>
          
          <div className="flex gap-4 relative z-10">
            <div className="flex items-center text-app-primary bg-app-primary/10 px-3 py-1.5 rounded-lg">
              <ArrowUpRight size={16} className="mr-1" />
              <span className="font-semibold">+3.2%</span>
            </div>
            <div className="flex items-center text-app-textMuted text-sm">
              vs last month
            </div>
          </div>
        </div>

        {/* Cash Flow Mini-Chart Card */}
        <div className="bg-app-surface border border-app-surfaceHover rounded-xl p-6 shadow-lg lg:col-span-2 flex flex-col drop-shadow-md">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-app-textMuted font-medium">Cash Flow Trend</h3>
            <select className="bg-app-bg border border-app-surfaceHover text-sm rounded px-2 py-1 outline-none text-app-textMuted">
              <option>This Week</option>
              <option>This Month</option>
            </select>
          </div>
          <div className="flex-1 min-h-[120px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_FLOW_DATA} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '8px' }}
                  itemStyle={{ color: '#10B981' }}
                />
                <Area type="monotone" dataKey="value" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Linked Accounts Carousel */}
      <h3 className="text-lg font-bold text-app-textMain mb-4">Linked Accounts</h3>
      <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 mb-6">
        <div className="min-w-[240px] bg-gradient-to-br from-app-surface to-app-bg border border-app-surfaceHover rounded-xl p-5 shadow-sm shrink-0 flex flex-col justify-between hover:border-app-primary/50 transition-colors cursor-pointer">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg"><Building size={20} /></div>
            <span className="text-xs font-semibold px-2 py-1 bg-app-surface rounded text-app-textMuted">Checking</span>
          </div>
          <div>
            <p className="text-app-textMuted text-sm mb-1">Chase Bank ••• 4209</p>
            <p className="text-xl font-bold text-app-textMain">$8,450.00</p>
          </div>
        </div>

        <div className="min-w-[240px] bg-gradient-to-br from-app-surface to-app-bg border border-app-surfaceHover rounded-xl p-5 shadow-sm shrink-0 flex flex-col justify-between hover:border-app-primary/50 transition-colors cursor-pointer">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg"><CreditCard size={20} /></div>
            <span className="text-xs font-semibold px-2 py-1 bg-app-surface rounded text-app-textMuted">Credit</span>
          </div>
          <div>
            <p className="text-app-textMuted text-sm mb-1">Amex Platinum ••• 1005</p>
            <p className="text-xl font-bold text-app-textMain">-$1,240.00</p>
          </div>
        </div>

        <div className="min-w-[240px] bg-app-bg border border-dashed border-app-surfaceHover rounded-xl p-5 shrink-0 flex items-center justify-center cursor-pointer hover:border-app-textMuted transition-colors group">
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-app-surface flex items-center justify-center text-app-textMuted group-hover:text-app-primary group-hover:bg-app-primary/10 transition-colors mb-2">
              <Plus size={20} />
            </div>
            <span className="text-sm font-medium text-app-textMuted group-hover:text-app-textMain transition-colors">Add Account</span>
          </div>
        </div>
      </div>

      {/* Grid Layout for Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-24 md:pb-0">
        {/* Recent Activity */}
        <div className="bg-app-surface border border-app-surfaceHover rounded-xl p-6 drop-shadow-md">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-app-textMain">Recent Transactions</h3>
            <button className="text-sm text-app-primary hover:text-app-primaryHover">View All</button>
          </div>
          <div className="space-y-4">
            {MOCK_TRANSACTIONS.map((txn) => (
              <div key={txn.id} className="flex justify-between items-center p-3 hover:bg-app-surfaceHover/30 rounded-lg transition-colors cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-full ${txn.amount > 0 ? 'bg-app-primary/10 text-app-primary' : 'bg-app-bg text-app-textMuted border border-app-surfaceHover'}`}>
                    {txn.amount > 0 ? <ArrowDownRight size={18} /> : <ArrowUpRight size={18} />}
                  </div>
                  <div>
                    <p className="font-semibold text-app-textMain">{txn.merchant}</p>
                    <p className="text-xs text-app-textMuted">{txn.date} • {txn.category}</p>
                  </div>
                </div>
                <div className={`font-bold ${txn.amount > 0 ? 'text-app-primary' : 'text-app-textMain'}`}>
                  {txn.amount > 0 ? '+' : ''}{txn.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Budget Tracker (Radial) */}
        <div className="bg-app-surface border border-app-surfaceHover rounded-xl p-6 drop-shadow-md flex flex-col">
          <h3 className="text-lg font-bold text-app-textMain mb-2">Budget Tracker</h3>
          <p className="text-sm text-app-textMuted mb-6">You've spent 65% of your monthly budget.</p>
          
          <div className="flex-1 flex items-center justify-center relative min-h-[200px]">
             <ResponsiveContainer width="100%" height={250}>
              <RadialBarChart 
                cx="50%" cy="50%" 
                innerRadius="60%" outerRadius="100%" 
                barSize={15} 
                data={[
                  { name: 'Total', value: 100, fill: '#1E293B' }, 
                  { name: 'Spent', value: 65, fill: '#10B981' }
                ]} 
                startAngle={180} endAngle={0}
              >
                <RadialBar minAngle={15} background clockWise dataKey="value" cornerRadius={10} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/4 text-center">
              <span className="block text-3xl font-bold text-app-textMain">65%</span>
              <span className="block text-sm text-app-textMuted mt-1">Spent</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

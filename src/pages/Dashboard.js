import React from 'react';
import { Card } from '../components/ui/Card';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, 
  BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';
import { Download, Coffee, ShoppingBag, CreditCard, TrendingDown, Wallet } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Dashboard = () => {
  const { transactions } = useAppContext();

  const cashFlowData = [
    { year: '2016', netWorth: 4000, cashFlow: 2400 },
    { year: '2017', netWorth: 3000, cashFlow: 1398 },
    { year: '2018', netWorth: 6000, cashFlow: 4800 },
    { year: '2019', netWorth: 2780, cashFlow: 3908 },
    { year: '2020', netWorth: 8900, cashFlow: 4800 },
    { year: '2021', netWorth: 10900, cashFlow: 8800 },
    { year: '2022', netWorth: 12000, cashFlow: 9300 },
    { year: '2023', netWorth: 10000, cashFlow: 7500 },
    { year: '2024', netWorth: 15300, cashFlow: 10500 },
  ];

  const merchantsData = [
    { name: 'Netflix', value: 48, fill: '#3B82F6' },
    { name: 'Amazon', value: 36, fill: '#14B8A6' },
    { name: 'Whole', value: 12, fill: '#FBBF24' },
    { name: 'Shell', value: 9, fill: '#F43F5E' },
    { name: 'Uber', value: 8, fill: '#A855F7' },
    { name: 'Misc', value: 5, fill: '#64748B' },
  ];

  // Modified to show Total Expense vs Total Balance
  const pieData = [
    { name: 'Total Expense', value: 7330, fill: '#F43F5E' },
    { name: 'Total Balance', value: 15340, fill: '#3B82F6' }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-8">
      <h1 className="text-2xl font-light text-app-textMain uppercase tracking-widest text-center sm:text-left">Dashboard</h1>
      
      {/* Top Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex flex-col items-center sm:items-start p-4 py-6 sm:py-4">
          <p className="text-sm text-app-textMuted uppercase mb-1 font-semibold tracking-wider">Total Balance</p>
          <h2 className="text-3xl font-bold font-mono text-app-textMain">$15,340.00</h2>
        </Card>
        <Card className="flex flex-col items-center sm:items-start p-4 py-6 sm:py-4">
          <p className="text-sm text-app-textMuted uppercase mb-1 font-semibold tracking-wider">Income</p>
          <div className="flex items-center">
            <h2 className="text-3xl font-bold font-mono text-app-primary">$1,240.00</h2>
            <span className="ml-2 font-bold text-xs text-app-primary bg-app-primary/10 px-2 py-0.5 rounded-md border border-app-primary/20">+5.2%</span>
          </div>
        </Card>
        <Card className="flex flex-col items-center sm:items-start p-4 py-6 sm:py-4">
          <p className="text-sm text-app-textMuted uppercase mb-1 font-semibold tracking-wider">Expenses</p>
          <h2 className="text-3xl font-bold font-mono text-app-danger">$7,330.00</h2>
        </Card>
        <Card className="flex flex-col items-center sm:items-start p-4 py-6 sm:py-4">
          <p className="text-sm text-app-textMuted uppercase mb-1 font-semibold tracking-wider">Net Worth</p>
          <div className="flex items-center">
            <h2 className="text-3xl font-bold font-mono text-app-textMain">$15,340.00</h2>
            <span className="ml-2 font-bold text-xs text-app-primary bg-app-primary/10 px-2 py-0.5 rounded-md border border-app-primary/20">+5.2%</span>
          </div>
        </Card>
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-auto">
        {/* Spending Pattern */}
        <Card title="Spending Pattern" className="col-span-1 border border-app-border relative overflow-hidden min-h-[350px]">
          <div className="relative w-full h-full flex flex-col justify-center space-y-6 sm:space-y-4 px-2 py-6 sm:py-8 z-10 mx-auto max-w-[280px] sm:max-w-none">
             
             {/* All bubbles made the same size w-20 h-20 globally for visual density */}
             <div className="flex items-center group transition-transform hover:scale-105 origin-left">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-teal-500/10 border-2 border-teal-500 flex items-center justify-center shadow-[0_0_15px_rgba(20,184,166,0.3)] shrink-0">
                   <Coffee className="w-8 h-8 sm:w-10 sm:h-10 text-teal-500" />
                </div>
                <div className="ml-5 flex flex-col">
                   <span className="text-app-textMain font-bold text-lg">Food & Drink</span>
                   <span className="text-teal-500 font-mono text-lg sm:text-xl font-semibold">-$850.00</span>
                </div>
             </div>

             <div className="flex items-center group transition-transform hover:scale-105 origin-left sm:pl-8">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-orange-500/10 border-2 border-orange-500 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.3)] shrink-0">
                   <ShoppingBag className="w-8 h-8 sm:w-10 sm:h-10 text-orange-500" />
                </div>
                <div className="ml-5 flex flex-col">
                   <span className="text-app-textMain font-bold text-lg">Shopping</span>
                   <span className="text-orange-500 font-mono text-lg sm:text-xl font-semibold">-$420.50</span>
                </div>
             </div>

             <div className="flex items-center group transition-transform hover:scale-105 origin-left sm:pl-16">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-blue-500/10 border-2 border-blue-500 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.3)] shrink-0">
                   <CreditCard className="w-8 h-8 sm:w-10 sm:h-10 text-blue-500" />
                </div>
                <div className="ml-5 flex flex-col">
                   <span className="text-app-textMain font-bold text-lg">Utilities</span>
                   <span className="text-blue-500 font-mono text-lg sm:text-xl font-semibold">-$120.00</span>
                </div>
             </div>
          </div>
          
          <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>
        </Card>

        {/* Cash Flow Trend */}
        <Card title="Cash Flow Trend" className="col-span-1 lg:col-span-2">
          {/* Using a fixed height here to prevent "shivering" caused by flex expanding unpredictably */}
          <div style={{ height: "300px", width: "100%" }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={cashFlowData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorNetWorth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCashFlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#14B8A6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="year" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => val === 0 ? '' : val} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text-main)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--text-main)' }}
                />
                <Area type="monotone" dataKey="netWorth" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorNetWorth)" />
                <Area type="monotone" dataKey="cashFlow" stroke="#14B8A6" strokeWidth={3} fillOpacity={1} fill="url(#colorCashFlow)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-auto">
        {/* Recent Transactions */}
        <Card title="Recent Transactions" action={<button className="text-app-primary font-bold flex items-center text-sm hover:text-app-textMain transition-colors"><Download className="w-4 h-4 mr-1 hidden sm:block" /> Export</button>} className="flex flex-col min-h-[350px]">
          <div className="flex-1 overflow-x-auto overflow-y-auto w-full mt-2">
            <div className="min-w-[340px]">
               <table className="w-full text-sm">
                 <thead className="text-xs text-app-textMuted uppercase bg-app-surface pb-3 block w-full border-b border-app-border mb-2">
                   <tr className="flex py-2 w-full">
                     <th className="font-semibold text-left flex-1" style={{ flexBasis: '80px', flexGrow: 0 }}>Date</th>
                     <th className="font-semibold text-left flex-1">Transaction</th>
                     <th className="font-semibold text-right flex-1" style={{ flexBasis: '80px', flexGrow: 0 }}>Amount</th>
                   </tr>
                 </thead>
                 <tbody className="space-y-3 block h-[260px] overflow-y-auto scrollbar-hide w-full">
                   {transactions.slice(0, 5).map((t, idx) => (
                     <tr key={idx} className="flex pb-3 items-center hover:bg-app-surfaceHover transition-colors border-b border-app-border/30 w-full px-1">
                       <td className="text-app-textMuted text-xs" style={{ flexBasis: '80px', flexGrow: 0 }}>
                          {new Date(t.date).toLocaleDateString('en-US', {month: 'short', day: 'numeric'})}
                       </td>
                       <td className="flex-1 truncate text-app-textMain font-medium pr-2">
                          {t.description}
                          <p className="text-[10px] text-app-textMuted block sm:hidden">{t.category}</p>
                       </td>
                       <td className={`text-right font-mono font-bold ${t.type === 'Income' ? 'text-app-primary' : 'text-app-textMain'}`} style={{ flexBasis: '80px', flexGrow: 0 }}>
                         {t.type === 'Income' ? '+' : '-'}${Math.abs(t.amount).toFixed(0)}
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
            </div>
          </div>
        </Card>

        {/* Balance Tracker as Overview */}
        <Card title="Activity Overview" className="min-h-[350px]">
           <div className="flex flex-col items-center justify-center h-full relative p-4">
              <div style={{ height: "200px", width: "100%" }}>
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                       <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          innerRadius="65%"
                          outerRadius="95%"
                          paddingAngle={5}
                          dataKey="value"
                          stroke="none"
                       >
                          {pieData.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                       </Pie>
                       <RechartsTooltip contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '8px', color: 'var(--text-main)', border: 'none' }} />
                    </PieChart>
                 </ResponsiveContainer>
              </div>
              
              {/* Inner Circle Label representing total activity volume */}
              <div className="absolute top-[35%] flex flex-col items-center justify-center pointer-events-none">
                 <span className="text-app-textMuted text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-1">Total</span>
                 <span className="text-app-textMain font-mono font-bold text-sm sm:text-lg mt-0.5">$22,670</span>
              </div>
              
              {/* Sub-legend strictly mapping Total Expense vs Balance */}
              <div className="flex flex-col w-full space-y-3 mt-6 pt-4 border-t border-app-border/50">
                 <div className="flex justify-between items-center group bg-app-surfaceHover/50 p-2 rounded-md">
                    <div className="flex items-center">
                       <TrendingDown className="w-5 h-5 text-app-danger mr-2" />
                       <span className="text-app-textMain font-medium text-xs sm:text-sm">Total expense this month</span>
                    </div>
                    <span className="text-app-danger font-mono font-bold text-sm">-$7,330</span>
                 </div>
                 
                 <div className="flex justify-between items-center group bg-blue-500/10 border border-blue-500/20 p-2 rounded-md">
                    <div className="flex items-center">
                       <Wallet className="w-5 h-5 text-blue-500 mr-2" />
                       <span className="text-app-textMain font-medium text-xs sm:text-sm">Total balance this month</span>
                    </div>
                    <span className="text-blue-500 font-mono font-bold text-sm">+$15,340</span>
                 </div>
              </div>
           </div>
        </Card>

        {/* Top Merchants */}
        <Card title="Top Merchants" className="min-h-[350px]">
           <div style={{ height: "280px", width: "100%" }}>
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={merchantsData} layout="vertical" margin={{ top: 10, right: 10, left: -5, bottom: 0 }}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                    <RechartsTooltip cursor={{fill: 'var(--surface-hover)'}} contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '8px', color: 'var(--text-main)', border: 'none' }} />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                       {merchantsData.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={entry.fill} />
                       ))}
                    </Bar>
                 </BarChart>
              </ResponsiveContainer>
           </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;

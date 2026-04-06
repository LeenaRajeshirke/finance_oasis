import React from 'react';
import { Card } from '../components/ui/Card';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, Legend,
  AreaChart, Area,
} from 'recharts';
import { TrendingUp, TrendingDown, ShieldAlert, Info } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Insights = () => {
  const { role } = useAppContext();

  const handleAddTransactionClick = () => {
    if (role === 'user') {
      window.alert("Alert: User account cannot add transactions. You need Admin privileges.");
    } else {
       console.log("Admin opening add transaction modal...");
    }
  };

  const spendingBreakdown = [
    { name: 'Food', bar1: 30, bar2: 12 },
    { name: 'Shop', bar1: 20, bar2: 15 },
    { name: 'House', bar1: 25, bar2: 22 },
    { name: 'Tran', bar1: 10, bar2: 8 },
    { name: 'Debt', bar1: 35, bar2: 24 },
    { name: 'Util', bar1: 15, bar2: 12 },
    { name: 'Other', bar1: 5, bar2: 10 },
  ];

  const yoyCashFlow = [
    { year: '2016', netWorth: 2000, cashFlow: 1000 },
    { year: '2017', netWorth: 4000, cashFlow: 2000 },
    { year: '2018', netWorth: 8000, cashFlow: 3000 },
    { year: '2019', netWorth: 12000, cashFlow: 5000 },
    { year: '2020', netWorth: 10000, cashFlow: 6000 },
    { year: '2021', netWorth: 15000, cashFlow: 8000 },
    { year: '2022', netWorth: 18000, cashFlow: 10000 },
    { year: '2023', netWorth: 25000, cashFlow: 12000 },
    { year: '2024', netWorth: 35000, cashFlow: 15000 },
  ];

  const monthlyCompare = [
    { name: 'Apr', target: 20, actual: 15 },
    { name: 'May', target: 30, actual: 25 },
    { name: 'Jun', target: 15, actual: 10 },
    { name: 'Jul', target: 25, actual: 35 },
    { name: 'Aug', target: 40, actual: 30 },
    { name: 'Sep', target: 20, actual: 25 },
  ];

  const VarianceBar = ({ label, percentage, amount, color }) => (
    <div className="mb-4">
      <div className="flex justify-between text-xs mb-1 font-semibold tracking-wide text-app-textMuted">
        <span>{label}</span>
        <span className={amount.startsWith('+') ? 'text-app-primary' : 'text-app-danger'}>{amount}</span>
      </div>
      <div className="w-full h-2.5 rounded-full bg-app-surfaceHover overflow-hidden border border-app-border">
        <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${percentage}%`, backgroundColor: color }}></div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-8">
      <h1 className="text-2xl font-light text-app-textMain uppercase tracking-widest">Insights</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-auto min-h-[400px]">
        <Card title="Detailed Spending Breakdown" className="min-h-[300px]">
           <ResponsiveContainer width="100%" height={300}>
              <BarChart data={spendingBreakdown} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                 <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                 <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
                 <RechartsTooltip cursor={{fill: 'var(--surface-hover)'}} contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '8px', color: 'var(--text-main)' }} />
                 <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '14px', fontWeight: 'bold' }}/>
                 <Bar dataKey="bar1" name="Current Month" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                 <Bar dataKey="bar2" name="Previous Month" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              </BarChart>
           </ResponsiveContainer>
        </Card>

        <Card title="Year-over-Year Cash Flow" className="min-h-[300px]">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={yoyCashFlow} margin={{ top: 20, right: 0, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorYoyNetWorth" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorYoyCashFlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="year" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val/1000}k`} />
              <RechartsTooltip contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '8px', color: 'var(--text-main)' }} />
              <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '14px', fontWeight: 'bold' }}/>
              <Area type="monotone" dataKey="netWorth" name="Net Worth" stroke="#3B82F6" fillOpacity={1} fill="url(#colorYoyNetWorth)" strokeWidth={2} />
              <Area type="monotone" dataKey="cashFlow" name="Cash Flow" stroke="#10B981" fillOpacity={1} fill="url(#colorYoyCashFlow)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-auto min-h-[340px]">
         <Card title="Monthly Goal Comparison" className="min-h-[300px]">
            <div className="text-xs text-app-textMuted mb-2 px-2 flex items-center">
               <Info className="w-4 h-4 mr-1 text-blue-400" /> Compares your target spending vs actual spending.
            </div>
            <ResponsiveContainer width="100%" height={230}>
              <BarChart data={monthlyCompare} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                 <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                 <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                 <RechartsTooltip cursor={{fill: 'var(--surface-hover)'}} contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '8px', color: 'var(--text-main)' }} />
                 <Legend verticalAlign="top" height={30} iconType="circle" wrapperStyle={{ fontSize: '12px' }}/>
                 <Bar dataKey="target" name="Target Budget" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                 <Bar dataKey="actual" name="Actual Spend" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
         </Card>

         <Card 
            title="Budget Variances" 
            className="min-h-[300px]"
            action={
               <button 
                  onClick={handleAddTransactionClick}
                  className="text-xs font-bold bg-app-primary text-white hover:bg-app-primaryHover px-4 py-1.5 rounded-md shadow-sm transition-colors"
               >
                  Add Transaction
               </button>
            }
         >
            <div className="flex flex-col justify-center h-full py-4 px-2">
               <VarianceBar label="Master Budget Overview" percentage={80} amount="+$12,000.00" color="#3B82F6" />
               <VarianceBar label="Housing & Rent Allowance" percentage={95} amount="-$150.00" color="#F43F5E" />
               <VarianceBar label="Discretionary Spend" percentage={60} amount="+$1,200.00" color="#F59E0B" />
               <VarianceBar label="Long-term Savings Match" percentage={45} amount="+$500.00" color="#10B981" />
            </div>
         </Card>

         <Card title="Actionable Observations" className="border-app-border border-2 overflow-hidden relative min-h-[300px]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="flex flex-col h-[280px] overflow-y-auto px-2 py-4 z-10 relative scrollbar-hide space-y-3">
               
               <div className="flex bg-orange-500/10 border border-orange-500/30 p-3 rounded-lg">
                  <ShieldAlert className="w-5 h-5 text-orange-500 mr-3 shrink-0" />
                  <div>
                     <h4 className="text-app-textMain font-bold text-sm">Action Required: Subscriptions</h4>
                     <p className="text-xs text-app-textMuted mt-1">You have 3 inactive subscriptions costing $45/mo. Cancel to save $540/yr.</p>
                  </div>
               </div>

               <div className="flex bg-red-500/10 border border-red-500/30 p-3 rounded-lg">
                  <TrendingDown className="w-5 h-5 text-red-500 mr-3 shrink-0" />
                  <div>
                     <h4 className="text-app-textMain font-bold text-sm">Warning: Budget Exceeded</h4>
                     <p className="text-xs text-app-textMuted mt-1">Dining Out expenses are up 20% compared to last month. Limit dining out this week.</p>
                  </div>
               </div>

               <div className="flex bg-teal-500/10 border border-teal-500/30 p-3 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-teal-500 mr-3 shrink-0" />
                  <div>
                     <h4 className="text-app-textMain font-bold text-sm">Success Track</h4>
                     <p className="text-xs text-app-textMuted mt-1 mb-1">Savings rate increased by 12% over Q1. You are on track to hit the $5k goal by May!</p>
                  </div>
               </div>
            </div>
         </Card>
      </div>
    </div>
  );
};

export default Insights;

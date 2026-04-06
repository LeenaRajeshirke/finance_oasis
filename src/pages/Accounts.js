import React from 'react';
import { Card } from '../components/ui/Card';
import { CreditCard, Wallet, Building, ArrowUpRight, ArrowDownRight, MoreHorizontal } from 'lucide-react';

const Accounts = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-6xl mx-auto pb-8">
      <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-end gap-3">
         <h1 className="text-2xl font-light text-app-textMain uppercase tracking-widest">Linked Accounts</h1>
         <button className="bg-app-primary text-white font-bold py-2 px-4 rounded-lg shadow-sm hover:bg-app-primaryHover transition-colors w-full sm:w-auto">
            + Link New Account
         </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Checking */}
        <div className="flex flex-col space-y-4">
           <Card className="bg-gradient-to-br from-blue-900 to-blue-950 border border-blue-500/30">
              <div className="flex justify-between items-start mb-6">
                 <div>
                    <p className="text-sm text-blue-200 uppercase tracking-widest font-semibold">Main Checking</p>
                    <p className="text-lg font-bold font-mono text-white tracking-widest mt-1">**** **** **** 4321</p>
                 </div>
                 <Wallet className="w-8 h-8 text-blue-400 opacity-80 shrink-0 ml-2" />
              </div>
              <p className="text-sm text-blue-200 mb-1">Available Balance</p>
              <h2 className="text-3xl md:text-4xl font-bold font-mono text-white">$8,240.00</h2>
              <div className="flex space-x-2 mt-6">
                 <button className="flex-1 bg-blue-500/20 hover:bg-blue-500/40 text-blue-50 py-2 rounded-md text-sm font-semibold transition-colors border border-blue-500/20">Transfer Details</button>
              </div>
           </Card>

           <Card title="Recent Activity" action={<MoreHorizontal className="w-5 h-5 text-app-textMuted cursor-pointer"/>}>
              <div className="space-y-4 pt-2">
                 <div className="flex justify-between items-center pb-3 border-b border-app-border">
                    <div className="flex items-center">
                       <div className="bg-app-surfaceHover p-2 rounded-lg mr-3 shadow-sm"><ArrowDownRight className="w-4 h-4 text-app-danger" /></div>
                       <div><p className="text-app-textMain font-bold text-sm">Whole Foods</p><p className="text-xs text-app-textMuted">Groceries</p></div>
                    </div>
                    <p className="text-app-textMain font-mono font-bold">-$192.10</p>
                 </div>
                 <div className="flex justify-between items-center pb-3 border-b border-app-border">
                    <div className="flex items-center">
                       <div className="bg-app-surfaceHover p-2 rounded-lg mr-3 shadow-sm"><ArrowUpRight className="w-4 h-4 text-app-primary" /></div>
                       <div><p className="text-app-textMain font-bold text-sm">Payroll Deposit</p><p className="text-xs text-app-textMuted">Income</p></div>
                    </div>
                    <p className="text-app-primary font-mono font-bold">+$4,200.00</p>
                 </div>
              </div>
           </Card>
        </div>

        {/* Credit Card */}
        <div className="flex flex-col space-y-4">
           <Card className="bg-gradient-to-br from-purple-900 to-purple-950 border border-purple-500/30">
              <div className="flex justify-between items-start mb-6">
                 <div>
                    <p className="text-sm text-purple-200 uppercase tracking-widest font-semibold">Rewards Credit</p>
                    <p className="text-lg font-bold font-mono text-white tracking-widest mt-1">**** **** **** 8842</p>
                 </div>
                 <CreditCard className="w-8 h-8 text-purple-400 opacity-80 shrink-0 ml-2" />
              </div>
              <p className="text-sm text-purple-200 mb-1">Current Balance</p>
              <h2 className="text-3xl md:text-4xl font-bold font-mono text-white">$1,240.00</h2>
              
              <div className="mt-6 border-t border-purple-500/30 pt-4">
                 <div className="flex justify-between items-end text-xs text-purple-200 mb-2 font-medium">
                    <span>Credit Utilization</span>
                    <span><span className="font-bold text-white text-sm">$1,240</span> / $10,000</span>
                 </div>
                 <div className="w-full bg-purple-950/50 rounded-full h-2 border border-purple-500/20">
                    <div className="bg-purple-400 h-full rounded-full shadow-[0_0_10px_#c084fc]" style={{ width: '12%' }}></div>
                 </div>
              </div>
           </Card>

           <Card title="Pending Charges" action={<MoreHorizontal className="w-5 h-5 text-app-textMuted cursor-pointer"/>}>
              <div className="space-y-4 pt-2">
                 <div className="flex justify-between items-center pb-3 border-b border-app-border opacity-80">
                    <div className="flex items-center">
                       <div className="bg-app-surfaceHover p-2 rounded-lg mr-3 shadow-sm"><CreditCard className="w-4 h-4 text-app-textMuted" /></div>
                       <div><p className="text-app-textMain font-bold text-sm">Uber <span className="text-app-textMuted font-normal text-xs ml-1 italic">*Pending</span></p><p className="text-xs text-app-textMuted">Transport</p></div>
                    </div>
                    <p className="text-app-textMain font-mono font-bold">-$24.50</p>
                 </div>
                 <div className="flex justify-between items-center pb-3 border-b border-app-border opacity-80">
                    <div className="flex items-center">
                       <div className="bg-app-surfaceHover p-2 rounded-lg mr-3 shadow-sm"><CreditCard className="w-4 h-4 text-app-textMuted" /></div>
                       <div><p className="text-app-textMain font-bold text-sm">Netflix</p><p className="text-xs text-app-textMuted">Subscription</p></div>
                    </div>
                    <p className="text-app-textMain font-mono font-bold">-$15.99</p>
                 </div>
              </div>
           </Card>
        </div>

        {/* High Yield Savings */}
        <div className="flex flex-col space-y-4">
           <Card className="bg-gradient-to-br from-teal-900 to-teal-950 border border-teal-500/30">
              <div className="flex justify-between items-start mb-6">
                 <div>
                    <p className="text-sm text-teal-200 uppercase tracking-widest font-semibold">High Yield Savings</p>
                    <p className="text-lg font-bold font-mono text-white tracking-widest mt-1">**** **** **** 1129</p>
                 </div>
                 <Building className="w-8 h-8 text-teal-400 opacity-80 shrink-0 ml-2" />
              </div>
              <p className="text-sm text-teal-200 mb-1">Available Balance</p>
              <h2 className="text-3xl md:text-4xl font-bold font-mono text-white">$12,340.00</h2>
              
              <div className="mt-6 border-t border-teal-500/30 pt-4 flex justify-between items-center">
                 <div>
                    <p className="text-xs text-teal-200 font-medium">Current APY</p>
                    <p className="font-bold text-white text-lg mt-0.5">4.50%</p>
                 </div>
                 <div className="text-right">
                    <p className="text-xs text-teal-200 font-medium">YTD Interest</p>
                    <p className="font-bold text-teal-300 text-lg mt-0.5">+$310.45</p>
                 </div>
              </div>
           </Card>

           <Card title="Savings Goals" action={<button className="text-app-primary text-xs font-bold uppercase hover:underline">Edit</button>}>
              <div className="space-y-6 pt-2">
                 <div>
                    <div className="flex justify-between items-end text-sm text-app-textMain font-semibold mb-2">
                       <span>Emergency Fund</span>
                       <span className="text-xs font-mono"><span className="text-app-primary font-bold text-sm">$10k</span> / $15k</span>
                    </div>
                    <div className="w-full bg-app-surfaceHover rounded-full h-2.5 border border-app-border">
                       <div className="bg-teal-500 h-full rounded-full transition-all duration-1000" style={{ width: '66%' }}></div>
                    </div>
                 </div>
                 <div>
                    <div className="flex justify-between items-end text-sm text-app-textMain font-semibold mb-2">
                       <span>Vacation</span>
                       <span className="text-xs font-mono"><span className="text-blue-500 font-bold text-sm">$2.3k</span> / $5k</span>
                    </div>
                    <div className="w-full bg-app-surfaceHover rounded-full h-2.5 border border-app-border">
                       <div className="bg-blue-500 h-full rounded-full transition-all duration-1000" style={{ width: '45%' }}></div>
                    </div>
                 </div>
              </div>
           </Card>
        </div>

      </div>
    </div>
  );
};

export default Accounts;

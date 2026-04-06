import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Search, Download, Edit2, Trash2, Shield, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Transactions = () => {
  const { role, toggleRole, transactions, deleteTransaction } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');

  const exportCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = transactions.map(t => [t.date, t.description, t.category, t.type, t.amount]);
    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "transactions.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredTransactions = transactions.filter(t => 
    t.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-8">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
         <h1 className="text-2xl font-light text-app-textMain uppercase tracking-widest">Transactions</h1>
         
         <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <div className="flex items-center bg-app-surface border border-app-border rounded-lg p-1">
               <button 
                 onClick={toggleRole}
                 className={`flex-1 sm:flex-none px-3 py-1 flex justify-center items-center rounded-md text-sm font-medium transition-colors ${role === 'user' ? 'bg-app-surfaceHover text-app-textMain shadow-sm' : 'text-app-textMuted'}`}
               >
                 <User className="w-4 h-4 mr-1" /> User Mode
               </button>
               <button 
                 onClick={toggleRole}
                 className={`flex-1 sm:flex-none px-3 py-1 flex justify-center items-center rounded-md text-sm font-medium transition-colors ${role === 'admin' ? 'bg-app-primary/10 text-app-primary border border-app-primary/20 shadow-sm' : 'text-app-textMuted'}`}
               >
                 <Shield className="w-4 h-4 mr-1" /> Admin Mode
               </button>
            </div>
            
            <button onClick={exportCSV} className="flex justify-center items-center bg-app-surface hover:bg-app-surfaceHover text-app-textMain px-4 py-2 rounded-lg border border-app-border transition-colors text-sm font-medium shadow-sm">
               <Download className="w-4 h-4 mr-2" /> Export
            </button>
         </div>
      </div>

      <Card title="Filters">
        <div className="flex flex-col md:flex-row gap-4 mb-6 items-end">
          <div className="w-full md:w-auto md:flex-1 relative">
             <Search className="w-4 h-4 absolute left-3 top-3 text-app-textMuted" />
             <input 
               type="text" 
               placeholder="Search by category..." 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="w-full bg-app-bg border border-app-border rounded-md pl-9 pr-3 py-2 text-sm text-app-textMain focus:outline-none focus:border-app-primary" 
             />
          </div>
          <div className="w-full md:w-40 shrink-0">
             <select className="w-full bg-app-bg border border-app-border rounded-md px-3 py-2 text-sm text-app-textMain focus:outline-none focus:border-app-primary">
               <option>Income/Expense</option>
               <option>Income</option>
               <option>Expense</option>
             </select>
          </div>
          <div className="w-full md:w-40 shrink-0">
             <select className="w-full bg-app-bg border border-app-border rounded-md px-3 py-2 text-sm text-app-textMain focus:outline-none focus:border-app-primary">
               <option>Last Week</option>
               <option>Last Month</option>
               <option>Last Year</option>
             </select>
          </div>
        </div>

        <div className="overflow-x-auto border-t border-app-border pt-2 rounded-b-xl">
          <div className="min-w-[800px]">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-app-textMuted border-b border-app-border/70 uppercase tracking-widest bg-app-surfaceHover/30">
                <tr>
                  <th className="py-4 px-4 font-semibold flex items-center"><input type="checkbox" className="mr-2 rounded border-app-border bg-app-bg"/> Date</th>
                  <th className="py-4 px-4 font-semibold">Description (Merchant)</th>
                  <th className="py-4 px-4 font-semibold">Category</th>
                  <th className="py-4 px-4 font-semibold">Type</th>
                  <th className="py-4 px-4 font-semibold text-right">Amount</th>
                  {role === 'admin' && (
                    <th className="py-4 px-4 font-semibold text-right">Actions</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((t) => (
                  <tr key={t.id} className="border-b border-app-border/30 hover:bg-app-surfaceHover/50 transition-colors">
                    <td className="py-4 px-4 text-app-textMuted flex items-center font-medium whitespace-nowrap">
                      <input type="checkbox" className="mr-2 rounded border-app-border bg-app-bg"/> 
                      {new Date(t.date).toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'})}
                    </td>
                    <td className="py-4 px-4 text-app-textMain font-medium">{t.description}</td>
                    <td className="py-4 px-4">
                       <span className={`px-2.5 py-1 rounded-md text-xs font-bold tracking-wide border whitespace-nowrap ${t.category.includes('Food') ? 'bg-orange-500/10 text-orange-600 border-orange-500/20' : 'bg-app-primary/10 text-app-primary border-app-primary/20'}`}>
                          {t.category}
                       </span>
                    </td>
                    <td className="py-4 px-4 text-app-textMuted font-medium">{t.type}</td>
                    <td className={`py-4 px-4 text-right font-mono font-bold whitespace-nowrap ${t.type === 'Income' ? 'text-app-textMain' : 'text-app-danger'}`}>
                      {t.type === 'Income' ? '' : '-'}${Math.abs(t.amount).toFixed(2)}
                    </td>
                    {role === 'admin' && (
                      <td className="py-4 px-4 text-right">
                         <div className="flex justify-end space-x-2">
                            <button className="p-1.5 bg-app-surface hover:bg-blue-500/10 rounded-md text-app-textMuted hover:text-blue-500 border border-transparent hover:border-blue-500/30 transition-all shadow-sm" title="Edit">
                               <Edit2 className="w-4 h-4" />
                            </button>
                            <button onClick={() => deleteTransaction(t.id)} className="p-1.5 bg-app-surface hover:bg-red-500/10 rounded-md text-app-textMuted hover:text-app-danger border border-transparent hover:border-red-500/30 transition-all shadow-sm" title="Delete">
                               <Trash2 className="w-4 h-4" />
                            </button>
                         </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Transactions;

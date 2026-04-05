import React from 'react';
import { Home, LineChart, List, CreditCard, Settings } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Home', icon: Home },
  { id: 'accounts', label: 'Accounts', icon: CreditCard },
  { id: 'transactions', label: 'Transactions', icon: List },
  { id: 'insights', label: 'Insights', icon: LineChart },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <nav className="fixed bottom-0 w-full bg-app-surface border-t border-app-surfaceHover z-50 md:left-0 md:top-0 md:h-screen md:w-64 md:border-t-0 md:border-r flex md:flex-col">
      {/* Brand logo (only visible on desktop) */}
      <div className="hidden md:flex items-center px-6 py-8 border-b border-app-surfaceHover">
        <div className="w-8 h-8 rounded bg-app-primary flex items-center justify-center mr-3">
          <span className="text-white font-bold text-xl">F</span>
        </div>
        <h1 className="text-xl font-bold tracking-tight text-app-textMain">FINANCE<span className="text-app-primary">OASIS</span></h1>
      </div>

      {/* Nav Items */}
      <div className="flex-1 flex md:flex-col justify-around md:justify-start px-2 py-3 md:px-4 md:py-6 gap-2">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex flex-col md:flex-row items-center justify-center md:justify-start p-2 md:px-4 md:py-3 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-app-surfaceHover text-app-primary' 
                  : 'text-app-textMuted hover:bg-app-surfaceHover/50 hover:text-app-textMain'
              }`}
            >
              <Icon 
                size={22} 
                className={`mb-1 md:mb-0 md:mr-4 transition-colors ${
                  isActive ? 'text-app-primary' : 'text-app-textMuted group-hover:text-app-textMain'
                }`} 
              />
              <span className={`text-xs md:text-base font-medium ${isActive ? 'text-app-textMain' : ''}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Wallet, CreditCard, PieChart, Settings, Gem } from 'lucide-react';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Accounts', path: '/accounts', icon: Wallet },
  { name: 'Transactions', path: '/transactions', icon: CreditCard },
  { name: 'Insights', path: '/insights', icon: PieChart },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export const Sidebar = () => {
  return (
    <div className="hidden md:flex flex-col w-64 border-r border-app-border bg-app-surface transition-colors duration-200">
      <div className="h-16 flex items-center px-6 font-bold text-xl text-app-textMain transition-colors duration-200 border-b border-app-border">
        <Gem className="w-6 h-6 mr-3 text-app-primary" />
        <span className="bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent tracking-wider">FINANCE OASIS</span>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-lg transition-colors font-medium border border-transparent ${
                isActive 
                  ? 'bg-app-primary/10 text-app-primary border-app-primary/20 shadow-sm' 
                  : 'text-app-textMuted hover:bg-app-surfaceHover hover:text-app-textMain'
              }`
            }
          >
            <item.icon className="w-5 h-5 mr-3" />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export const MobileNavBar = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-app-surface border-t border-app-border z-50 flex justify-around items-center px-2">
      {navItems.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center w-full h-full p-1 ${
              isActive 
                ? 'text-app-primary' 
                : 'text-app-textMuted hover:text-app-textMain'
            }`
          }
        >
          <item.icon className="w-6 h-6 mb-1" />
          <span className="text-[10px] uppercase font-bold tracking-wider">{item.name}</span>
        </NavLink>
      ))}
    </div>
  );
};

import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import InsightsView from './components/InsightsView';
import TransactionsView from './components/TransactionsView';
import AccountsSettingsView from './components/AccountsSettingsView';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderView = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView />;
      case 'insights': return <InsightsView />;
      case 'transactions': return <TransactionsView />;
      case 'accounts': return <AccountsSettingsView />;
      case 'settings': return <AccountsSettingsView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-app-bg text-app-textMain">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-y-auto md:ml-64 relative">
        <div className="max-w-7xl mx-auto w-full">
          {renderView()}
        </div>
      </main>
    </div>
  );
}

export default App;

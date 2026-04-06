import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AppProvider } from './context/AppContext';
import { Sidebar, MobileNavBar } from './components/layout/Sidebar';
import { TopMenu } from './components/layout/TopMenu';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Insights from './pages/Insights';
import Accounts from './pages/Accounts';
import Settings from './pages/Settings';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <Router>
          <div className="flex h-screen overflow-hidden bg-app-bg text-app-textMain transition-colors duration-200">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0 pb-16 md:pb-0 relative">
              <TopMenu />
              <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 bg-app-bg">
                <div className="max-w-[1600px] mx-auto w-full pb-6">
                  <Routes>
                    <Route path="/" element={<Navigate to="/dashboard" />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/accounts" element={<Accounts />} />
                    <Route path="/transactions" element={<Transactions />} />
                    <Route path="/insights" element={<Insights />} />
                    <Route path="/settings" element={<Settings />} />
                  </Routes>
                </div>
              </main>
              <MobileNavBar />
            </div>
          </div>
        </Router>
      </AppProvider>
    </ThemeProvider>
  );
}

export default App;
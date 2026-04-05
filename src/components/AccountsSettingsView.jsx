import React, { useState } from 'react';
import { CreditCard, Shield, Bell, User, Lock, ExternalLink } from 'lucide-react';

export default function AccountsSettingsView() {
  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(false);

  return (
    <div className="p-4 md:p-8 animate-in fade-in duration-500 pb-24 md:pb-8">
      <header className="mb-8">
        <h2 className="text-2xl font-bold text-app-textMain">Accounts & Settings</h2>
        <p className="text-app-textMuted">Manage your payment methods and preferences.</p>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        
        {/* Left Column: Accounts */}
        <div className="space-y-6">
          <div className="bg-app-surface border border-app-surfaceHover rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-app-textMain mb-6 flex items-center gap-2">
              <CreditCard size={20} className="text-app-primary" /> Payment Methods
            </h3>
            
            <div className="space-y-4">
              {/* Card 1 */}
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-xl p-5 relative overflow-hidden group hover:border-app-primary/50 transition-colors cursor-pointer">
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-app-primary/10 rounded-full blur-2xl group-hover:bg-app-primary/20 transition-all"></div>
                <div className="flex justify-between items-center mb-6 relative z-10">
                  <span className="text-white font-bold tracking-wider text-lg">VISA</span>
                  <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded font-medium">Primary</span>
                </div>
                <div className="space-y-1 relative z-10">
                  <p className="text-slate-400 text-xs">Card Number</p>
                  <p className="text-slate-200 font-mono tracking-widest">•••• •••• •••• 4209</p>
                </div>
                <div className="flex justify-between items-end mt-4 relative z-10">
                  <div>
                    <p className="text-slate-400 text-xs">Cardholder</p>
                    <p className="text-slate-200 text-sm">Rajesh Kumar</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs">Expires</p>
                    <p className="text-slate-200 text-sm">12/25</p>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-gradient-to-br from-app-surfaceHover to-app-surface border border-app-surfaceHover rounded-xl p-5 relative overflow-hidden group hover:border-purple-500/50 transition-colors cursor-pointer">
                 <div className="absolute -right-10 -top-10 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all"></div>
                <div className="flex justify-between items-center mb-6 relative z-10">
                  <span className="text-white font-bold tracking-wider text-lg">MasterCard</span>
                </div>
                <div className="space-y-1 relative z-10">
                  <p className="text-slate-400 text-xs">Card Number</p>
                  <p className="text-slate-200 font-mono tracking-widest">•••• •••• •••• 1005</p>
                </div>
                <div className="flex justify-between items-end mt-4 relative z-10">
                  <div>
                    <p className="text-slate-400 text-xs">Cardholder</p>
                    <p className="text-slate-200 text-sm">Rajesh Kumar</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs">Expires</p>
                    <p className="text-slate-200 text-sm">08/28</p>
                  </div>
                </div>
              </div>

              <button className="w-full py-3 border border-dashed border-app-surfaceHover rounded-xl text-app-textMuted hover:text-app-textMain hover:border-app-textMuted transition-colors flex justify-center items-center gap-2">
                <CreditCard size={18} /> Add New Card
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Settings Form */}
        <div className="space-y-6">
          <div className="bg-app-surface border border-app-surfaceHover rounded-xl p-6 shadow-lg">
             <h3 className="text-lg font-bold text-app-textMain mb-6 flex items-center gap-2">
              <User size={20} className="text-app-primary" /> Profile Settings
            </h3>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-app-textMuted mb-1">First Name</label>
                  <input type="text" defaultValue="Rajesh" className="w-full bg-app-bg border border-app-surfaceHover rounded-lg px-4 py-2 text-app-textMain outline-none focus:border-app-primary transition-colors" />
                </div>
                <div>
                  <label className="block text-xs text-app-textMuted mb-1">Last Name</label>
                  <input type="text" defaultValue="Kumar" className="w-full bg-app-bg border border-app-surfaceHover rounded-lg px-4 py-2 text-app-textMain outline-none focus:border-app-primary transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-app-textMuted mb-1">Email Address</label>
                <input type="email" defaultValue="rajesh.k@example.com" className="w-full bg-app-bg border border-app-surfaceHover rounded-lg px-4 py-2 text-app-textMain outline-none focus:border-app-primary transition-colors" />
              </div>
              <button className="bg-app-primary hover:bg-app-primaryHover text-white px-6 py-2 rounded-lg font-medium transition-colors mt-2">
                Save Changes
              </button>
            </form>
          </div>

          <div className="bg-app-surface border border-app-surfaceHover rounded-xl p-6 shadow-lg">
             <h3 className="text-lg font-bold text-app-textMain mb-6 flex items-center gap-2">
              <Bell size={20} className="text-app-primary" /> Notifications
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-app-textMain font-medium">Push Notifications</p>
                  <p className="text-xs text-app-textMuted mt-0.5">Receive alerts on your device for every transaction.</p>
                </div>
                <button 
                  onClick={() => setPushEnabled(!pushEnabled)}
                  className={`w-11 h-6 rounded-full relative transition-colors duration-200 ${pushEnabled ? 'bg-app-primary' : 'bg-app-bg border border-app-surfaceHover'}`}
                >
                  <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform duration-200 ${pushEnabled ? 'translate-x-5' : 'translate-x-0'}`}></span>
                </button>
              </div>
              <hr className="border-app-surfaceHover" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-app-textMain font-medium">Email Summaries</p>
                  <p className="text-xs text-app-textMuted mt-0.5">Receive weekly financial summaries via email.</p>
                </div>
                <button 
                  onClick={() => setEmailEnabled(!emailEnabled)}
                  className={`w-11 h-6 rounded-full relative transition-colors duration-200 ${emailEnabled ? 'bg-app-primary' : 'bg-app-bg border border-app-surfaceHover'}`}
                >
                  <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform duration-200 ${emailEnabled ? 'translate-x-5' : 'translate-x-0'}`}></span>
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

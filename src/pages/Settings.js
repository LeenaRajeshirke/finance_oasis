import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { useTheme } from '../context/ThemeContext';
import { useAppContext } from '../context/AppContext';
import { Moon, Sun, User, Shield, Bell, Lock, UserCircle, Key, CreditCard } from 'lucide-react';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const { role, toggleRole } = useAppContext();
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile Settings', icon: UserCircle },
    { id: 'preferences', label: 'Preferences', icon: Sun },
    { id: 'security', label: 'Security & Access', icon: Key },
    { id: 'billing', label: 'Billing & Plan', icon: CreditCard },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-5xl mx-auto pb-8">
      <h1 className="text-2xl font-light text-app-textMain uppercase tracking-widest mb-8">Settings</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
         <div className="w-full md:w-64 shrink-0 flex flex-col space-y-1">
            {tabs.map((tab) => (
               <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-4 py-3 rounded-lg font-medium transition-all ${
                     activeTab === tab.id 
                     ? 'bg-app-primary/10 text-app-primary border border-app-primary/30 shadow-sm' 
                     : 'text-app-textMuted hover:bg-app-surfaceHover hover:text-app-textMain border border-transparent'
                  }`}
               >
                  <tab.icon className="w-5 h-5 mr-3" />
                  {tab.label}
               </button>
            ))}
         </div>

         <div className="flex-1">
            {activeTab === 'profile' && (
               <Card title="Personal Information" className="space-y-6 border-app-border">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 pb-6 border-b border-app-border">
                     <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-app-primary to-blue-500 p-1 shrink-0">
                        <div className="w-full h-full rounded-full bg-app-surface flex items-center justify-center text-2xl font-bold text-app-textMain">
                           JD
                        </div>
                     </div>
                     <div>
                        <button className="bg-app-surfaceHover hover:bg-app-border border border-app-border text-app-textMain px-4 py-2 rounded-md font-semibold text-sm transition-colors mb-2">Change Avatar</button>
                        <p className="text-xs text-app-textMuted">JPG, GIF or PNG. Max size of 800K</p>
                     </div>
                  </div>

                  <form className="space-y-4 pt-2">
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                           <label className="block text-sm font-semibold text-app-textMuted mb-1">First Name</label>
                           <input type="text" defaultValue="John" className="w-full bg-app-surfaceHover border border-app-border rounded-md px-4 py-2.5 text-app-textMain focus:outline-none focus:border-app-primary" />
                        </div>
                        <div>
                           <label className="block text-sm font-semibold text-app-textMuted mb-1">Last Name</label>
                           <input type="text" defaultValue="Doe" className="w-full bg-app-surfaceHover border border-app-border rounded-md px-4 py-2.5 text-app-textMain focus:outline-none focus:border-app-primary" />
                        </div>
                     </div>
                     <div>
                        <label className="block text-sm font-semibold text-app-textMuted mb-1">Email Address</label>
                        <input type="email" defaultValue="johndoe@example.com" className="w-full bg-app-surfaceHover border border-app-border rounded-md px-4 py-2.5 text-app-textMain focus:outline-none focus:border-app-primary" />
                     </div>
                     <div className="pt-4 flex justify-end">
                        <button type="button" className="bg-app-primary hover:bg-app-primaryHover text-white px-6 py-2.5 rounded-lg font-bold shadow-sm transition-colors w-full sm:w-auto">Save Changes</button>
                     </div>
                  </form>
               </Card>
            )}

            {activeTab === 'preferences' && (
               <Card title="Application Preferences" className="border-app-border">
                  <div className="space-y-6">
                     <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-app-border gap-4">
                        <div className="flex items-start">
                           {theme === 'dark' ? <Moon className="w-6 h-6 mr-4 text-app-primary mt-1 shrink-0" /> : <Sun className="w-6 h-6 mr-4 text-orange-500 mt-1 shrink-0" />}
                           <div>
                              <p className="text-app-textMain font-bold text-lg">Appearance Theme</p>
                              <p className="text-sm text-app-textMuted max-w-md">Customize how Finance Oasis looks on your device.</p>
                           </div>
                        </div>
                        <button onClick={toggleTheme} className="w-full sm:w-auto px-5 py-2.5 bg-app-surface border border-app-border rounded-lg font-bold text-app-textMain capitalize shadow-sm hover:bg-app-surfaceHover transition-colors">
                           Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
                        </button>
                     </div>

                     <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-app-border gap-4">
                        <div className="flex items-start">
                           <Bell className="w-6 h-6 mr-4 text-blue-500 mt-1 shrink-0" />
                           <div>
                              <p className="text-app-textMain font-bold text-lg">Email Notifications</p>
                              <p className="text-sm text-app-textMuted max-w-md">Receive weekly insight reports and large transaction alerts.</p>
                           </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                           <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                           <div className="w-11 h-6 bg-app-surfaceHover peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-app-primary border border-app-border"></div>
                        </label>
                     </div>
                  </div>
               </Card>
            )}

            {activeTab === 'security' && (
               <Card title="Access & Security" className="border-app-border">
                  <div className="space-y-6">
                     <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-app-border gap-4">
                        <div className="flex items-start">
                           <Shield className="w-6 h-6 mr-4 text-app-danger mt-1 shrink-0" />
                           <div>
                              <p className="text-app-textMain font-bold text-lg">Developer Role Emulation</p>
                              <p className="text-sm text-app-textMuted max-w-md">Currently emulating as <span className="uppercase text-app-textMain font-bold">{role}</span>. Admins have power to edit and delete records.</p>
                           </div>
                        </div>
                        <button onClick={toggleRole} className={`w-full sm:w-auto px-5 py-2.5 border rounded-lg font-bold flex justify-center items-center transition-colors shadow-sm ${role === 'admin' ? 'bg-app-primary/10 text-app-primary border-app-primary/50' : 'bg-app-surface text-app-textMain border-app-border hover:bg-app-surfaceHover'}`}>
                           {role === 'admin' ? <Shield className="w-4 h-4 mr-2"/> : <User className="w-4 h-4 mr-2"/>}
                           Switch Role
                        </button>
                     </div>

                     <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-app-border gap-4">
                        <div className="flex items-start">
                           <Lock className="w-6 h-6 mr-4 text-purple-500 mt-1 shrink-0" />
                           <div>
                              <p className="text-app-textMain font-bold text-lg">Two-Factor Authentication</p>
                              <p className="text-sm text-app-textMuted max-w-md">We highly recommend you enabling 2FA for maximum account security.</p>
                           </div>
                        </div>
                        <button className="w-full sm:w-auto px-5 py-2.5 bg-app-surface border border-app-border rounded-lg font-bold text-app-textMain shadow-sm hover:bg-app-surfaceHover transition-colors">
                           Enable 2FA
                        </button>
                     </div>
                  </div>
               </Card>
            )}

            {activeTab === 'billing' && (
               <Card title="Subscription Plan" className="border-app-border">
                  <div className="bg-gradient-to-br from-blue-900 to-app-bg border border-blue-500/30 rounded-xl p-6 mb-6">
                     <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-white tracking-widest">PRO PLAN</h3>
                        <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs font-bold border border-blue-500/30">ACTIVE</span>
                     </div>
                     <p className="text-white text-3xl font-bold font-mono mb-6">$12.99 <span className="text-sm font-normal text-blue-200">/ month</span></p>
                     
                     <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                        <button className="bg-blue-500 hover:bg-blue-400 text-white font-bold px-6 py-2 rounded-lg transition-colors shadow-sm text-center">Manage Plan</button>
                        <button className="bg-black/20 hover:bg-black/40 border border-white/20 text-white font-bold px-6 py-2 rounded-lg transition-colors shadow-sm text-center">Cancel</button>
                     </div>
                  </div>
               </Card>
            )}
         </div>
      </div>
    </div>
  );
};

export default Settings;

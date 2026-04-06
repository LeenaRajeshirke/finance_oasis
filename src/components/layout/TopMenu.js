import React, { useState, useRef, useEffect } from 'react';
import { Moon, Sun, Bell, AlertTriangle, Gem } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const TopMenu = () => {
  const { theme, toggleTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    if (showNotifications) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showNotifications]);

  return (
    <div className="h-16 flex items-center justify-between px-4 md:px-8 bg-app-surface border-b border-app-border z-10 transition-colors duration-200">
      <div className="flex items-center">
        <Gem className="md:hidden w-6 h-6 mr-2 text-app-primary" />
        <span className="md:hidden font-bold tracking-wider text-app-textMain bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">FINANCE OASIS</span>
      </div>
      
      <div className="flex items-center space-x-2 md:space-x-4">
        {/* Notification Bell */}
        <div className="relative" ref={notificationRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-full hover:bg-app-surfaceHover text-app-textMain relative flex items-center justify-center transition-colors border border-transparent hover:border-app-border"
          >
            <Bell className="w-5 h-5 md:w-6 md:h-6" />
            <span className="absolute top-1 right-1 w-2 h-2 md:w-2.5 md:h-2.5 bg-app-danger rounded-full border border-app-surface"></span>
          </button>
          
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 md:w-80 bg-app-surface border border-app-border rounded-lg shadow-2xl overflow-hidden z-50">
               <div className="p-3 border-b border-app-border bg-app-surfaceHover/50">
                  <h3 className="font-semibold text-app-textMain">Notifications</h3>
               </div>
               <div className="p-4 bg-app-bg">
                  <div className="flex items-start">
                     <AlertTriangle className="w-5 h-5 md:w-6 md:h-6 text-app-danger mr-3 shrink-0" />
                     <div>
                        <p className="text-sm font-semibold text-app-textMain">High Spending Alert</p>
                        <p className="text-xs md:text-sm text-app-textMuted mt-1">Your Food & Drink expense is above the $500 monthly threshold.</p>
                     </div>
                  </div>
               </div>
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme} 
          className="p-2 mr-2 md:mr-0 rounded-full hover:bg-app-surfaceHover text-app-textMain flex items-center justify-center transition-colors border border-transparent hover:border-app-border"
          title="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5 md:w-6 md:h-6" /> : <Moon className="w-5 h-5 md:w-6 md:h-6" />}
        </button>
        
        {/* User Avatar */}
        <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-tr from-app-primary to-blue-500 p-[2px] ml-1 md:ml-2 shrink-0">
           <div className="w-full h-full rounded-full bg-app-surface flex items-center justify-center text-xs md:text-sm font-bold text-app-textMain transition-colors">
              JD
           </div>
        </div>
      </div>
    </div>
  );
};

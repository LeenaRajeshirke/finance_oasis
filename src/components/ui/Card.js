import React from 'react';

export const Card = ({ children, className = '', title, action }) => {
  return (
    <div className={`bg-app-surface border border-app-border rounded-2xl flex flex-col overflow-hidden shadow-sm transition-colors duration-200 ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-app-border/50">
          {title && <h3 className="font-semibold text-app-textMuted text-sm uppercase tracking-wider">{title}</h3>}
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="p-5 flex-1 flex flex-col">
        {children}
      </div>
    </div>
  );
};

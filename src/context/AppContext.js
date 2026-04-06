import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

const initialTransactions = [
  { id: 1, date: '2025-04-03', description: 'Netflix Subscription', category: 'Streaming', type: 'Expense', amount: -15.99 },
  { id: 2, date: '2025-04-03', description: 'Amazon Purchases', category: 'Shopping', type: 'Expense', amount: -95.10 },
  { id: 3, date: '2025-04-03', description: 'Local Coffee Shop', category: 'Food & Drink', type: 'Expense', amount: -30.00 },
  { id: 4, date: '2025-04-02', description: 'Whole Foods Market', category: 'Food & Drink', type: 'Expense', amount: -192.10 },
  { id: 5, date: '2025-04-01', description: 'Tech Corp Salary', category: 'Income', type: 'Income', amount: 4200.00 },
  { id: 6, date: '2025-03-28', description: 'Uber Rides', category: 'Transport', type: 'Expense', amount: -45.50 },
  { id: 7, date: '2025-03-15', description: 'Electric Bill', category: 'Utilities', type: 'Expense', amount: -120.00 },
  { id: 8, date: '2025-02-10', description: 'Freelance Design', category: 'Income', type: 'Income', amount: 850.00 },
  { id: 9, date: '2025-02-05', description: 'Nike Store', category: 'Shopping', type: 'Expense', amount: -130.00 },
  { id: 10, date: '2024-12-15', description: 'Holiday Gifts', category: 'Shopping', type: 'Expense', amount: -450.00 },
];

export const AppProvider = ({ children }) => {
  const [role, setRole] = useState('user'); // 'user' or 'admin'
  const [transactions, setTransactions] = useState(initialTransactions);

  const deleteTransaction = (id) => {
    if (role === 'admin') {
      setTransactions(prev => prev.filter(t => t.id !== id));
    }
  };

  const toggleRole = () => setRole(prev => prev === 'user' ? 'admin' : 'user');

  return (
    <AppContext.Provider value={{ 
      role, 
      toggleRole, 
      transactions, 
      setTransactions,
      deleteTransaction
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Transaction, Budget, Goal, AppState } from './types';

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: '1', amount: 4500, type: 'INCOME', category: 'Salary 薪水', date: new Date().toISOString(), notes: 'Monthly Salary 月薪', paymentMethod: 'Bank Account 银行账户' },
  { id: '2', amount: 120, type: 'EXPENSE', category: 'Food 餐饮', date: new Date().toISOString(), notes: 'Groceries 杂货', paymentMethod: 'Credit Card 信用卡' },
  { id: '3', amount: 65, type: 'EXPENSE', category: 'Transport 交通', date: new Date(Date.now() - 86400000).toISOString(), notes: 'Uber', paymentMethod: 'Credit Card 信用卡' },
  { id: '4', amount: 300, type: 'EXPENSE', category: 'Bills 账单', date: new Date(Date.now() - 172800000).toISOString(), notes: 'Electricity 电费', paymentMethod: 'Bank Account 银行账户' },
  { id: '5', amount: 50, type: 'EXPENSE', category: 'Entertainment 娱乐', date: new Date(Date.now() - 259200000).toISOString(), notes: 'Movie 电影', paymentMethod: 'Digital Wallet 数字钱包' },
  { id: '6', amount: 800, type: 'INCOME', category: 'Freelance 兼职', date: new Date(Date.now() - 345600000).toISOString(), notes: 'Design Work 设计工作', paymentMethod: 'Bank Account 银行账户' },
];

const INITIAL_BUDGETS: Budget[] = [
  { id: '1', category: 'Food 餐饮', limit: 600 },
  { id: '2', category: 'Transport 交通', limit: 200 },
  { id: '3', category: 'Shopping 购物', limit: 400 },
  { id: '4', category: 'Bills 账单', limit: 500 },
];

const INITIAL_GOALS: Goal[] = [
  { id: '1', name: 'Emergency Fund 应急基金', targetAmount: 10000, currentAmount: 4500, deadline: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString() },
  { id: '2', name: 'MacBook Pro', targetAmount: 2400, currentAmount: 800, deadline: new Date(Date.now() + 10000000000).toISOString() },
];

interface AppContextType extends AppState {
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  updateBudget: (b: Budget) => void;
  addGoal: (g: Omit<Goal, 'id' | 'currentAmount'>) => void;
  updateGoal: (id: string, amountToAdd: number) => void;
  deleteGoal: (id: string) => void;
  toggleDarkMode: () => void;
  setCurrency: (c: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('moneyflow_state');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return {
      transactions: INITIAL_TRANSACTIONS,
      budgets: INITIAL_BUDGETS,
      goals: INITIAL_GOALS,
      currency: 'USD',
      isDarkMode: false,
    };
  });

  useEffect(() => {
    localStorage.setItem('moneyflow_state', JSON.stringify(state));
    if (state.isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state]);

  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    setState(s => ({
      ...s,
      transactions: [{ ...t, id: crypto.randomUUID() }, ...s.transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    }));
  };

  const deleteTransaction = (id: string) => {
    setState(s => ({
      ...s,
      transactions: s.transactions.filter(t => t.id !== id)
    }));
  };

  const updateBudget = (b: Budget) => {
    setState(s => {
      const idx = s.budgets.findIndex(x => x.category === b.category);
      if (idx >= 0) {
        const newBudgets = [...s.budgets];
        newBudgets[idx] = b;
        return { ...s, budgets: newBudgets };
      }
      return { ...s, budgets: [...s.budgets, b] };
    });
  };

  const addGoal = (g: Omit<Goal, 'id' | 'currentAmount'>) => {
    setState(s => ({
      ...s,
      goals: [...s.goals, { ...g, id: crypto.randomUUID(), currentAmount: 0 }]
    }));
  };

  const updateGoal = (id: string, amountToAdd: number) => {
    setState(s => ({
      ...s,
      goals: s.goals.map(g => g.id === id ? { ...g, currentAmount: g.currentAmount + amountToAdd } : g)
    }));
  };

  const deleteGoal = (id: string) => {
    setState(s => ({ ...s, goals: s.goals.filter(g => g.id !== id) }));
  };

  const toggleDarkMode = () => setState(s => ({ ...s, isDarkMode: !s.isDarkMode }));
  const setCurrency = (currency: string) => setState(s => ({ ...s, currency }));

  return (
    <AppContext.Provider value={{
      ...state,
      addTransaction,
      deleteTransaction,
      updateBudget,
      addGoal,
      updateGoal,
      deleteGoal,
      toggleDarkMode,
      setCurrency
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppStore() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppStore must be used within AppProvider');
  return context;
}

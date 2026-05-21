import React, { useMemo } from 'react';
import { useAppStore } from '../store';
import { formatCurrency, formatDate, CATEGORY_COLORS } from '../utils';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowDownRight, Wallet, Target, ChevronRight, TrendingUp } from 'lucide-react';
import { ViewState } from '../types';

export default function Dashboard({ onViewChange }: { onViewChange: (v: ViewState) => void }) {
  const { transactions, goals, currency } = useAppStore();

  const { balance, income, expense, recentTransactions } = useMemo(() => {
    let inc = 0;
    let exp = 0;
    
    transactions.forEach(t => {
      if (t.type === 'INCOME') inc += t.amount;
      else exp += t.amount;
    });

    return {
      balance: inc - exp,
      income: inc,
      expense: exp,
      recentTransactions: transactions.slice(0, 5)
    };
  }, [transactions]);

  const topGoal = goals[0];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="p-6 pt-12"
    >
      <header className="flex justify-between items-center mb-6">
        <div>
          <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Good Morning 早上好,</p>
          <h1 className="text-2xl font-display font-bold dark:text-white">User用户</h1>
        </div>
        <div className="w-12 h-12 bg-gray-200 dark:bg-gray-800 rounded-full flex items-center justify-center overflow-hidden border-2 border-white dark:border-gray-700 shadow-sm">
           <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-full h-full object-cover" />
        </div>
      </header>

      {/* Balance Card */}
      <motion.div 
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="balance-card p-6 mb-8 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-primary/20 blur-3xl mix-blend-screen pointer-events-none gap-2"></div>
        <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-24 h-24 rounded-full bg-accent/20 blur-2xl mix-blend-screen pointer-events-none"></div>
        
        <div className="relative z-10">
          <p className="text-sm text-gray-300 font-medium mb-2 flex items-center gap-2">
            <Wallet size={16} /> Total Balance 总余额
          </p>
          <h2 className="text-4xl font-display font-bold tracking-tight mb-8">
            {formatCurrency(balance, currency)}
          </h2>

          <div className="flex gap-4">
            <div className="flex-1 bg-white/10 rounded-2xl p-4 backdrop-blur-md">
              <div className="flex items-center gap-2 text-primary mb-1">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                  <ArrowUpRight size={14} />
                </div>
                <span className="text-xs font-semibold">Income 收入</span>
              </div>
              <p className="font-semibold text-lg">{formatCurrency(income, currency)}</p>
            </div>
            <div className="flex-1 bg-white/10 rounded-2xl p-4 backdrop-blur-md">
              <div className="flex items-center gap-2 text-white/90 mb-1">
                <div className="w-6 h-6 rounded-full flex items-center justify-center bg-white/20">
                  <ArrowDownRight size={14} />
                </div>
                <span className="text-xs font-semibold">Expense 支出</span>
              </div>
              <p className="font-semibold text-lg">{formatCurrency(expense, currency)}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Goal Preview */}
      <section className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-lg dark:text-white">Savings Goal & Budget 储蓄与预算</h3>
          <button onClick={() => onViewChange('budgets')} className="text-primary text-sm font-medium flex items-center">
            Budgets 预算 <ChevronRight size={16} />
          </button>
        </div>
        
        {topGoal && (
        <div className="card p-5 mb-8">
          <div className="flex justify-between items-start mb-3">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-500">
                  <Target size={20} />
               </div>
               <div>
                 <h4 className="font-medium text-gray-900 dark:text-white">{topGoal.name}</h4>
                 <p className="text-xs text-gray-500 dark:text-gray-400">Target 目标: {formatCurrency(topGoal.targetAmount, currency)}</p>
               </div>
             </div>
             <span className="text-sm font-bold text-gray-900 dark:text-white">
                {Math.round((topGoal.currentAmount / topGoal.targetAmount) * 100)}%
             </span>
          </div>
          
          <div className="mt-4 space-y-2">
            <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, (topGoal.currentAmount / topGoal.targetAmount) * 100)}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="bg-primary h-full rounded-full"
              />
            </div>
            <div className="flex justify-between text-xs text-gray-500 font-medium">
              <span>{formatCurrency(topGoal.currentAmount, currency)}</span>
              <span>{formatCurrency(topGoal.targetAmount - topGoal.currentAmount, currency)} left 剩余</span>
            </div>
          </div>
        </div>
        )}
      </section>

      {/* Recent Transactions */}
      <section className="card p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-lg dark:text-white">Transactions 交易记录</h3>
          <div className="flex gap-2">
            <button onClick={() => onViewChange('calendar')} className="p-2 -mr-2 text-gray-400 hover:text-gray-900 dark:hover:text-white" aria-label="Calendar">
               <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>
            </button>
            <button onClick={() => onViewChange('analytics')} className="p-2 -mr-2 text-gray-400 hover:text-gray-900 dark:hover:text-white" aria-label="Analytics">
              <TrendingUp size={18} />
            </button>
          </div>
        </div>
        
        <div className="space-y-3">
          {recentTransactions.map((tx, idx) => {
            const isIncome = tx.type === 'INCOME';
            const color = CATEGORY_COLORS[tx.category] || '#6B7280';
            
            return (
               <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                key={tx.id} 
                className="flex items-center justify-between"
              >
                 <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-lg" style={{ backgroundColor: `${color}20`, color }}>
                      {tx.category.charAt(0)}
                   </div>
                   <div>
                     <h4 className="font-medium text-gray-900 dark:text-white">{tx.category}</h4>
                     <p className="text-xs text-gray-500 dark:text-gray-400">{formatDate(tx.date)}</p>
                   </div>
                 </div>
                 <div className={`font-semibold ${isIncome ? 'text-primary' : 'text-gray-900 dark:text-white'}`}>
                   {isIncome ? '+' : '-'}{formatCurrency(tx.amount, currency)}
                 </div>
               </motion.div>
            )
          })}
          {recentTransactions.length === 0 && (
            <p className="text-center text-gray-500 dark:text-gray-400 py-8">No transactions yet 暂无交易记录.</p>
          )}
        </div>
      </section>
    </motion.div>
  );
}

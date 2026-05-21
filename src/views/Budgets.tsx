import React, { useMemo } from 'react';
import { useAppStore } from '../store';
import { motion } from 'motion/react';
import { formatCurrency, CATEGORY_COLORS } from '../utils';

export default function Budgets() {
  const { budgets, transactions, currency } = useAppStore();

  const budgetProgress = useMemo(() => {
    return budgets.map(b => {
      let spent = 0;
      transactions.forEach(t => {
        if (t.type === 'EXPENSE' && t.category === b.category) {
          spent += t.amount;
        }
      });
      return { ...b, spent, remaining: b.limit - spent };
    });
  }, [budgets, transactions]);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-6 pt-12 pb-24"
    >
      <header className="mb-8">
        <h1 className="text-2xl font-display font-bold dark:text-white">Budgets 预算</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage monthly limits 管理每月限额</p>
      </header>

      <div className="space-y-6">
        {budgetProgress.map((b, idx) => {
          const progress = Math.min(100, (b.spent / b.limit) * 100);
          const isWarning = progress >= 80 && progress < 100;
          const isOver = progress >= 100;
          const color = CATEGORY_COLORS[b.category] || '#3ECF8E';

          return (
            <motion.div 
              key={b.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="card p-5"
            >
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white" style={{ backgroundColor: `${color}80` }}>
                    {b.category.charAt(0)}
                  </div>
                  <h3 className="font-semibold dark:text-white">{b.category}</h3>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${isOver ? 'text-expense dark:text-red-400' : 'dark:text-white'}`}>
                    {formatCurrency(b.remaining > 0 ? b.remaining : 0, currency)}
                  </p>
                  <p className="text-xs text-gray-400">Remaining 剩余</p>
                </div>
              </div>

              <div className="space-y-2">
                 <div className="w-full h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div 
                      className={`h-full rounded-full ${isOver ? 'bg-expense' : isWarning ? 'bg-warning' : ''}`}
                      style={{ backgroundColor: (!isOver && !isWarning) ? color : undefined }}
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                 </div>
                 <div className="flex justify-between text-xs text-gray-500 font-medium">
                   <span>Spent 已流出: {formatCurrency(b.spent, currency)}</span>
                   <span>Limit 限额: {formatCurrency(b.limit, currency)}</span>
                 </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

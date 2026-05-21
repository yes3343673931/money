import React from 'react';
import { useAppStore } from '../store';
import { motion } from 'motion/react';
import { formatCurrency, CATEGORY_COLORS } from '../utils';

export default function Goals() {
  const { goals, currency } = useAppStore();

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-6 pt-12 pb-24"
    >
      <header className="mb-8">
        <h1 className="text-2xl font-display font-bold dark:text-white">Savings Goals 储蓄目标</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Plan for your future 规划您的未来</p>
      </header>

      <div className="space-y-6">
        {goals.map((goal, idx) => {
          const progress = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
          
          return (
            <motion.div 
              key={goal.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="card p-6 relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-semibold text-lg dark:text-white mb-1">{goal.name}</h3>
                  <p className="text-xs text-gray-400">By 截止 {new Date(goal.deadline).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                   <p className="font-display font-bold text-lg dark:text-white">{progress}%</p>
                </div>
              </div>

              {/* Circular Progress Variation or Standard Bar */}
              <div className="relative pt-4">
                 <div className="w-full h-3 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-accent rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                    />
                 </div>
                 
                 <div className="flex justify-between items-center mt-3 text-sm font-medium">
                   <span className="text-accent">{formatCurrency(goal.currentAmount, currency)}</span>
                   <span className="text-gray-400">Target 目标: {formatCurrency(goal.targetAmount, currency)}</span>
                 </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                 <button className="py-2.5 rounded-xl border-2 border-gray-100 dark:border-gray-700 font-semibold text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors dark:text-white">
                   Withdraw 提取
                 </button>
                 <button className="py-2.5 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-semibold text-sm hover:opacity-90 transition-opacity">
                   Quick Add 快速存入
                 </button>
              </div>
            </motion.div>
          );
        })}

        <button className="w-full py-4 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-700 text-gray-500 dark:text-gray-400 font-medium flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
          <span>+ Create New Goal 创建新目标</span>
        </button>
      </div>
    </motion.div>
  );
}

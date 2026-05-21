import React, { useMemo, useState } from 'react';
import { useAppStore } from '../store';
import { motion } from 'motion/react';
import { formatCurrency, CATEGORY_COLORS } from '../utils';

export default function CalendarView() {
  const { transactions, currency } = useAppStore();
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);

  // Generate simple mock calendar days for current month
  const calendarDays = useMemo(() => {
    const today = new Date();
    const days = [];
    for (let i = 1; i <= 30; i++) {
      const d = new Date(today.getFullYear(), today.getMonth(), i);
      const dateStr = d.toISOString().split('T')[0];
      const hasTx = transactions.some(t => t.date.startsWith(dateStr));
      days.push({
        date: d,
        dateStr,
        dayNum: i,
        hasTx
      });
    }
    return days;
  }, [transactions]);

  const selectedTransactions = transactions.filter(t => t.date.startsWith(selectedDate));

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-6 pt-12 pb-24"
    >
      <header className="mb-8">
        <h1 className="text-2xl font-display font-bold dark:text-white">Calendar 日历</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Daily expense history 每日支出历史</p>
      </header>

      <div className="card p-6 mb-8">
        <div className="grid grid-cols-7 gap-1 text-center mb-2">
          {['S 日', 'M 一', 'T 二', 'W 三', 'T 四', 'F 五', 'S 六'].map((d, i) => (
             <div key={i} className="text-xs font-semibold text-gray-400">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {/* Mock offset for first day */}
          <div className="p-2"></div><div className="p-2"></div>
          {calendarDays.map((d) => (
            <button 
              key={d.dateStr}
              onClick={() => setSelectedDate(d.dateStr)}
              className={`p-2 w-full aspect-square rounded-full flex flex-col items-center justify-center relative transition-all ${selectedDate === d.dateStr ? 'bg-primary text-white shadow-md' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
            >
              <span className="text-sm font-medium">{d.dayNum}</span>
              {d.hasTx && selectedDate !== d.dateStr && (
                <div className="absolute bottom-1.5 w-1 h-1 rounded-full bg-accent" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-lg dark:text-white mb-4">
          Transactions 交易记录 {new Date(selectedDate).toLocaleDateString()}
        </h3>
        
        <div className="card p-4">
          <div className="space-y-4">
            {selectedTransactions.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No transactions on this day 今日无交易记录.</p>
            ) : (
              selectedTransactions.map((tx, idx) => {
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
                       <p className="text-xs text-gray-500 dark:text-gray-400">{tx.paymentMethod}</p>
                     </div>
                   </div>
                   <div className={`font-semibold ${isIncome ? 'text-primary' : 'text-gray-900 dark:text-white'}`}>
                     {isIncome ? '+' : '-'}{formatCurrency(tx.amount, currency)}
                   </div>
                 </motion.div>
              );
            })
          )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

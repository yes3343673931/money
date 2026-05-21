import React, { useMemo, useState } from 'react';
import { useAppStore } from '../store';
import { motion } from 'motion/react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, LineChart, Line, XAxis, YAxis } from 'recharts';
import { CATEGORY_COLORS, formatCurrency } from '../utils';

export default function Analytics() {
  const { transactions, currency } = useAppStore();
  const [timeRange, setTimeRange] = useState<'WEEK' | 'MONTH'>('MONTH');

  const { expenseData, trendData, totalExpense } = useMemo(() => {
    // Expense by category
    const expMap: Record<string, number> = {};
    let totalExp = 0;
    
    // Trend
    const trendMap: Record<string, number> = {};
    
    // Simple mock logic for past dates: Grouping by Date
    transactions.forEach(t => {
      if (t.type === 'EXPENSE') {
        expMap[t.category] = (expMap[t.category] || 0) + t.amount;
        totalExp += t.amount;
        
        const dateStr = t.date.split('T')[0];
        trendMap[dateStr] = (trendMap[dateStr] || 0) + t.amount;
      }
    });

    const expData = Object.entries(expMap).map(([name, value]) => ({ name, value })).sort((a,b) => b.value - a.value);
    
    // Convert trendMap to sorted array
    const sortedDates = Object.keys(trendMap).sort();
    const trendList = sortedDates.slice(-7).map(date => {
      const d = new Date(date);
      return {
        name: `${d.getMonth() + 1}/${d.getDate()}`,
        amount: trendMap[date]
      }
    });

    return { expenseData: expData, trendData: trendList, totalExpense: totalExp };
  }, [transactions]);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-6 pt-12 pb-24"
    >
      <header className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-display font-bold dark:text-white">Analytics 分析</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Your spending sights 您的支出概览</p>
        </div>
        
        <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-1 flex text-xs font-semibold">
           <button 
             className={`px-3 py-1.5 rounded-md ${timeRange === 'WEEK' ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500'}`}
             onClick={() => setTimeRange('WEEK')}
           >W</button>
           <button 
             className={`px-3 py-1.5 rounded-md ${timeRange === 'MONTH' ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500'}`}
             onClick={() => setTimeRange('MONTH')}
           >M</button>
        </div>
      </header>

      {/* Expense Pie Chart */}
      <section className="card p-6 mb-6">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Total Expense 总支出</h3>
        <h2 className="text-3xl font-bold font-display dark:text-white mb-6">
          {formatCurrency(totalExpense, currency)}
        </h2>
        
        <div className="h-[220px] w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={expenseData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {expenseData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[entry.name] || '#ccc'} />
                ))}
              </Pie>
              <RechartsTooltip 
                formatter={(value: number) => formatCurrency(value, currency)}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Category Legend */}
        <div className="mt-4 space-y-3">
          {expenseData.slice(0, 4).map(item => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[item.name] || '#ccc' }} />
                <span className="text-sm font-medium dark:text-gray-200">{item.name}</span>
              </div>
              <div className="text-sm font-semibold dark:text-white">
                {formatCurrency(item.value, currency)}
                <span className="text-gray-400 font-normal ml-2 text-xs">
                  {Math.round((item.value / totalExpense) * 100)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trend Line Chart */}
      <section className="card p-6">
        <h3 className="font-semibold text-lg mb-6 dark:text-white">Spending Trend 支出趋势</h3>
        <div className="h-[200px] w-full">
           <ResponsiveContainer width="100%" height="100%">
             <LineChart data={trendData}>
               <XAxis 
                 dataKey="name" 
                 axisLine={false} 
                 tickLine={false} 
                 tick={{ fill: '#9CA3AF', fontSize: 12 }} 
                 dy={10} 
               />
               <RechartsTooltip 
                  formatter={(value: number) => formatCurrency(value, currency)}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  labelStyle={{ color: '#6B7280', fontSize: '12px', marginBottom: '4px' }}
                />
               <Line 
                 type="monotone" 
                 dataKey="amount" 
                 stroke="var(--color-primary)" 
                 strokeWidth={3}
                 dot={false}
                 activeDot={{ r: 6, fill: 'var(--color-primary)', stroke: '#fff', strokeWidth: 2 }}
               />
             </LineChart>
           </ResponsiveContainer>
        </div>
      </section>
    </motion.div>
  );
}

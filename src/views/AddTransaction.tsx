import React, { useState } from 'react';
import { useAppStore } from '../store';
import { motion } from 'motion/react';
import { X, Check } from 'lucide-react';
import { CATEGORIES, PAYMENT_METHODS } from '../utils';

export default function AddTransaction({ onBack }: { onBack: () => void }) {
  const { addTransaction } = useAppStore();
  const [type, setType] = useState<'INCOME' | 'EXPENSE'>('EXPENSE');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [notes, setNotes] = useState('');

  const handleSave = () => {
    if (!amount || isNaN(Number(amount))) return;
    
    addTransaction({
      type,
      amount: Number(amount),
      category,
      date: new Date(date).toISOString(),
      paymentMethod,
      notes,
    });
    onBack();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: '100%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="absolute inset-0 z-50 bg-[#F8FAFC] dark:bg-gray-900 flex flex-col h-full"
    >
      <header className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-gray-800">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
          <X size={20} />
        </button>
        <h2 className="text-lg font-semibold dark:text-white">New Transaction 新交易</h2>
        <div className="w-10" />
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Type Toggle */}
        <div className="flex bg-gray-100 dark:bg-gray-800 rounded-2xl p-1 relative">
          <motion.div 
            className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white dark:bg-gray-700 rounded-xl shadow-sm"
            animate={{ left: type === 'EXPENSE' ? '4px' : 'calc(50% + 0px)' }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
          />
          <button 
            className={`flex-1 py-3 text-sm font-semibold rounded-xl z-10 transition-colors ${type === 'EXPENSE' ? 'text-expense dark:text-red-400' : 'text-gray-500 dark:text-gray-400'}`}
            onClick={() => setType('EXPENSE')}
          >
            Expense 支出
          </button>
          <button 
            className={`flex-1 py-3 text-sm font-semibold rounded-xl z-10 transition-colors ${type === 'INCOME' ? 'text-primary' : 'text-gray-500 dark:text-gray-400'}`}
            onClick={() => setType('INCOME')}
          >
            Income 收入
          </button>
        </div>

        {/* Amount Input */}
        <div className="text-center py-4">
          <p className="text-sm font-medium text-gray-400 mb-2">Amount 金额</p>
          <div className="flex items-center justify-center font-display text-5xl font-bold dark:text-white">
            <span className="text-gray-400 mr-1">$</span>
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="bg-transparent outline-none w-[200px] text-center"
              autoFocus
            />
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category 类别</label>
            <select 
              value={category} 
              onChange={e => setCategory(e.target.value)}
              className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl p-4 text-gray-900 dark:text-white appearance-none outline-none focus:ring-2 focus:ring-primary/50"
            >
               {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Date 日期</label>
               <input 
                 type="date" 
                 value={date}
                 onChange={e => setDate(e.target.value)}
                 className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl p-4 text-gray-900 dark:text-white outline-none"
               />
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Method 方式</label>
               <select 
                  value={paymentMethod} 
                  onChange={e => setPaymentMethod(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl p-4 text-gray-900 dark:text-white appearance-none outline-none"
                >
                  {PAYMENT_METHODS.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
             </div>
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Notes 备注 (Optional 选填)</label>
             <input 
               type="text" 
               value={notes}
               onChange={e => setNotes(e.target.value)}
               placeholder="What was this for? 这是关于什么的？"
               className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl p-4 text-gray-900 dark:text-white outline-none"
             />
          </div>
        </div>
      </div>

      <div className="p-6">
        <button 
          onClick={handleSave}
          className="w-full py-4 bg-primary text-white rounded-2xl font-semibold text-lg flex items-center justify-center gap-2 hover:bg-primary-dark active:scale-[0.98] transition-all"
        >
          <Check size={20} /> Save Transaction 保存交易
        </button>
      </div>
    </motion.div>
  );
}

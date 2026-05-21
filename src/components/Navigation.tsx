import React from 'react';
import { Home, PieChart, Target, Calendar, Settings, Plus } from 'lucide-react';
import { ViewState } from '../types';

interface NavigationProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
}

export function Navigation({ currentView, onChangeView }: NavigationProps) {
  const navItems = [
    { id: 'dashboard' as ViewState, icon: Home, label: 'Home 首页' },
    { id: 'analytics' as ViewState, icon: PieChart, label: 'Analytics 分析' },
    { id: 'add_transaction' as ViewState, icon: Plus, label: 'Add 添加', special: true },
    { id: 'goals' as ViewState, icon: Target, label: 'Goals 目标' },
    { id: 'settings' as ViewState, icon: Settings, label: 'Settings 设置' },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 h-20 glass rounded-t-[24px] border-b-0 border-x-0 px-6 pb-safe pt-2 z-50">
      <div className="flex justify-between items-center h-full max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          const Icon = item.icon;
          
          if (item.special) {
            return (
              <button
                key={item.id}
                onClick={() => onChangeView(item.id)}
                className="relative -top-6 flex items-center justify-center w-14 h-14 bg-primary text-white rounded-full shadow-[0_8px_30px_rgb(62,207,142,0.3)] hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <Icon size={28} />
              </button>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => onChangeView(item.id)}
              className={`flex flex-col items-center justify-center w-12 h-12 transition-colors duration-200 ${
                isActive ? 'text-primary' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
              }`}
            >
              <Icon size={24} className={`mb-1 transition-transform duration-200 ${isActive ? 'scale-110' : ''}`} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium hidden sm:block">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

import React from 'react';
import { useAppStore } from '../store';
import { motion } from 'motion/react';
import { Moon, Sun, DollarSign, Bell, Download, Shield, Fingerprint, ChevronRight } from 'lucide-react';

export default function SettingsView() {
  const { isDarkMode, toggleDarkMode, currency, setCurrency } = useAppStore();

  const settingsGroups = [
    {
      title: 'Preferences 偏好设置',
      items: [
        {
          id: 'dark_mode',
          icon: isDarkMode ? Moon : Sun,
          label: 'Dark Mode 深色模式',
          type: 'toggle',
          value: isDarkMode,
          action: toggleDarkMode
        },
        {
          id: 'currency',
          icon: DollarSign,
          label: 'Currency 货币',
          type: 'action',
          value: currency,
          action: () => setCurrency(currency === 'USD' ? 'EUR' : 'USD')
        },
        {
           id: 'notifications',
           icon: Bell,
           label: 'Notifications 通知',
           type: 'toggle',
           value: true,
           action: () => {}
        }
      ]
    },
    {
      title: 'Data & Security 数据与安全',
      items: [
        {
          id: 'export',
          icon: Download,
          label: 'Export CSV 导出数据',
          type: 'action',
          value: '',
          action: () => {}
        },
        {
          id: 'pin',
          icon: Shield,
          label: 'Security PIN 安全密码',
          type: 'action',
          value: 'Enabled 已启用',
          action: () => {}
        },
        {
          id: 'faceid',
          icon: Fingerprint,
          label: 'Face ID 面容识别',
          type: 'toggle',
          value: true,
          action: () => {}
        }
      ]
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-6 pt-12 pb-24"
    >
      <header className="mb-8">
        <h1 className="text-2xl font-display font-bold dark:text-white">Settings 设置</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">App configuration 应用配置</p>
      </header>

      {/* Profile Card Summary */}
      <div className="card p-4 flex items-center gap-4 mb-8">
         <div className="w-16 h-16 rounded-2xl bg-gray-200 dark:bg-gray-700 overflow-hidden">
            <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-full h-full object-cover" />
         </div>
         <div className="flex-1">
           <h3 className="font-semibold text-lg dark:text-white">Alex Johnson</h3>
           <p className="text-sm text-gray-500 dark:text-gray-400">Pro Member 高级会员</p>
         </div>
         <button className="w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-700 flex items-center justify-center text-gray-400">
           <ChevronRight size={20} />
         </button>
      </div>

      <div className="space-y-8">
        {settingsGroups.map(group => (
          <div key={group.title}>
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2">
              {group.title}
            </h3>
            <div className="card overflow-hidden">
              {group.items.map((item, idx) => {
                const Icon = item.icon;
                const isLast = idx === group.items.length - 1;
                
                return (
                  <div key={item.id} className="relative">
                    <button 
                      onClick={item.action}
                      className="w-full flex items-center justify-between p-4 px-5 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-500 dark:bg-blue-900/20 dark:text-blue-400 flex items-center justify-center">
                          <Icon size={20} />
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white">{item.label}</span>
                      </div>

                      {item.type === 'toggle' ? (
                        <div className={`w-12 h-7 rounded-full p-1 transition-colors ${item.value ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`}>
                          <motion.div 
                            className="bg-white w-5 h-5 rounded-full shadow-sm"
                            animate={{ x: item.value ? 20 : 0 }}
                            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                          />
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-gray-400">
                           {item.value && <span className="text-sm font-medium">{item.value as string}</span>}
                           <ChevronRight size={20} />
                        </div>
                      )}
                    </button>
                    {!isLast && <div className="absolute bottom-0 left-16 right-0 h-px bg-gray-100 dark:bg-gray-800" />}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

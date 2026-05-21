/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider } from './store';
import { Navigation } from './components/Navigation';
import { ViewState } from './types';
import Dashboard from './views/Dashboard';
import AddTransaction from './views/AddTransaction';
import Analytics from './views/Analytics';
import Goals from './views/Goals';
import SettingsView from './views/Settings';
import Budgets from './views/Budgets';
import CalendarView from './views/CalendarView';

function AppContent() {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');

  let View;
  switch(currentView) {
    case 'dashboard': View = <Dashboard onViewChange={setCurrentView} />; break;
    case 'analytics': View = <Analytics />; break;
    case 'goals': View = <Goals />; break;
    case 'settings': View = <SettingsView />; break;
    case 'budgets': View = <Budgets />; break;
    case 'calendar': View = <CalendarView />; break;
    case 'add_transaction': View = <AddTransaction onBack={() => setCurrentView('dashboard')} />; break;
    default: View = <Dashboard onViewChange={setCurrentView} />; break;
  }

  return (
    <>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 w-full h-full relative scroll-smooth bg-[#F8FAFC] dark:bg-gray-900">
        {View}
      </div>
      {currentView !== 'add_transaction' && (
        <Navigation currentView={currentView} onChangeView={setCurrentView} />
      )}
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}



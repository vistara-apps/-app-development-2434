import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { TrendingUp, BarChart3, Users, Bell, Settings } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Backtest from './components/Backtest';
import Leaderboard from './components/Leaderboard';
import Header from './components/Header';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
    { id: 'backtest', label: 'Backtest', icon: BarChart3 },
    { id: 'leaderboard', label: 'Leaderboard', icon: Users },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'backtest':
        return <Backtest />;
      case 'leaderboard':
        return <Leaderboard />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text">
      <Header />
      
      <main className="pb-20 px-4 max-w-md mx-auto">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border">
        <div className="max-w-md mx-auto">
          <div className="flex justify-around py-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center py-2 px-4 min-h-[44px] rounded-md transition-colors ${
                    isActive 
                      ? 'text-accent bg-accent/10' 
                      : 'text-textMuted hover:text-text hover:bg-surfaceHover'
                  }`}
                >
                  <Icon className="w-5 h-5 mb-1" />
                  <span className="text-xs font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}

export default App;
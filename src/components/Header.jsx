import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Bell, Settings } from 'lucide-react';

const Header = () => {
  const [notifications] = useState([
    { id: 1, type: 'IL', message: 'IL Alert: USDC/ETH at -5.2%', time: '2m ago' },
    { id: 2, type: 'yield', message: 'New high yield: AERO/ETH 28.4%', time: '1h ago' },
  ]);

  return (
    <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur-sm border-b border-border">
      <div className="max-w-md mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">Y</span>
            </div>
            <div>
              <h1 className="text-lg font-semibold text-text">YieldBase</h1>
              <p className="text-xs text-textMuted">Auto-optimize Base yields</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="relative p-2 text-textMuted hover:text-text hover:bg-surfaceHover rounded-md transition-colors min-h-[44px] min-w-[44px]">
              <Bell className="w-5 h-5" />
              {notifications.length > 0 && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full text-xs"></span>
              )}
            </button>
            
            <div className="scale-75">
              <ConnectButton 
                showBalance={false}
                chainStatus="none"
                accountStatus={{
                  smallScreen: 'avatar',
                  largeScreen: 'full',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
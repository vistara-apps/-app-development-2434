import React, { useState, useEffect } from 'react';
import { TrendingUp, AlertTriangle, Zap, Clock, DollarSign } from 'lucide-react';
import YieldCard from './YieldCard';
import StrategyCard from './StrategyCard';
import ILAlert from './ILAlert';

const Dashboard = () => {
  const [yields, setYields] = useState([]);
  const [strategies, setStrategies] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [portfolio, setPortfolio] = useState({
    totalValue: 12450.30,
    dailyChange: 145.20,
    totalAPY: 24.3
  });

  // Simulate real-time data updates
  useEffect(() => {
    const mockYields = [
      {
        id: 1,
        protocol: 'Aerodrome',
        pair: 'USDC/ETH',
        apy: 28.4,
        tvl: 12500000,
        gasAdjustedAPY: 27.8,
        category: 'LP',
        featured: true
      },
      {
        id: 2,
        protocol: 'Uniswap V3',
        pair: 'AERO/ETH',
        apy: 24.1,
        tvl: 8300000,
        gasAdjustedAPY: 23.6,
        category: 'LP'
      },
      {
        id: 3,
        protocol: 'Compound',
        pair: 'USDC',
        apy: 8.2,
        tvl: 45000000,
        gasAdjustedAPY: 8.0,
        category: 'Lending'
      },
      {
        id: 4,
        protocol: 'Aave',
        pair: 'ETH',
        apy: 6.8,
        tvl: 32000000,
        gasAdjustedAPY: 6.6,
        category: 'Lending'
      }
    ];

    const mockStrategies = [
      {
        id: 1,
        name: 'USDC/ETH Auto-Compounder',
        protocol: 'Aerodrome',
        status: 'active',
        apy: 28.7,
        invested: 5000,
        nextCompound: '18h 32m',
        performance: '+12.3%'
      },
      {
        id: 2,
        name: 'Stable Yield Grinder',
        protocol: 'Compound',
        status: 'pending',
        apy: 8.0,
        invested: 2500,
        nextCompound: 'N/A',
        performance: '+2.1%'
      }
    ];

    const mockAlerts = [
      {
        id: 1,
        type: 'IL',
        title: 'Impermanent Loss Alert',
        message: 'USDC/ETH position IL at -5.2%',
        severity: 'warning',
        timestamp: new Date(Date.now() - 2 * 60 * 1000)
      }
    ];

    setYields(mockYields);
    setStrategies(mockStrategies);
    setAlerts(mockAlerts);

    // Simulate real-time updates every 30 seconds
    const interval = setInterval(() => {
      setYields(prev => prev.map(yield => ({
        ...yield,
        apy: yield.apy + (Math.random() - 0.5) * 0.2,
        gasAdjustedAPY: yield.gasAdjustedAPY + (Math.random() - 0.5) * 0.2
      })));
      
      setPortfolio(prev => ({
        ...prev,
        totalValue: prev.totalValue + (Math.random() - 0.5) * 50,
        dailyChange: prev.dailyChange + (Math.random() - 0.5) * 10
      }));
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6 pt-4">
      {/* Portfolio Overview */}
      <div className="bg-surface rounded-lg p-4 shadow-card">
        <h2 className="text-lg font-semibold mb-3">Portfolio Overview</h2>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-textMuted text-sm">Total Value</p>
            <p className="text-xl font-semibold text-text">
              ${portfolio.totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </p>
          </div>
          <div>
            <p className="text-textMuted text-sm">24h Change</p>
            <p className={`text-xl font-semibold ${portfolio.dailyChange >= 0 ? 'text-success' : 'text-error'}`}>
              {portfolio.dailyChange >= 0 ? '+' : ''}${portfolio.dailyChange.toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-textMuted text-sm">Total APY</p>
            <p className="text-xl font-semibold text-accent">{portfolio.totalAPY}%</p>
          </div>
        </div>
      </div>

      {/* Active Alerts */}
      {alerts.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Active Alerts</h2>
          {alerts.map(alert => (
            <ILAlert key={alert.id} alert={alert} />
          ))}
        </div>
      )}

      {/* Active Strategies */}
      {strategies.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Active Strategies</h2>
            <span className="text-sm text-textMuted">{strategies.length} running</span>
          </div>
          {strategies.map(strategy => (
            <StrategyCard key={strategy.id} strategy={strategy} />
          ))}
        </div>
      )}

      {/* Top Yields */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Top Base Yields</h2>
          <div className="flex items-center space-x-1 text-xs text-accent">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span>Live</span>
          </div>
        </div>
        <div className="space-y-3">
          {yields.map(yieldData => (
            <YieldCard key={yieldData.id} yieldData={yieldData} />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-surface rounded-lg p-4 shadow-card">
        <h3 className="text-sm font-medium text-textMuted mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <button className="flex items-center space-x-2 p-3 bg-accent/10 hover:bg-accent/20 border border-accent/20 rounded-md transition-colors min-h-[44px]">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium">Auto-Compound All</span>
          </button>
          <button className="flex items-center space-x-2 p-3 bg-primary/10 hover:bg-primary/20 border border-primary/20 rounded-md transition-colors min-h-[44px]">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Find New Yields</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
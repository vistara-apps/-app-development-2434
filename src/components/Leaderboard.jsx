import React, { useState, useEffect } from 'react';
import { Users, Trophy, Copy, TrendingUp, DollarSign } from 'lucide-react';

const Leaderboard = () => {
  const [strategies, setStrategies] = useState([]);
  const [timeFilter, setTimeFilter] = useState('30d');
  const [copied, setCopied] = useState(null);

  useEffect(() => {
    const mockStrategies = [
      {
        id: 1,
        creator: 'vitalik.eth',
        name: 'Stable Grinder',
        description: 'Auto-compounds USDC/DAI on Aerodrome with dynamic frequency',
        performance: 32.1,
        tvl: 245000,
        copyCount: 89,
        risk: 'Low',
        gasEfficiency: 95,
        avatar: null,
        isAnon: false
      },
      {
        id: 2,
        creator: 'Anon Degen #4821',
        name: 'AERO Maximizer',
        description: 'High-frequency AERO/ETH compounding with IL protection',
        performance: 28.7,
        tvl: 156000,
        copyCount: 67,
        risk: 'Medium',
        gasEfficiency: 92,
        avatar: null,
        isAnon: true
      },
      {
        id: 3,
        creator: 'defi_chad.base',
        name: 'Blue Chip Steady',
        description: 'Conservative USDC/ETH strategy with weekly rebalancing',
        performance: 24.3,
        tvl: 389000,
        copyCount: 134,
        risk: 'Low',
        gasEfficiency: 88,
        avatar: null,
        isAnon: false
      },
      {
        id: 4,
        creator: 'Anon Degen #7753',
        name: 'Moonwell Compounder',
        description: 'Multi-protocol lending strategy across Base DeFi',
        performance: 22.8,
        tvl: 98000,
        copyCount: 43,
        risk: 'Medium',
        gasEfficiency: 91,
        avatar: null,
        isAnon: true
      },
      {
        id: 5,
        creator: 'base_whale.eth',
        name: 'Volatility Harvester',
        description: 'Dynamic range trading on high-volume Uniswap V3 pools',
        performance: 21.4,
        tvl: 567000,
        copyCount: 76,
        risk: 'High',
        gasEfficiency: 85,
        avatar: null,
        isAnon: false
      }
    ];

    setStrategies(mockStrategies);
  }, [timeFilter]);

  const handleCopyStrategy = async (strategyId) => {
    setCopied(strategyId);
    
    // Simulate copy action
    setTimeout(() => {
      setCopied(null);
      // In real app, would redirect to strategy deployment flow
    }, 2000);
  };

  const timeFilters = [
    { id: '7d', label: '7 days' },
    { id: '30d', label: '30 days' },
    { id: '90d', label: '90 days' },
    { id: '1y', label: '1 year' }
  ];

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'Low':
        return 'text-success bg-success/20';
      case 'Medium':
        return 'text-warning bg-warning/20';
      case 'High':
        return 'text-error bg-error/20';
      default:
        return 'text-textMuted bg-textMuted/20';
    }
  };

  return (
    <div className="space-y-6 pt-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Users className="w-6 h-6 text-accent" />
          <h1 className="text-xl font-semibold">Strategy Leaderboard</h1>
        </div>
        
        {/* Time Filter */}
        <select
          value={timeFilter}
          onChange={(e) => setTimeFilter(e.target.value)}
          className="bg-surface border border-border rounded-lg px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
        >
          {timeFilters.map(filter => (
            <option key={filter.id} value={filter.id}>{filter.label}</option>
          ))}
        </select>
      </div>

      <div className="space-y-3">
        {strategies.map((strategy, index) => (
          <div
            key={strategy.id}
            className={`bg-surface rounded-lg p-4 border transition-all duration-300 hover:shadow-cardHover hover:border-accent/50 ${
              index === 0 ? 'border-l-4 border-l-accent shadow-glow' : 'border-border'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3 flex-1">
                {/* Rank Badge */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  index === 0 
                    ? 'bg-accent text-white' 
                    : index === 1 
                      ? 'bg-textMuted text-white'
                      : index === 2
                        ? 'bg-warning/20 text-warning'
                        : 'bg-surface border border-border text-textMuted'
                }`}>
                  {index === 0 && <Trophy className="w-4 h-4" />}
                  {index !== 0 && (index + 1)}
                </div>
                
                <div className="flex-1">
                  {/* Creator Info */}
                  <div className="flex items-center space-x-2 mb-1">
                    <div className="w-6 h-6 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">
                        {strategy.isAnon ? '?' : strategy.creator[0].toUpperCase()}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-text">
                      {strategy.creator}
                    </span>
                    {index === 0 && (
                      <span className="px-2 py-1 bg-accent/20 text-accent text-xs rounded font-medium">
                        Top Performer
                      </span>
                    )}
                  </div>
                  
                  {/* Strategy Info */}
                  <h3 className="font-semibold text-text mb-1">{strategy.name}</h3>
                  <p className="text-sm text-textMuted mb-2 line-clamp-2">
                    {strategy.description}
                  </p>
                  
                  {/* Metrics */}
                  <div className="flex items-center space-x-4 text-xs text-textMuted">
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="w-3 h-3" />
                      <span>APY: {strategy.performance}%</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <DollarSign className="w-3 h-3" />
                      <span>TVL: ${(strategy.tvl / 1000).toFixed(0)}k</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Copy className="w-3 h-3" />
                      <span>{strategy.copyCount} copies</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Performance Badge */}
              <div className="text-right">
                <div className="text-lg font-semibold text-accent">+{strategy.performance}%</div>
                <div className={`px-2 py-1 rounded text-xs font-medium ${getRiskColor(strategy.risk)}`}>
                  {strategy.risk} Risk
                </div>
              </div>
            </div>

            {/* Risk Metrics */}
            <div className="grid grid-cols-2 gap-4 mb-3 text-sm">
              <div>
                <p className="text-textMuted">IL Exposure</p>
                <p className="text-text font-medium">{strategy.risk}</p>
              </div>
              <div>
                <p className="text-textMuted">Gas Efficiency</p>
                <p className="text-text font-medium">{strategy.gasEfficiency}%</p>
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={() => handleCopyStrategy(strategy.id)}
              disabled={copied === strategy.id}
              className={`w-full font-medium py-3 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 min-h-[44px] ${
                copied === strategy.id
                  ? 'bg-success/20 text-success cursor-not-allowed'
                  : 'bg-accent hover:bg-accent/90 text-white hover:scale-105'
              }`}
            >
              {copied === strategy.id ? (
                <>
                  <div className="w-4 h-4 border-2 border-success border-t-transparent rounded-full animate-spin"></div>
                  <span>Copying...</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Strategy (10% fee to creator)</span>
                </>
              )}
            </button>
          </div>
        ))}
      </div>

      {/* Bottom Note */}
      <div className="bg-surface/50 rounded-lg p-4 text-center">
        <p className="text-sm text-textMuted mb-2">
          Want to see your strategy here?
        </p>
        <button className="text-accent hover:text-accent/80 text-sm font-medium">
          Create & Share Your Strategy →
        </button>
      </div>
    </div>
  );
};

export default Leaderboard;
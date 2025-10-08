import React from 'react';
import { Play, Pause, TrendingUp, Clock, Settings } from 'lucide-react';

const StrategyCard = ({ strategy }) => {
  const { name, protocol, status, apy, invested, nextCompound, performance } = strategy;

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-success bg-success/20';
      case 'pending':
        return 'text-warning bg-warning/20';
      case 'paused':
        return 'text-textMuted bg-textMuted/20';
      default:
        return 'text-textMuted bg-textMuted/20';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <div className="w-2 h-2 bg-success rounded-full animate-pulse" />;
      case 'pending':
        return <Clock className="w-3 h-3 text-warning" />;
      default:
        return <Pause className="w-3 h-3 text-textMuted" />;
    }
  };

  return (
    <div className="bg-surface rounded-lg p-4 border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-cardHover">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <h3 className="font-semibold text-text">{name}</h3>
            <div className={`flex items-center space-x-1 px-2 py-1 rounded text-xs font-medium ${getStatusColor(status)}`}>
              {getStatusIcon(status)}
              <span className="capitalize">{status}</span>
            </div>
          </div>
          <p className="text-sm text-textMuted">{protocol}</p>
        </div>
        
        <button className="p-2 text-textMuted hover:text-text hover:bg-surfaceHover rounded-md transition-colors min-h-[36px] min-w-[36px]">
          <Settings className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-3">
        <div>
          <p className="text-xs text-textMuted">Current APY</p>
          <p className="text-lg font-semibold text-accent">{apy}%</p>
        </div>
        <div>
          <p className="text-xs text-textMuted">Invested</p>
          <p className="text-lg font-semibold text-text">${invested.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-xs text-textMuted">Performance</p>
          <p className="text-sm font-semibold text-success">{performance}</p>
        </div>
        <div>
          <p className="text-xs text-textMuted">Next Compound</p>
          <p className="text-sm font-medium text-text">{nextCompound}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1 text-xs text-textMuted">
          <TrendingUp className="w-3 h-3" />
          <span>Auto-compounding enabled</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 text-xs bg-primary/10 hover:bg-primary/20 text-primary rounded transition-colors min-h-[28px]">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default StrategyCard;
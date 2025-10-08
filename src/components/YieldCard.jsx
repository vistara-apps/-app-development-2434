import React from 'react';
import { TrendingUp, Clock, DollarSign, Zap } from 'lucide-react';

const YieldCard = ({ yieldData }) => {
  const { protocol, pair, apy, tvl, gasAdjustedAPY, category, featured } = yieldData;

  return (
    <div className={`bg-surface rounded-lg p-4 border transition-all duration-300 hover:shadow-cardHover hover:bg-surfaceHover cursor-pointer ${
      featured 
        ? 'border-l-4 border-l-accent shadow-glow border-border' 
        : 'border-border hover:border-accent/50'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <h3 className="font-semibold text-text">{pair}</h3>
            <span className={`px-2 py-1 rounded text-xs font-medium ${
              category === 'LP' 
                ? 'bg-accent/20 text-accent' 
                : 'bg-primary/20 text-primary'
            }`}>
              {category}
            </span>
          </div>
          <p className="text-sm text-textMuted">{protocol}</p>
        </div>
        
        <div className="text-right">
          <div className="text-lg font-semibold text-accent">{apy.toFixed(1)}%</div>
          <div className="text-xs text-textMuted">
            {gasAdjustedAPY.toFixed(1)}% after gas
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1 text-textMuted">
            <DollarSign className="w-3 h-3" />
            <span>TVL: ${(tvl / 1000000).toFixed(1)}M</span>
          </div>
          {featured && (
            <div className="flex items-center space-x-1 text-accent">
              <TrendingUp className="w-3 h-3" />
              <span className="text-xs">Featured</span>
            </div>
          )}
        </div>

        <button className="flex items-center space-x-1 px-3 py-1 bg-accent/10 hover:bg-accent/20 text-accent rounded text-xs font-medium transition-colors min-h-[32px]">
          <Zap className="w-3 h-3" />
          <span>Start Auto-Compound</span>
        </button>
      </div>
    </div>
  );
};

export default YieldCard;
import React from 'react';
import { AlertTriangle, X, TrendingDown, Eye } from 'lucide-react';

const ILAlert = ({ alert }) => {
  const { type, title, message, severity, timestamp } = alert;

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'border-l-error text-error bg-error/10';
      case 'warning':
        return 'border-l-warning text-warning bg-warning/10';
      case 'info':
        return 'border-l-primary text-primary bg-primary/10';
      default:
        return 'border-l-textMuted text-textMuted bg-textMuted/10';
    }
  };

  const timeAgo = (date) => {
    const now = new Date();
    const diff = Math.floor((now - date) / 1000 / 60); // minutes
    if (diff < 1) return 'Just now';
    if (diff < 60) return `${diff}m ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
    return `${Math.floor(diff / 1440)}d ago`;
  };

  return (
    <div className={`border-l-4 rounded-lg p-4 bg-surface transition-all duration-300 animate-slideIn ${getSeverityColor(severity)}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          <div className="mt-0.5">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-text mb-1">{title}</h4>
            <p className="text-sm text-textMuted mb-2">{message}</p>
            <div className="flex items-center space-x-4 text-xs text-textMuted">
              <span>{timeAgo(timestamp)}</span>
              <div className="flex items-center space-x-1">
                <TrendingDown className="w-3 h-3" />
                <span>USDC/ETH</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 ml-3">
          <button className="p-1.5 hover:bg-surfaceHover rounded text-textMuted hover:text-text transition-colors min-h-[32px] min-w-[32px]">
            <Eye className="w-4 h-4" />
          </button>
          <button className="p-1.5 hover:bg-surfaceHover rounded text-textMuted hover:text-text transition-colors min-h-[32px] min-w-[32px]">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-center space-x-2">
        <button className="px-3 py-1.5 bg-error/20 hover:bg-error/30 text-error rounded text-xs font-medium transition-colors min-h-[32px]">
          Remove Liquidity
        </button>
        <button className="px-3 py-1.5 bg-surface hover:bg-surfaceHover border border-border text-text rounded text-xs font-medium transition-colors min-h-[32px]">
          Adjust Threshold
        </button>
      </div>
    </div>
  );
};

export default ILAlert;
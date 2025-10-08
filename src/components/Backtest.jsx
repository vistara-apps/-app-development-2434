import React, { useState } from 'react';
import { BarChart3, Play, TrendingUp, DollarSign, Clock, Target } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { usePaymentContext } from '../hooks/usePaymentContext';

const Backtest = () => {
  const [formData, setFormData] = useState({
    strategyType: 'autoCompound',
    protocol: 'aerodrome',
    pool: 'USDC/ETH',
    walletSize: 1000,
    timePeriod: '90d',
    compoundFrequency: 'optimal'
  });
  
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  
  const { createSession } = usePaymentContext();

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleRunBacktest = async () => {
    setShowPayment(true);
  };

  const handlePayment = async () => {
    try {
      await createSession();
      setShowPayment(false);
      setIsRunning(true);
      
      // Simulate backtest processing
      setTimeout(() => {
        const mockResults = {
          totalReturn: 18.4,
          gasSpent: 4.20,
          netProfit: 184,
          transactions: 14,
          beatHodl: 7.2,
          chartData: [
            { date: '30d ago', strategy: 1000, hodl: 1000, fees: 0 },
            { date: '25d ago', strategy: 1020, hodl: 1010, fees: 12 },
            { date: '20d ago', strategy: 1055, hodl: 1025, fees: 28 },
            { date: '15d ago', strategy: 1090, hodl: 1040, fees: 45 },
            { date: '10d ago', strategy: 1125, hodl: 1055, fees: 68 },
            { date: '5d ago', strategy: 1160, hodl: 1070, fees: 89 },
            { date: 'Now', strategy: 1184, hodl: 1112, fees: 112 }
          ]
        };
        setResults(mockResults);
        setIsRunning(false);
      }, 3000);
    } catch (error) {
      console.error('Payment failed:', error);
      setShowPayment(false);
    }
  };

  const strategyTypes = [
    { id: 'autoCompound', label: 'Auto-Compound LP' },
    { id: 'rebalance', label: 'Rebalance LP' },
    { id: 'lendBorrow', label: 'Lend/Borrow Arbitrage' }
  ];

  const protocols = [
    { id: 'aerodrome', label: 'Aerodrome' },
    { id: 'uniswapV3', label: 'Uniswap V3' },
    { id: 'compound', label: 'Compound' },
    { id: 'aave', label: 'Aave' }
  ];

  const pools = {
    aerodrome: ['USDC/ETH', 'AERO/ETH', 'USDC/DAI', 'WETH/WBTC'],
    uniswapV3: ['USDC/ETH', 'WETH/WBTC', 'USDC/USDT', 'DAI/USDC'],
    compound: ['USDC', 'ETH', 'DAI', 'WBTC'],
    aave: ['USDC', 'ETH', 'DAI', 'WBTC']
  };

  const walletSizes = [100, 500, 1000, 5000, 10000];
  const timePeriods = [
    { id: '30d', label: 'Last 30 days' },
    { id: '90d', label: 'Last 90 days' },
    { id: '6m', label: 'Last 6 months' },
    { id: '1y', label: 'Last 1 year' }
  ];

  const compoundFrequencies = [
    { id: 'daily', label: 'Daily' },
    { id: 'weekly', label: 'Weekly' },
    { id: 'optimal', label: 'Optimal' }
  ];

  if (showPayment) {
    return (
      <div className="space-y-6 pt-4">
        <div className="bg-surface rounded-lg p-6 shadow-card text-center">
          <DollarSign className="w-12 h-12 text-accent mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Run Backtest</h2>
          <p className="text-textMuted mb-4">Cost: $0.50 in ETH</p>
          <p className="text-sm text-textMuted mb-6">
            Analyzing {formData.timePeriod} of Base blockchain data for {formData.pool} on {protocols.find(p => p.id === formData.protocol)?.label}
          </p>
          <div className="space-y-3">
            <button 
              onClick={handlePayment}
              className="w-full bg-accent hover:bg-accent/90 text-white font-medium py-3 rounded-lg transition-colors min-h-[44px]"
            >
              Pay & Run Backtest
            </button>
            <button 
              onClick={() => setShowPayment(false)}
              className="w-full border border-border hover:bg-surfaceHover text-text font-medium py-3 rounded-lg transition-colors min-h-[44px]"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isRunning) {
    return (
      <div className="space-y-6 pt-4">
        <div className="bg-surface rounded-lg p-6 shadow-card text-center">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold mb-2">Running Backtest</h2>
          <p className="text-textMuted mb-4">
            Analyzing {formData.timePeriod} of Base blockchain data...
          </p>
          <div className="w-full bg-border rounded-full h-2">
            <div className="bg-accent h-2 rounded-full animate-pulse" style={{ width: '65%' }}></div>
          </div>
          <p className="text-xs text-textMuted mt-2">This usually takes 10-15 seconds</p>
        </div>
      </div>
    );
  }

  if (results) {
    return (
      <div className="space-y-6 pt-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">Backtest Results</h1>
          <button 
            onClick={() => setResults(null)}
            className="text-sm text-accent hover:text-accent/80"
          >
            Run Another
          </button>
        </div>

        {/* Performance Summary */}
        <div className="bg-surface rounded-lg p-4 shadow-card">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-textMuted text-sm">Total Return</p>
              <p className="text-2xl font-semibold text-success">+{results.totalReturn}%</p>
            </div>
            <div>
              <p className="text-textMuted text-sm">Net Profit</p>
              <p className="text-2xl font-semibold text-accent">${results.netProfit}</p>
            </div>
            <div>
              <p className="text-textMuted text-sm">Gas Spent</p>
              <p className="text-lg font-medium text-text">${results.gasSpent}</p>
            </div>
            <div>
              <p className="text-textMuted text-sm">Transactions</p>
              <p className="text-lg font-medium text-text">{results.transactions}</p>
            </div>
          </div>
          
          <div className="bg-accent/10 border border-accent/20 rounded-lg p-3">
            <div className="flex items-center space-x-2">
              <Target className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">
                Beat HODL by +{results.beatHodl}%
              </span>
            </div>
          </div>
        </div>

        {/* Performance Chart */}
        <div className="bg-surface rounded-lg p-4 shadow-card">
          <h3 className="text-lg font-semibold mb-4">Performance vs HODL</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={results.chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 25%)" />
                <XAxis 
                  dataKey="date" 
                  stroke="hsl(215, 20%, 65%)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(215, 20%, 65%)"
                  fontSize={12}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(217, 33%, 17%)',
                    border: '1px solid hsl(217, 33%, 25%)',
                    borderRadius: '8px',
                    color: 'hsl(210, 40%, 98%)'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="strategy"
                  stackId="1"
                  stroke="hsl(142, 76%, 36%)"
                  fill="hsl(142, 76%, 36%)"
                  fillOpacity={0.3}
                />
                <Line
                  type="monotone"
                  dataKey="hodl"
                  stroke="hsl(215, 20%, 65%)"
                  strokeDasharray="5 5"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button className="flex items-center justify-center space-x-2 bg-accent hover:bg-accent/90 text-white font-medium py-3 rounded-lg transition-colors min-h-[44px]">
            <Play className="w-4 h-4" />
            <span>Deploy Strategy</span>
          </button>
          <button className="flex items-center justify-center space-x-2 border border-border hover:bg-surfaceHover text-text font-medium py-3 rounded-lg transition-colors min-h-[44px]">
            <TrendingUp className="w-4 h-4" />
            <span>Share Results</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pt-4">
      <div className="flex items-center space-x-3">
        <BarChart3 className="w-6 h-6 text-accent" />
        <h1 className="text-xl font-semibold">Strategy Backtest</h1>
      </div>

      <div className="bg-surface rounded-lg p-4 shadow-card space-y-4">
        <h2 className="text-lg font-semibold">Test Any Strategy</h2>
        
        {/* Strategy Type */}
        <div>
          <label className="block text-sm font-medium text-textMuted mb-2">Strategy Type</label>
          <div className="grid grid-cols-1 gap-2">
            {strategyTypes.map(type => (
              <button
                key={type.id}
                onClick={() => handleInputChange('strategyType', type.id)}
                className={`p-3 rounded-lg border text-left transition-colors min-h-[44px] ${
                  formData.strategyType === type.id
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border hover:border-accent/50 text-text'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        {/* Protocol */}
        <div>
          <label className="block text-sm font-medium text-textMuted mb-2">Protocol</label>
          <div className="grid grid-cols-2 gap-2">
            {protocols.map(protocol => (
              <button
                key={protocol.id}
                onClick={() => handleInputChange('protocol', protocol.id)}
                className={`p-3 rounded-lg border text-center transition-colors min-h-[44px] ${
                  formData.protocol === protocol.id
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border hover:border-accent/50 text-text'
                }`}
              >
                {protocol.label}
              </button>
            ))}
          </div>
        </div>

        {/* Pool */}
        <div>
          <label className="block text-sm font-medium text-textMuted mb-2">Pool</label>
          <select
            value={formData.pool}
            onChange={(e) => handleInputChange('pool', e.target.value)}
            className="w-full p-3 bg-bg border border-border rounded-lg text-text focus:border-accent focus:outline-none min-h-[44px]"
          >
            {pools[formData.protocol]?.map(pool => (
              <option key={pool} value={pool}>{pool}</option>
            ))}
          </select>
        </div>

        {/* Wallet Size */}
        <div>
          <label className="block text-sm font-medium text-textMuted mb-2">Wallet Size</label>
          <div className="grid grid-cols-3 gap-2">
            {walletSizes.map(size => (
              <button
                key={size}
                onClick={() => handleInputChange('walletSize', size)}
                className={`p-3 rounded-lg border text-center transition-colors min-h-[44px] ${
                  formData.walletSize === size
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border hover:border-accent/50 text-text'
                }`}
              >
                ${size.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        {/* Time Period */}
        <div>
          <label className="block text-sm font-medium text-textMuted mb-2">Time Period</label>
          <div className="grid grid-cols-2 gap-2">
            {timePeriods.map(period => (
              <button
                key={period.id}
                onClick={() => handleInputChange('timePeriod', period.id)}
                className={`p-3 rounded-lg border text-center transition-colors min-h-[44px] ${
                  formData.timePeriod === period.id
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border hover:border-accent/50 text-text'
                }`}
              >
                {period.label}
              </button>
            ))}
          </div>
        </div>

        {/* Compound Frequency */}
        <div>
          <label className="block text-sm font-medium text-textMuted mb-2">Compound Frequency</label>
          <div className="grid grid-cols-3 gap-2">
            {compoundFrequencies.map(freq => (
              <button
                key={freq.id}
                onClick={() => handleInputChange('compoundFrequency', freq.id)}
                className={`p-3 rounded-lg border text-center transition-colors min-h-[44px] ${
                  formData.compoundFrequency === freq.id
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border hover:border-accent/50 text-text'
                }`}
              >
                {freq.label}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleRunBacktest}
          className="w-full bg-accent hover:bg-accent/90 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center space-x-2 min-h-[44px]"
        >
          <Play className="w-4 h-4" />
          <span>Run Backtest ($0.50)</span>
        </button>
      </div>
    </div>
  );
};

export default Backtest;
import React, { useState } from 'react';
import { Search, Filter, Star, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ScoreBar, RadarScore } from '../components/ui/ScoreBar';
import { products } from '../data/mockData';
import type { Product } from '../types';
import { cn } from '../utils/cn';

const statusConfig = {
  hot: { label: 'HOT 🔥', badge: 'success' as const, icon: <Star size={12} /> },
  winner: { label: 'WINNER ✅', badge: 'success' as const, icon: <CheckCircle2 size={12} /> },
  testing: { label: 'TESTING 🧪', badge: 'warning' as const, icon: <TrendingUp size={12} /> },
  high_risk: { label: 'HIGH RISK ⚠️', badge: 'danger' as const, icon: <AlertTriangle size={12} /> },
  dead: { label: 'DEAD ❌', badge: 'neutral' as const, icon: null },
};

const platformLabels: Record<string, { label: string; color: string }> = {
  meta: { label: 'Meta', color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
  tiktok: { label: 'TikTok', color: 'text-purple-400 bg-purple-500/10 border-purple-500/20' },
  google: { label: 'Google', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
};

interface ProductCardProps {
  product: Product;
  onSelect: (p: Product) => void;
  selected: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect, selected }) => {
  const status = statusConfig[product.status];
  const winScore = product.scores.winningScore;

  return (
    <div
      onClick={() => onSelect(product)}
      className={cn(
        'p-5 rounded-2xl border cursor-pointer transition-all duration-200 hover:-translate-y-0.5',
        selected
          ? 'bg-blue-500/10 border-blue-500/30 shadow-[0_0_20px_rgba(59,130,246,0.1)]'
          : 'bg-slate-900/80 border-white/5 hover:border-white/10'
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Badge variant={status.badge} size="sm" pulse={product.status === 'hot'}>
              {status.label}
            </Badge>
          </div>
          <h3 className="text-sm font-semibold text-white truncate">{product.name}</h3>
          <p className="text-xs text-slate-500 mt-0.5">{product.niche} · ${product.price} · {product.country}</p>
        </div>
        {/* Winning Score Circle */}
        <div className="flex-shrink-0">
          <RadarScore score={Math.round(winScore)} label="Score" size="sm" />
        </div>
      </div>

      {/* Score Bars */}
      <div className="space-y-2 mb-4">
        <ScoreBar label="Trend Velocity" value={product.scores.trendVelocity} />
        <ScoreBar label="Engagement Growth" value={product.scores.engagementGrowth} />
        <ScoreBar label="CPA Efficiency" value={product.scores.cpaEfficiency} />
        <ScoreBar label="Competition Gap" value={product.scores.competitionGap} />
      </div>

      {/* Success Probability */}
      <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-800/60">
        <span className="text-xs text-slate-400">Success Probability</span>
        <span className={cn(
          'text-sm font-bold font-mono',
          product.scores.successProbability >= 80 ? 'text-emerald-400' :
          product.scores.successProbability >= 60 ? 'text-amber-400' : 'text-red-400'
        )}>
          {product.scores.successProbability}%
        </span>
      </div>

      {/* Platforms */}
      <div className="flex items-center gap-2 mt-3 flex-wrap">
        {product.platform.map(p => (
          <span key={p} className={cn('text-xs px-2 py-0.5 rounded-md border font-medium', platformLabels[p].color)}>
            {platformLabels[p].label}
          </span>
        ))}
      </div>
    </div>
  );
};

const ProductDetail: React.FC<{ product: Product }> = ({ product }) => {
  const scores = product.scores;
  const winningFormula = [
    { label: 'Trend Velocity', weight: 0.28, value: scores.trendVelocity },
    { label: 'Engagement Growth', weight: 0.22, value: scores.engagementGrowth },
    { label: 'Ad Longevity', weight: 0.18, value: scores.adLongevity },
    { label: 'CPA Efficiency', weight: 0.17, value: scores.cpaEfficiency },
    { label: 'Competition Gap', weight: 0.15, value: scores.competitionGap },
  ];

  const allScores = [
    { label: 'Trend Velocity', value: scores.trendVelocity },
    { label: 'Ad Longevity', value: scores.adLongevity },
    { label: 'Engagement Rate', value: scores.engagementRate },
    { label: 'Competition Index (inverted)', value: 100 - scores.competitionIndex },
    { label: 'Seasonality Fit', value: scores.seasonalityFit },
    { label: 'Market Heat', value: scores.marketHeat },
    { label: 'Creative Stability', value: scores.creativeStability },
    { label: 'Engagement Growth', value: scores.engagementGrowth },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <Card className="p-5" glow="blue">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/20 flex items-center justify-center text-2xl flex-shrink-0">
            {product.status === 'hot' ? '🔥' : product.status === 'winner' ? '✅' : product.status === 'testing' ? '🧪' : '⚠️'}
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-white">{product.name}</h3>
            <p className="text-sm text-slate-400 mt-0.5">{product.category}</p>
            <p className="text-xs text-slate-600 mt-1">{product.problemSolved}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="text-xs px-2 py-0.5 rounded-md bg-slate-800 text-slate-400">📍 {product.country}</span>
              <span className="text-xs px-2 py-0.5 rounded-md bg-slate-800 text-slate-400">💰 ${product.price}</span>
              <span className="text-xs px-2 py-0.5 rounded-md bg-slate-800 text-slate-400">📅 {product.addedAt}</span>
            </div>
          </div>
          <div className="text-right">
            <RadarScore score={Math.round(scores.winningScore)} label="Winning Score" size="lg" />
          </div>
        </div>
      </Card>

      {/* Winning Formula Breakdown */}
      <Card className="p-5">
        <h4 className="text-sm font-semibold text-white mb-4">
          🧮 Winning Score Formula Breakdown
        </h4>
        <div className="space-y-4">
          {winningFormula.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">{item.label}</span>
                  <span className="text-xs text-slate-600">×{item.weight}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-slate-400">
                    = {(item.value * item.weight).toFixed(1)} pts
                  </span>
                  <span className={cn(
                    'text-sm font-bold font-mono',
                    item.value >= 80 ? 'text-emerald-400' :
                    item.value >= 60 ? 'text-amber-400' : 'text-red-400'
                  )}>{item.value}</span>
                </div>
              </div>
              <div className="h-2 bg-slate-800 rounded-full">
                <div
                  className={cn(
                    'h-full rounded-full transition-all duration-700',
                    item.value >= 80 ? 'bg-emerald-500' :
                    item.value >= 60 ? 'bg-amber-500' : 'bg-red-500'
                  )}
                  style={{ width: `${item.value}%` }}
                />
              </div>
            </div>
          ))}
          <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between">
            <span className="text-sm font-semibold text-white">Total Winning Score</span>
            <span className={cn(
              'text-xl font-bold font-mono',
              scores.winningScore >= 80 ? 'text-emerald-400' :
              scores.winningScore >= 60 ? 'text-amber-400' : 'text-red-400'
            )}>
              {scores.winningScore.toFixed(1)}
            </span>
          </div>
        </div>
      </Card>

      {/* Full Intelligence Scores */}
      <Card className="p-5">
        <h4 className="text-sm font-semibold text-white mb-4">📊 Full Intelligence Scores</h4>
        <div className="grid grid-cols-1 gap-2.5">
          {allScores.map((item) => (
            <ScoreBar key={item.label} label={item.label} value={item.value} size="md" />
          ))}
        </div>
      </Card>

      {/* AI Verdict */}
      <Card className="p-5" glow={scores.winningScore >= 80 ? 'green' : scores.winningScore >= 60 ? 'amber' : 'red'}>
        <h4 className="text-sm font-semibold text-white mb-3">🤖 AI Verdict</h4>
        <div className={cn(
          'p-4 rounded-xl border',
          scores.winningScore >= 80 ? 'bg-emerald-500/5 border-emerald-500/20' :
          scores.winningScore >= 60 ? 'bg-amber-500/5 border-amber-500/20' :
          'bg-red-500/5 border-red-500/20'
        )}>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">{scores.winningScore >= 80 ? '🚀' : scores.winningScore >= 60 ? '🧪' : '⛔'}</span>
            <span className={cn(
              'font-bold text-lg',
              scores.winningScore >= 80 ? 'text-emerald-400' :
              scores.winningScore >= 60 ? 'text-amber-400' : 'text-red-400'
            )}>
              {scores.winningScore >= 80 ? 'STRONG WINNER — Launch Immediately' :
               scores.winningScore >= 60 ? 'TEST CANDIDATE — Controlled Launch' :
               'HIGH RISK — Do Not Scale'}
            </span>
          </div>
          <p className="text-xs text-slate-400">
            {scores.winningScore >= 80
              ? `${product.name} scores ${scores.winningScore.toFixed(1)}/100 — above the 80-point winning threshold. Success probability: ${scores.successProbability}%. Recommended action: Launch with $150-250/day budget and scale on confirmation of ROAS > 3.5x.`
              : scores.winningScore >= 60
              ? `${product.name} shows moderate potential at ${scores.winningScore.toFixed(1)}/100. Test with $50-75/day for 5-7 days before committing. Success probability: ${scores.successProbability}%.`
              : `${product.name} scores below threshold at ${scores.winningScore.toFixed(1)}/100. High competition gap and weak trend signals indicate poor unit economics. Avoid allocation.`
            }
          </p>
        </div>
      </Card>
    </div>
  );
};

export const WinningProductsLab: React.FC = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | Product['status']>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                        p.niche.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || p.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="space-y-5">
      {/* Controls */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search products, niches..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-slate-800/80 border border-white/5 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:bg-slate-800 transition-all"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Filter size={14} className="text-slate-500 flex-shrink-0" />
            {(['all', 'hot', 'winner', 'testing', 'high_risk'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  'px-3 py-2 rounded-lg text-xs font-medium border transition-all',
                  filter === f
                    ? 'bg-blue-500/15 text-blue-400 border-blue-500/30'
                    : 'text-slate-500 border-transparent hover:text-slate-300 hover:bg-white/4'
                )}
              >
                {f === 'all' ? 'All' : f === 'hot' ? '🔥 Hot' : f === 'winner' ? '✅ Winner' :
                 f === 'testing' ? '🧪 Testing' : '⚠️ Risk'}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Total', value: products.length, color: 'text-slate-400' },
          { label: 'Hot / Winner', value: products.filter(p => p.status === 'hot' || p.status === 'winner').length, color: 'text-emerald-400' },
          { label: 'Testing', value: products.filter(p => p.status === 'testing').length, color: 'text-amber-400' },
          { label: 'High Risk', value: products.filter(p => p.status === 'high_risk').length, color: 'text-red-400' },
        ].map((stat) => (
          <Card key={stat.label} className="p-4 text-center">
            <div className={`text-2xl font-bold font-mono ${stat.color}`}>{stat.value}</div>
            <div className="text-xs text-slate-600 mt-1">{stat.label}</div>
          </Card>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Product List */}
        <div className="xl:col-span-2 space-y-3">
          <p className="text-xs text-slate-500 px-1">{filtered.length} products found</p>
          <div className="space-y-3 max-h-[calc(100vh-280px)] overflow-y-auto pr-1">
            {filtered.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={setSelectedProduct}
                selected={selectedProduct.id === product.id}
              />
            ))}
          </div>
        </div>

        {/* Product Detail */}
        <div className="xl:col-span-3 max-h-[calc(100vh-280px)] overflow-y-auto">
          <ProductDetail product={selectedProduct} />
        </div>
      </div>
    </div>
  );
};

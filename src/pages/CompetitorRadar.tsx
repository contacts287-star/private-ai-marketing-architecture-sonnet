import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Minus, ExternalLink, AlertTriangle } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar
} from 'recharts';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { competitorData, marketSignals } from '../data/mockData';
import type { CompetitorData } from '../types';
import { cn } from '../utils/cn';

const platformConfig: Record<string, { color: string; bg: string; border: string }> = {
  meta: { color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
  google: { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  tiktok: { color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
};

const trendConfig = {
  rising: { icon: <TrendingUp size={14} />, color: 'text-red-400', label: '↑ Rising Threat' },
  stable: { icon: <Minus size={14} />, color: 'text-amber-400', label: '→ Stable' },
  declining: { icon: <TrendingDown size={14} />, color: 'text-emerald-400', label: '↓ Declining' },
};

const CompetitorCard: React.FC<{ competitor: CompetitorData; onSelect: (c: CompetitorData) => void; selected: boolean }> = ({
  competitor, onSelect, selected
}) => {
  const platform = platformConfig[competitor.platform];
  const trend = trendConfig[competitor.trend];

  return (
    <div
      onClick={() => onSelect(competitor)}
      className={cn(
        'p-5 rounded-2xl border cursor-pointer transition-all duration-200 hover:-translate-y-0.5',
        selected
          ? 'bg-blue-500/10 border-blue-500/30'
          : 'bg-slate-900/80 border-white/5 hover:border-white/10'
      )}
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-sm font-semibold text-white">{competitor.brand}</h3>
            <span className={cn('text-xs px-1.5 py-0.5 rounded border font-medium', platform.color, platform.bg, platform.border)}>
              {competitor.platform.charAt(0).toUpperCase() + competitor.platform.slice(1)}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className={cn('text-xs', trend.color)}>{trend.icon}</span>
            <span className={cn('text-xs', trend.color)}>{trend.label}</span>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-xl font-bold font-mono text-white">{competitor.adCount}</p>
          <p className="text-xs text-slate-500">Active ads</p>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-slate-800/60 rounded-lg p-2.5">
          <p className="text-xs text-slate-500">Est. Spend</p>
          <p className="text-sm font-bold font-mono text-white">${(competitor.estimatedSpend / 1000).toFixed(0)}K/mo</p>
        </div>
        <div className="bg-slate-800/60 rounded-lg p-2.5">
          <p className="text-xs text-slate-500">Market Share</p>
          <p className="text-sm font-bold font-mono text-amber-400">{competitor.marketShare}%</p>
        </div>
      </div>

      {/* Engagement Score Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between">
          <span className="text-xs text-slate-500">Engagement Score</span>
          <span className={cn(
            'text-xs font-mono font-bold',
            competitor.engagementScore >= 80 ? 'text-red-400' :
            competitor.engagementScore >= 60 ? 'text-amber-400' : 'text-emerald-400'
          )}>{competitor.engagementScore}</span>
        </div>
        <div className="h-1.5 bg-slate-800 rounded-full">
          <div
            className={cn(
              'h-full rounded-full',
              competitor.engagementScore >= 80 ? 'bg-red-500' :
              competitor.engagementScore >= 60 ? 'bg-amber-500' : 'bg-emerald-500'
            )}
            style={{ width: `${competitor.engagementScore}%` }}
          />
        </div>
      </div>
    </div>
  );
};

const CompetitorDetail: React.FC<{ competitor: CompetitorData }> = ({ competitor }) => {
  const radarData = [
    { metric: 'Ad Volume', value: Math.min((competitor.adCount / 50) * 100, 100) },
    { metric: 'Spend', value: Math.min((competitor.estimatedSpend / 60000) * 100, 100) },
    { metric: 'Engagement', value: competitor.engagementScore },
    { metric: 'Market Share', value: competitor.marketShare * 3 },
    { metric: 'Creative Diversity', value: competitor.topCreativeAngles.length * 20 },
    { metric: 'Product Range', value: competitor.topProducts.length * 20 },
  ];

  const trend = trendConfig[competitor.trend];

  return (
    <div className="space-y-5">
      <Card className="p-5" glow={competitor.trend === 'rising' ? 'red' : competitor.trend === 'stable' ? 'amber' : 'green'}>
        <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">{competitor.brand}</h3>
            <div className="flex items-center gap-2">
              <span className={cn('flex items-center gap-1 text-sm font-medium', trend.color)}>
                {trend.icon} {trend.label}
              </span>
              <span className="text-slate-600">·</span>
              <span className="text-xs text-slate-500">
                Last seen {new Date(competitor.lastSeen).toLocaleTimeString()}
              </span>
            </div>
          </div>
          {competitor.trend === 'rising' && (
            <Badge variant="danger" pulse>⚠️ THREAT LEVEL HIGH</Badge>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-800/60 rounded-xl p-3 text-center">
            <p className="text-xs text-slate-500 mb-1">Active Ads</p>
            <p className="text-2xl font-bold font-mono text-white">{competitor.adCount}</p>
          </div>
          <div className="bg-slate-800/60 rounded-xl p-3 text-center">
            <p className="text-xs text-slate-500 mb-1">Est. Monthly Spend</p>
            <p className="text-2xl font-bold font-mono text-amber-400">${(competitor.estimatedSpend / 1000).toFixed(0)}K</p>
          </div>
          <div className="bg-slate-800/60 rounded-xl p-3 text-center">
            <p className="text-xs text-slate-500 mb-1">Market Share</p>
            <p className="text-2xl font-bold font-mono text-red-400">{competitor.marketShare}%</p>
          </div>
          <div className="bg-slate-800/60 rounded-xl p-3 text-center">
            <p className="text-xs text-slate-500 mb-1">Engagement</p>
            <p className="text-2xl font-bold font-mono text-blue-400">{competitor.engagementScore}</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Top Creative Angles */}
        <Card className="p-5">
          <h4 className="text-sm font-semibold text-white mb-3">🎨 Top Creative Angles</h4>
          <div className="space-y-2">
            {competitor.topCreativeAngles.map((angle, i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-800/60">
                <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 text-xs flex items-center justify-center font-bold flex-shrink-0">
                  {i + 1}
                </span>
                <span className="text-xs text-slate-300">{angle}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Products */}
        <Card className="p-5">
          <h4 className="text-sm font-semibold text-white mb-3">📦 Top Products</h4>
          <div className="space-y-2">
            {competitor.topProducts.map((product, i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-800/60">
                <span className="text-xs font-mono text-slate-600">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-xs text-slate-300">{product}</span>
                <ExternalLink size={12} className="text-slate-700 ml-auto" />
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Radar Chart */}
      <Card className="p-5">
        <h4 className="text-sm font-semibold text-white mb-4">📡 Competitive Intelligence Radar</h4>
        <ResponsiveContainer width="100%" height={220}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="#1e293b" />
            <PolarAngleAxis dataKey="metric" tick={{ fill: '#64748b', fontSize: 11 }} />
            <Radar
              dataKey="value"
              stroke={competitor.trend === 'rising' ? '#ef4444' : competitor.trend === 'stable' ? '#f59e0b' : '#10b981'}
              fill={competitor.trend === 'rising' ? '#ef4444' : competitor.trend === 'stable' ? '#f59e0b' : '#10b981'}
              fillOpacity={0.15}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </Card>

      {/* AI Counter-Strategy */}
      <Card className="p-5" glow="blue">
        <h4 className="text-sm font-semibold text-white mb-3">🤖 AI Counter-Strategy</h4>
        <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
          {competitor.trend === 'rising' ? (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-red-400">⚠️ HIGH THREAT DETECTED</p>
              <p className="text-xs text-slate-300">
                {competitor.brand} is scaling aggressively — {competitor.adCount} ads with ${(competitor.estimatedSpend / 1000).toFixed(0)}K/mo spend.
                Recommend: Differentiate creative angles immediately. Focus on unique value props they're missing.
                Their top angles: {competitor.topCreativeAngles[0]}. Counter with: emotional storytelling vs. their feature-focused approach.
                Move budget to niches where they're under-indexed before market saturates.
              </p>
            </div>
          ) : competitor.trend === 'stable' ? (
            <p className="text-xs text-slate-300">
              {competitor.brand} is maintaining stable presence at {competitor.marketShare}% share.
              Opportunity to outflank with superior creative and audience targeting.
              Their {competitor.adCount} ads show consistent approach — identify gaps in their messaging.
            </p>
          ) : (
            <p className="text-xs text-slate-300">
              {competitor.brand} is declining. This creates an opportunity to capture their audience.
              Consider targeting their weakening niches: {competitor.topProducts.join(', ')}.
              Their dropping engagement ({competitor.engagementScore}/100) suggests creative fatigue — fresh content will win.
            </p>
          )}
        </div>
      </Card>
    </div>
  );
};

export const CompetitorRadar: React.FC = () => {
  const [selected, setSelected] = useState<CompetitorData>(competitorData[0]);

  const spendChartData = competitorData.map(c => ({
    name: c.brand.split(' ')[0],
    spend: Math.round(c.estimatedSpend / 1000),
    ads: c.adCount,
    share: c.marketShare,
  }));

  const warningSignals = marketSignals.filter(s => s.type === 'competitor' || s.type === 'warning');

  return (
    <div className="space-y-5">
      {/* Warning Banner */}
      {warningSignals.length > 0 && (
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20">
          <AlertTriangle size={16} className="text-amber-400 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-xs font-semibold text-amber-400">{warningSignals[0].title}</p>
            <p className="text-xs text-slate-500 mt-0.5">{warningSignals[0].description}</p>
          </div>
          <Badge variant="warning" size="sm" pulse>{warningSignals[0].score}/100</Badge>
        </div>
      )}

      {/* Market Spend Overview */}
      <Card className="p-5">
        <h4 className="text-sm font-semibold text-white mb-4">💰 Competitor Spend Comparison (Est. Monthly $K)</h4>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={spendChartData} barSize={24}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}K`} />
            <Tooltip
              contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', fontSize: '12px' }}
              labelStyle={{ color: '#94a3b8' }}
              itemStyle={{ color: '#fff' }}
            />
            <Bar dataKey="spend" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Spend ($K)" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Competitor Grid + Detail */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        <div className="xl:col-span-2 space-y-3">
          <p className="text-xs text-slate-500 px-1">{competitorData.length} competitors tracked</p>
          {competitorData.map(comp => (
            <CompetitorCard
              key={comp.id}
              competitor={comp}
              onSelect={setSelected}
              selected={selected.id === comp.id}
            />
          ))}
        </div>
        <div className="xl:col-span-3">
          <CompetitorDetail competitor={selected} />
        </div>
      </div>
    </div>
  );
};

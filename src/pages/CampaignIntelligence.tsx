import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { campaigns } from '../data/mockData';
import type { Campaign } from '../types';
import { cn } from '../utils/cn';

const platformConfig = {
  meta: { label: 'Meta', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
  google: { label: 'Google', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  tiktok: { label: 'TikTok', color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
};

const recommendationConfig = {
  scale: { label: '🚀 SCALE', badge: 'success' as const, description: 'Strong performance — increase budget' },
  kill: { label: '💀 KILL', badge: 'danger' as const, description: 'Poor ROAS — stop immediately' },
  maintain: { label: '✅ MAINTAIN', badge: 'info' as const, description: 'Stable — keep current budget' },
  test: { label: '🧪 TEST', badge: 'warning' as const, description: 'Insufficient data — continue testing' },
  optimize: { label: '⚙️ OPTIMIZE', badge: 'warning' as const, description: 'Needs creative refresh' },
};

const KPIBadge: React.FC<{ label: string; value: string | number; good?: boolean; bad?: boolean; unit?: string }> = ({
  label, value, good, bad, unit
}) => (
  <div className="bg-slate-800/60 rounded-xl p-3 text-center">
    <p className="text-xs text-slate-500 mb-1">{label}</p>
    <p className={cn(
      'text-lg font-bold font-mono',
      good ? 'text-emerald-400' : bad ? 'text-red-400' : 'text-white'
    )}>
      {unit}{value}
    </p>
  </div>
);

const CampaignRow: React.FC<{ campaign: Campaign }> = ({ campaign }) => {
  const [expanded, setExpanded] = useState(false);
  const platform = platformConfig[campaign.platform];
  const rec = recommendationConfig[campaign.recommendation];
  const profit = campaign.kpis.revenue - campaign.kpis.spend;
  const isGoodROAS = campaign.kpis.roas >= 3.5;
  const isBadROAS = campaign.kpis.roas < 1.5;
  const isHighFreq = campaign.kpis.frequency > 3.5;

  return (
    <div className={cn(
      'rounded-2xl border transition-all duration-200',
      campaign.recommendation === 'kill' ? 'border-red-500/20 bg-red-500/3' :
      campaign.recommendation === 'scale' ? 'border-emerald-500/20 bg-emerald-500/3' :
      'border-white/5 bg-slate-900/80'
    )}>
      {/* Header Row */}
      <div
        className="flex items-center gap-4 p-4 cursor-pointer hover:bg-white/2 transition-colors rounded-2xl"
        onClick={() => setExpanded(!expanded)}
      >
        {/* Status Indicator */}
        <div className="flex-shrink-0">
          {campaign.status === 'active' ? (
            <div className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </div>
          ) : campaign.status === 'paused' ? (
            <div className="h-2.5 w-2.5 rounded-full bg-amber-500" />
          ) : campaign.status === 'testing' ? (
            <div className="h-2.5 w-2.5 rounded-full bg-blue-500 animate-pulse" />
          ) : (
            <div className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          )}
        </div>

        {/* Campaign Name */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <h3 className="text-sm font-semibold text-white truncate">{campaign.name}</h3>
            <span className={cn('text-xs px-1.5 py-0.5 rounded border font-medium flex-shrink-0', platform.color, platform.bg, platform.border)}>
              {platform.label}
            </span>
          </div>
          <p className="text-xs text-slate-500">
            {campaign.country} · {campaign.audience.ageRange} · Started {campaign.startDate}
          </p>
        </div>

        {/* KPIs */}
        <div className="hidden md:flex items-center gap-6">
          <div className="text-right">
            <p className="text-xs text-slate-500">ROAS</p>
            <p className={cn('text-sm font-bold font-mono', isGoodROAS ? 'text-emerald-400' : isBadROAS ? 'text-red-400' : 'text-amber-400')}>
              {campaign.kpis.roas.toFixed(2)}x
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">CPA</p>
            <p className="text-sm font-bold font-mono text-white">${campaign.kpis.cpa.toFixed(2)}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">CTR</p>
            <p className={cn('text-sm font-bold font-mono', campaign.kpis.ctr > 2 ? 'text-emerald-400' : 'text-slate-400')}>
              {campaign.kpis.ctr.toFixed(2)}%
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">Spend</p>
            <p className="text-sm font-bold font-mono text-white">${campaign.kpis.spend.toLocaleString()}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">Profit</p>
            <p className={cn('text-sm font-bold font-mono', profit > 0 ? 'text-emerald-400' : 'text-red-400')}>
              ${profit.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Recommendation */}
        <div className="flex-shrink-0 flex items-center gap-3">
          <Badge variant={rec.badge} size="sm">{rec.label}</Badge>
          <div className="flex items-center gap-1">
            <span className="text-xs text-slate-600 font-mono">{campaign.confidenceScore}%</span>
          </div>
          {expanded ? <ChevronUp size={14} className="text-slate-500" /> : <ChevronDown size={14} className="text-slate-500" />}
        </div>
      </div>

      {/* Expanded Details */}
      {expanded && (
        <div className="px-4 pb-4 border-t border-white/5 pt-4 space-y-4">
          {/* KPI Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            <KPIBadge label="ROAS" value={campaign.kpis.roas.toFixed(2) + 'x'} good={isGoodROAS} bad={isBadROAS} />
            <KPIBadge label="CPA" value={'$' + campaign.kpis.cpa.toFixed(2)} />
            <KPIBadge label="CTR" value={campaign.kpis.ctr.toFixed(2) + '%'} good={campaign.kpis.ctr > 2} />
            <KPIBadge label="CPC" value={'$' + campaign.kpis.cpc.toFixed(2)} />
            <KPIBadge label="Frequency" value={campaign.kpis.frequency.toFixed(1)} bad={isHighFreq} />
            <KPIBadge label="Conversions" value={campaign.kpis.conversions} good />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* AI Insights */}
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">🤖 AI Insights</h4>
              {campaign.aiInsights.map((insight, i) => (
                <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg bg-slate-800/60">
                  <span className="text-blue-400 mt-0.5 flex-shrink-0">→</span>
                  <span className="text-xs text-slate-300">{insight}</span>
                </div>
              ))}
            </div>

            {/* Audience + Creative */}
            <div className="space-y-3">
              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">🎯 Creative Angle</h4>
                <div className="p-2.5 rounded-lg bg-slate-800/60">
                  <p className="text-xs text-slate-300">{campaign.creativeAngle}</p>
                </div>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">👥 Audience</h4>
                <div className="p-2.5 rounded-lg bg-slate-800/60 space-y-1">
                  <p className="text-xs text-slate-400">Age: <span className="text-white">{campaign.audience.ageRange}</span> · {campaign.audience.gender}</p>
                  <p className="text-xs text-slate-400">Size: <span className="text-white">{(campaign.audience.size / 1000000).toFixed(1)}M</span></p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {campaign.audience.interests.map(interest => (
                      <span key={interest} className="text-xs px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* AI Recommendation Action */}
          <div className={cn(
            'p-4 rounded-xl border flex items-center justify-between gap-4',
            campaign.recommendation === 'kill' ? 'bg-red-500/5 border-red-500/20' :
            campaign.recommendation === 'scale' ? 'bg-emerald-500/5 border-emerald-500/20' :
            'bg-blue-500/5 border-blue-500/20'
          )}>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Badge variant={rec.badge}>{rec.label}</Badge>
                <span className="text-xs text-slate-500">Confidence: {campaign.confidenceScore}%</span>
              </div>
              <p className="text-xs text-slate-400">{rec.description}</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              {campaign.recommendation === 'scale' && (
                <button className="px-4 py-2 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-semibold hover:bg-emerald-500/25 transition-all">
                  Approve Scale ✓
                </button>
              )}
              {campaign.recommendation === 'kill' && (
                <button className="px-4 py-2 bg-red-500/15 text-red-400 border border-red-500/30 rounded-xl text-xs font-semibold hover:bg-red-500/25 transition-all">
                  Confirm Kill ✓
                </button>
              )}
              <button className="px-3 py-2 bg-slate-800 text-slate-400 border border-white/5 rounded-xl text-xs hover:bg-slate-700 transition-all">
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const CampaignIntelligence: React.FC = () => {
  const [platformFilter, setPlatformFilter] = useState<'all' | 'meta' | 'google' | 'tiktok'>('all');
  const [recFilter, setRecFilter] = useState<'all' | Campaign['recommendation']>('all');

  const filtered = campaigns.filter(c => {
    const matchPlatform = platformFilter === 'all' || c.platform === platformFilter;
    const matchRec = recFilter === 'all' || c.recommendation === recFilter;
    return matchPlatform && matchRec;
  });

  const totalRevenue = campaigns.reduce((s, c) => s + c.kpis.revenue, 0);
  const totalSpend = campaigns.reduce((s, c) => s + c.kpis.spend, 0);
  const blendedROAS = totalRevenue / totalSpend;

  const scaleCount = campaigns.filter(c => c.recommendation === 'scale').length;
  const killCount = campaigns.filter(c => c.recommendation === 'kill').length;

  return (
    <div className="space-y-5">
      {/* Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-xs text-slate-500 mb-1">Blended ROAS</p>
          <p className="text-2xl font-bold font-mono text-emerald-400">{blendedROAS.toFixed(2)}x</p>
          <p className="text-xs text-slate-600 mt-1">All platforms</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-slate-500 mb-1">Total Revenue</p>
          <p className="text-2xl font-bold font-mono text-white">${totalRevenue.toLocaleString()}</p>
          <p className="text-xs text-slate-600 mt-1">${totalSpend.toLocaleString()} spent</p>
        </Card>
        <Card className="p-4" glow="green">
          <p className="text-xs text-slate-500 mb-1">Scale Candidates</p>
          <p className="text-2xl font-bold font-mono text-emerald-400">{scaleCount}</p>
          <p className="text-xs text-emerald-600 mt-1">Awaiting approval</p>
        </Card>
        <Card className="p-4" glow="red">
          <p className="text-xs text-slate-500 mb-1">Kill Candidates</p>
          <p className="text-2xl font-bold font-mono text-red-400">{killCount}</p>
          <p className="text-xs text-red-600 mt-1">Action required</p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Platform:</span>
            {(['all', 'meta', 'google', 'tiktok'] as const).map(f => (
              <button
                key={f}
                onClick={() => setPlatformFilter(f)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
                  platformFilter === f
                    ? 'bg-blue-500/15 text-blue-400 border-blue-500/30'
                    : 'text-slate-500 border-transparent hover:text-slate-300 hover:bg-white/4'
                )}
              >
                {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Action:</span>
            {(['all', 'scale', 'kill', 'test', 'optimize'] as const).map(f => (
              <button
                key={f}
                onClick={() => setRecFilter(f)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
                  recFilter === f
                    ? 'bg-blue-500/15 text-blue-400 border-blue-500/30'
                    : 'text-slate-500 border-transparent hover:text-slate-300 hover:bg-white/4'
                )}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Campaign List */}
      <div className="space-y-3">
        <p className="text-xs text-slate-500 px-1">{filtered.length} campaigns</p>
        {filtered.map(campaign => (
          <CampaignRow key={campaign.id} campaign={campaign} />
        ))}
      </div>
    </div>
  );
};

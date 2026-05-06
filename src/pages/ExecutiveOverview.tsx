import React from 'react';
import {
  TrendingUp, DollarSign, Target, Zap,
  BarChart2, Brain, Activity, ArrowUpRight
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell
} from 'recharts';
import { Card, MetricCard } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useTranslation } from 'react-i18next';
import {
  systemMetrics, roasHistoryData, spendRevenueData,
  productScoreDistribution, platformPerformance, campaigns, marketSignals
} from '../data/mockData';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 border border-white/10 rounded-xl p-3 shadow-xl">
        <p className="text-xs text-slate-400 mb-2">{label}</p>
        {payload.map((entry: any, i: number) => (
          <div key={i} className="flex items-center gap-2 text-xs">
            <div className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
            <span className="text-slate-300">{entry.name}:</span>
            <span className="text-white font-mono font-semibold">
              {typeof entry.value === 'number' && entry.name?.toLowerCase().includes('revenue')
                ? `$${entry.value.toLocaleString()}`
                : typeof entry.value === 'number' && (entry.name?.toLowerCase().includes('spend'))
                  ? `$${entry.value.toLocaleString()}`
                  : entry.value}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export const ExecutiveOverview: React.FC = () => {
  const totalRevenue = campaigns.reduce((s, c) => s + c.kpis.revenue, 0);
  const totalSpend = campaigns.reduce((s, c) => s + c.kpis.spend, 0);
  const avgROAS = totalRevenue / totalSpend;
  const activeCampaigns = campaigns.filter(c => c.status === 'active').length;

  return (
    <div className="space-y-6">
      {/* Top KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Total Revenue"
          value={`$${(totalRevenue).toLocaleString()}`}
          change="28.4% vs last month"
          changeType="up"
          icon={<DollarSign size={18} />}
          color="green"
          subtitle="All platforms combined"
        />
        <MetricCard
          label="Blended ROAS"
          value={`${avgROAS.toFixed(2)}x`}
          change="+0.43 this week"
          changeType="up"
          icon={<TrendingUp size={18} />}
          color="blue"
          subtitle="Target: 3.50x"
        />
        <MetricCard
          label="Active Campaigns"
          value={activeCampaigns}
          change="2 scaling today"
          changeType="up"
          icon={<Target size={18} />}
          color="purple"
          subtitle="14 total managed"
        />
        <MetricCard
          label="Model Accuracy"
          value={`${systemMetrics.modelsAccuracy}%`}
          change="Retrained 2h ago"
          changeType="neutral"
          icon={<Brain size={18} />}
          color="amber"
          subtitle="v3.2 Random Forest"
        />
      </div>

      {/* Secondary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Total Ad Spend"
          value={`$${totalSpend.toLocaleString()}`}
          change="Budget efficiency 94%"
          changeType="up"
          icon={<BarChart2 size={18} />}
          color="cyan"
          subtitle="This month"
        />
        <MetricCard
          label="Products Analyzed"
          value={systemMetrics.totalProductsAnalyzed.toLocaleString()}
          change="+23 today"
          changeType="up"
          icon={<Zap size={18} />}
          color="purple"
          subtitle="Since system launch"
        />
        <MetricCard
          label="Win Rate"
          value={`${systemMetrics.winRate}%`}
          change="+4.2% this week"
          changeType="up"
          icon={<Activity size={18} />}
          color="green"
          subtitle="Products above 80 score"
        />
        <MetricCard
          label="Data Points"
          value={`${(systemMetrics.dataPointsProcessed / 1000000).toFixed(1)}M`}
          change="Processed today"
          changeType="neutral"
          icon={<Brain size={18} />}
          color="blue"
          subtitle="Training dataset"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* ROAS Trend */}
        <Card className="lg:col-span-3 p-5" glow="blue">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold text-white">ROAS Trend by Platform</h3>
              <p className="text-xs text-slate-500 mt-0.5">Last 15 days — all platforms</p>
            </div>
            <Badge variant="info" pulse>Live</Badge>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={roasHistoryData}>
              <defs>
                <linearGradient id="metaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="googleGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="tiktokGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }} />
              <Area type="monotone" dataKey="meta" stroke="#3b82f6" fill="url(#metaGrad)" strokeWidth={2} name="Meta" />
              <Area type="monotone" dataKey="google" stroke="#10b981" fill="url(#googleGrad)" strokeWidth={2} name="Google" />
              <Area type="monotone" dataKey="tiktok" stroke="#a855f7" fill="url(#tiktokGrad)" strokeWidth={2} name="TikTok" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Product Score Distribution */}
        <Card className="lg:col-span-2 p-5" glow="green">
          <div className="mb-5">
            <h3 className="text-sm font-semibold text-white">Product Score Distribution</h3>
            <p className="text-xs text-slate-500 mt-0.5">8 products in portfolio</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={productScoreDistribution}
                cx="50%"
                cy="50%"
                outerRadius={65}
                innerRadius={40}
                dataKey="count"
                paddingAngle={3}
              >
                {productScoreDistribution.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-slate-900 border border-white/10 rounded-xl p-3">
                      <p className="text-xs text-slate-300">{payload[0].name}</p>
                      <p className="text-sm font-bold text-white">{payload[0].value} products</p>
                    </div>
                  );
                }
                return null;
              }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {productScoreDistribution.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                  <span className="text-xs text-slate-400">{item.range}</span>
                </div>
                <span className="text-xs font-mono font-bold text-white">{item.count}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Spend vs Revenue + Platform Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Spend vs Revenue */}
        <Card className="lg:col-span-3 p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold text-white">Spend vs Revenue</h3>
              <p className="text-xs text-slate-500 mt-0.5">Daily breakdown</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={spendRevenueData} barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false}
                tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }} />
              <Bar dataKey="spend" fill="#3b82f6" name="Spend" radius={[3, 3, 0, 0]} fillOpacity={0.8} />
              <Bar dataKey="revenue" fill="#10b981" name="Revenue" radius={[3, 3, 0, 0]} fillOpacity={0.8} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Platform Performance */}
        <Card className="lg:col-span-2 p-5">
          <div className="mb-5">
            <h3 className="text-sm font-semibold text-white">Platform Performance</h3>
            <p className="text-xs text-slate-500 mt-0.5">ROAS & revenue breakdown</p>
          </div>
          <div className="space-y-4">
            {platformPerformance.map((p) => {
              const colors: Record<string, string> = { Meta: 'text-blue-400', Google: 'text-emerald-400', TikTok: 'text-purple-400' };
              const barColors: Record<string, string> = { Meta: 'bg-blue-500', Google: 'bg-emerald-500', TikTok: 'bg-purple-500' };
              return (
                <div key={p.platform} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${barColors[p.platform]}`} />
                      <span className={`text-sm font-medium ${colors[p.platform]}`}>{p.platform}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono font-bold text-white">{p.roas}x</span>
                      <span className="text-xs text-slate-600 ml-2">ROAS</span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-slate-800 rounded-full">
                    <div
                      className={`h-full rounded-full ${barColors[p.platform]}`}
                      style={{ width: `${(p.roas / 6) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-slate-600">
                    <span>${p.spend.toLocaleString()} spent</span>
                    <span>${p.revenue.toLocaleString()} revenue</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Market Signals */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-white">Live Market Signals</h3>
            <p className="text-xs text-slate-500 mt-0.5">Real-time intelligence from Meta, TikTok, Google Trends</p>
          </div>
          <Badge variant="info" pulse>5 New</Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {marketSignals.slice(0, 3).map((signal) => {
            const typeConfig = {
              opportunity: { badge: 'success' as const, icon: '🚀', label: 'OPPORTUNITY' },
              trend: { badge: 'info' as const, icon: '📈', label: 'TREND' },
              competitor: { badge: 'warning' as const, icon: '⚠️', label: 'COMPETITOR' },
              warning: { badge: 'danger' as const, icon: '🔴', label: 'WARNING' },
            };
            const config = typeConfig[signal.type];
            return (
              <div key={signal.id} className="p-4 rounded-xl bg-slate-800/50 border border-white/5 hover:border-white/10 transition-all">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span>{config.icon}</span>
                    <Badge variant={config.badge} size="sm">{config.label}</Badge>
                  </div>
                  <span className="text-xs font-mono font-bold text-white">{signal.score}/100</span>
                </div>
                <h4 className="text-xs font-semibold text-white mb-1">{signal.title}</h4>
                <p className="text-xs text-slate-500 line-clamp-2">{signal.description}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs text-slate-600">{signal.platform}</span>
                  {signal.actionable && (
                    <button className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300">
                      Act <ArrowUpRight size={10} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

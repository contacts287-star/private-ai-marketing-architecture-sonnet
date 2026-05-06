import React, { useState } from 'react';
import { Database, Search, Brain, BookOpen, Lightbulb, AlertOctagon, Users, Palette } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { memoryInsights, systemMetrics } from '../data/mockData';
import type { MemoryInsight } from '../types';
import { cn } from '../utils/cn';

const typeConfig: Record<MemoryInsight['type'], {
  icon: React.ReactNode; label: string; badge: 'success' | 'danger' | 'info' | 'warning' | 'purple'; color: string; bg: string; border: string;
}> = {
  success: { icon: <Lightbulb size={14} />, label: 'Success Pattern', badge: 'success', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  failure: { icon: <AlertOctagon size={14} />, label: 'Failure Pattern', badge: 'danger', color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20' },
  pattern: { icon: <Brain size={14} />, label: 'Data Pattern', badge: 'info', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
  audience: { icon: <Users size={14} />, label: 'Audience Insight', badge: 'warning', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
  creative: { icon: <Palette size={14} />, label: 'Creative Learning', badge: 'purple', color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
};

const platformConfig: Record<string, { color: string; label: string }> = {
  meta: { color: 'text-blue-400', label: 'Meta' },
  google: { color: 'text-emerald-400', label: 'Google' },
  tiktok: { color: 'text-purple-400', label: 'TikTok' },
};

const MemoryCard: React.FC<{ insight: MemoryInsight; onSelect: (i: MemoryInsight) => void; selected: boolean }> = ({
  insight, onSelect, selected
}) => {
  const type = typeConfig[insight.type];
  const platform = platformConfig[insight.platform];

  return (
    <div
      onClick={() => onSelect(insight)}
      className={cn(
        'p-5 rounded-2xl border cursor-pointer transition-all duration-200 hover:-translate-y-0.5',
        selected
          ? 'bg-blue-500/10 border-blue-500/30'
          : 'bg-slate-900/80 border-white/5 hover:border-white/10'
      )}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <div className={cn('p-1.5 rounded-lg border', type.bg, type.border)}>
            <span className={type.color}>{type.icon}</span>
          </div>
          <Badge variant={type.badge} size="sm">{type.label}</Badge>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <div className={cn(
            'w-2 h-2 rounded-full',
            insight.relevanceScore >= 90 ? 'bg-emerald-400' :
            insight.relevanceScore >= 75 ? 'bg-amber-400' : 'bg-slate-500'
          )} />
          <span className="text-xs font-mono text-slate-400">{insight.relevanceScore}%</span>
        </div>
      </div>

      <h3 className="text-sm font-semibold text-white mb-2 leading-snug">{insight.title}</h3>
      <p className="text-xs text-slate-500 line-clamp-2 mb-3">{insight.content}</p>

      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-1">
          {insight.tags.slice(0, 3).map(tag => (
            <span key={tag} className="text-xs px-1.5 py-0.5 bg-slate-800 text-slate-500 rounded">#{tag}</span>
          ))}
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-600">
          <span className={platform.color}>{platform.label}</span>
          <span className="font-mono">{insight.usedInDecisions} uses</span>
        </div>
      </div>
    </div>
  );
};

const InsightDetail: React.FC<{ insight: MemoryInsight }> = ({ insight }) => {
  const type = typeConfig[insight.type];
  const platform = platformConfig[insight.platform];

  return (
    <div className="space-y-5">
      {/* Header */}
      <Card className={cn('p-5', insight.type === 'failure' ? '' : '')}
        glow={insight.type === 'success' ? 'green' : insight.type === 'failure' ? 'red' : insight.type === 'creative' ? 'purple' : 'blue'}>
        <div className="flex items-start gap-4 mb-4">
          <div className={cn('w-12 h-12 rounded-xl border flex items-center justify-center flex-shrink-0', type.bg, type.border)}>
            <span className={cn('scale-150', type.color)}>{type.icon}</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <Badge variant={type.badge}>{type.label}</Badge>
              <span className="text-xs text-slate-600">·</span>
              <span className={cn('text-xs font-medium', platform.color)}>{platform.label}</span>
              <span className="text-xs text-slate-600">·</span>
              <span className="text-xs text-slate-600">{insight.niche}</span>
            </div>
            <h3 className="text-base font-bold text-white leading-snug">{insight.title}</h3>
            <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
              <span>📅 {insight.createdAt}</span>
              <span>🔢 Used in {insight.usedInDecisions} decisions</span>
            </div>
          </div>
        </div>

        {/* Relevance Score */}
        <div className="space-y-1.5">
          <div className="flex justify-between">
            <span className="text-xs text-slate-500">Relevance Score</span>
            <span className={cn(
              'text-xs font-mono font-bold',
              insight.relevanceScore >= 90 ? 'text-emerald-400' :
              insight.relevanceScore >= 75 ? 'text-amber-400' : 'text-slate-400'
            )}>{insight.relevanceScore}%</span>
          </div>
          <div className="h-2 bg-slate-800 rounded-full">
            <div
              className={cn(
                'h-full rounded-full',
                insight.relevanceScore >= 90 ? 'bg-emerald-500' :
                insight.relevanceScore >= 75 ? 'bg-amber-500' : 'bg-slate-500'
              )}
              style={{ width: `${insight.relevanceScore}%` }}
            />
          </div>
        </div>
      </Card>

      {/* Full Content */}
      <Card className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen size={14} className="text-slate-400" />
          <h4 className="text-sm font-semibold text-white">Full Insight</h4>
        </div>
        <div className="p-4 rounded-xl bg-slate-800/60 border border-white/5">
          <p className="text-sm text-slate-300 leading-relaxed">{insight.content}</p>
        </div>
      </Card>

      {/* Tags & Metadata */}
      <Card className="p-5">
        <h4 className="text-sm font-semibold text-white mb-3">🏷️ Tags & Context</h4>
        <div className="flex flex-wrap gap-2 mb-4">
          {insight.tags.map(tag => (
            <span key={tag} className="text-sm px-3 py-1.5 bg-slate-800 text-slate-300 border border-white/5 rounded-lg">
              #{tag}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-slate-800/60 border border-white/5">
            <p className="text-xs text-slate-500">Niche</p>
            <p className="text-sm font-medium text-white mt-0.5">{insight.niche}</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-800/60 border border-white/5">
            <p className="text-xs text-slate-500">Platform</p>
            <p className={cn('text-sm font-medium mt-0.5', platform.color)}>{platform.label}</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-800/60 border border-white/5">
            <p className="text-xs text-slate-500">Added</p>
            <p className="text-sm font-medium text-white mt-0.5">{insight.createdAt}</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-800/60 border border-white/5">
            <p className="text-xs text-slate-500">Decision Impact</p>
            <p className="text-sm font-bold font-mono text-blue-400 mt-0.5">{insight.usedInDecisions} times</p>
          </div>
        </div>
      </Card>

      {/* AI Application */}
      <Card className="p-5" glow="purple">
        <h4 className="text-sm font-semibold text-white mb-3">🤖 How AI Uses This Insight</h4>
        <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/20">
          <p className="text-xs text-slate-300 leading-relaxed">
            {insight.type === 'success'
              ? `This success pattern is automatically applied when the Strategy Planner Agent detects similar market conditions. It has influenced ${insight.usedInDecisions} campaign recommendations, boosting average predicted ROAS by incorporating this behavioral pattern into the Random Forest model's feature set.`
              : insight.type === 'failure'
              ? `This failure pattern acts as a hard rule in the Decision Engine. When similar conditions are detected (same niche, seasonality, or targeting parameters), the system automatically flags the campaign risk and reduces confidence score by 25-35 points.`
              : insight.type === 'pattern'
              ? `This data pattern is embedded as a feature in the ML prediction model. The Pattern Recognition Layer uses it to adjust CPA and ROAS predictions based on temporal and behavioral signals matching this pattern.`
              : insight.type === 'audience'
              ? `This audience insight is stored in the Vector Database and retrieved via semantic similarity when building audience profiles. It directly influences audience recommendations in the Strategy Planner Agent's output.`
              : `This creative learning is applied by the Creative Recommendation module. When campaigns in similar niches are being set up, this pattern is surfaced with a relevance score of ${insight.relevanceScore}% as a top creative direction.`
            }
          </p>
        </div>
      </Card>
    </div>
  );
};

export const LearningInsights: React.FC = () => {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | MemoryInsight['type']>('all');
  const [selected, setSelected] = useState<MemoryInsight>(memoryInsights[0]);

  const filtered = memoryInsights.filter(i => {
    const matchSearch = i.title.toLowerCase().includes(search.toLowerCase()) ||
                        i.content.toLowerCase().includes(search.toLowerCase()) ||
                        i.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchType = typeFilter === 'all' || i.type === typeFilter;
    return matchSearch && matchType;
  });

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4" glow="purple">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
              <Database size={16} className="text-purple-400" />
            </div>
            <div>
              <p className="text-xl font-bold font-mono text-white">{memoryInsights.length}</p>
              <p className="text-xs text-slate-500">Memory Entries</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <Lightbulb size={16} className="text-emerald-400" />
            </div>
            <div>
              <p className="text-xl font-bold font-mono text-white">
                {memoryInsights.reduce((s, i) => s + i.usedInDecisions, 0)}
              </p>
              <p className="text-xs text-slate-500">Decision Uses</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <Brain size={16} className="text-blue-400" />
            </div>
            <div>
              <p className="text-xl font-bold font-mono text-white">{systemMetrics.modelsAccuracy}%</p>
              <p className="text-xs text-slate-500">Model Accuracy</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
              <BookOpen size={16} className="text-amber-400" />
            </div>
            <div>
              <p className="text-xl font-bold font-mono text-white">
                {Math.round(memoryInsights.reduce((s, i) => s + i.relevanceScore, 0) / memoryInsights.length)}%
              </p>
              <p className="text-xs text-slate-500">Avg Relevance</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search insights, tags, content..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-slate-800/80 border border-white/5 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:border-blue-500/50 transition-all"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {(['all', 'success', 'failure', 'pattern', 'audience', 'creative'] as const).map(f => (
              <button
                key={f}
                onClick={() => setTypeFilter(f)}
                className={cn(
                  'px-3 py-2 rounded-lg text-xs font-medium border transition-all',
                  typeFilter === f
                    ? 'bg-blue-500/15 text-blue-400 border-blue-500/30'
                    : 'text-slate-500 border-transparent hover:text-slate-300 hover:bg-white/4'
                )}
              >
                {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        <div className="xl:col-span-2 space-y-3">
          <p className="text-xs text-slate-500 px-1">{filtered.length} insights</p>
          <div className="space-y-3 max-h-[calc(100vh-320px)] overflow-y-auto pr-1">
            {filtered.map(insight => (
              <MemoryCard
                key={insight.id}
                insight={insight}
                onSelect={setSelected}
                selected={selected.id === insight.id}
              />
            ))}
          </div>
        </div>
        <div className="xl:col-span-3 max-h-[calc(100vh-320px)] overflow-y-auto">
          <InsightDetail insight={selected} />
        </div>
      </div>
    </div>
  );
};

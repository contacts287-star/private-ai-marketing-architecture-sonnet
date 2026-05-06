import React, { useState } from 'react';
import { Brain, CheckCircle2, XCircle, Clock, Zap } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ScoreBar } from '../components/ui/ScoreBar';
import { dailyStrategy, agentStatuses } from '../data/mockData';
import type { ActionItem } from '../types';
import { cn } from '../utils/cn';

const priorityConfig = {
  critical: { color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', label: '🔴 CRITICAL' },
  high: { color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', label: '🟡 HIGH' },
  medium: { color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', label: '🔵 MEDIUM' },
  low: { color: 'text-slate-400', bg: 'bg-slate-500/10', border: 'border-slate-500/30', label: '⚪ LOW' },
};

const actionTypeConfig = {
  scale: { icon: '🚀', label: 'Scale', color: 'text-emerald-400' },
  kill: { icon: '💀', label: 'Kill', color: 'text-red-400' },
  test: { icon: '🧪', label: 'Test', color: 'text-blue-400' },
  optimize: { icon: '⚙️', label: 'Optimize', color: 'text-purple-400' },
  research: { icon: '🔍', label: 'Research', color: 'text-amber-400' },
};

export const AIStrategyCenter: React.FC = () => {
  const [actions, setActions] = useState<ActionItem[]>(dailyStrategy.actionItems);
  const [generating, setGenerating] = useState(false);

  const toggleApproval = (id: string) => {
    setActions(prev => prev.map(a => a.id === id ? { ...a, approved: !a.approved } : a));
  };

  const approveAll = () => {
    setActions(prev => prev.map(a => ({ ...a, approved: true })));
  };

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => setGenerating(false), 3000);
  };

  const priority = priorityConfig[dailyStrategy.priority];
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const approvedCount = actions.filter(a => a.approved).length;

  return (
    <div className="space-y-6">
      {/* AI Strategy Header */}
      <Card className="p-6" glow="purple">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/20 flex items-center justify-center">
              <Brain size={24} className="text-purple-400" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-bold text-white">Daily AI Strategy Report</h3>
                <Badge variant="purple" pulse>AI Generated</Badge>
              </div>
              <p className="text-sm text-slate-400">{today}</p>
              <div className="flex items-center gap-3 mt-2">
                <span className={cn('text-xs px-2 py-0.5 rounded-md border font-semibold', priority.color, priority.bg, priority.border)}>
                  {priority.label}
                </span>
                <span className="text-xs text-slate-500">Model v3.2 · 91.2% accuracy</span>
              </div>
            </div>
          </div>
          <button
            onClick={handleGenerate}
            disabled={generating}
            className={cn(
              'flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all',
              generating
                ? 'bg-purple-500/10 text-purple-400 border-purple-500/20 cursor-wait'
                : 'bg-purple-500/15 text-purple-400 border-purple-500/30 hover:bg-purple-500/25'
            )}
          >
            <Zap size={16} className={generating ? 'animate-spin' : ''} />
            {generating ? 'Generating...' : 'Regenerate Plan'}
          </button>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Strategy */}
        <div className="lg:col-span-2 space-y-5">
          {/* Recommended Product */}
          <Card className="p-5" glow="green">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-lg">🏆</span>
              <h4 className="text-sm font-semibold text-white">Today's Recommended Product</h4>
              <Badge variant="success" size="sm" pulse>HOT</Badge>
            </div>
            <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 mb-4">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <h3 className="text-lg font-bold text-white">{dailyStrategy.recommendedProduct.name}</h3>
                  <p className="text-sm text-slate-400 mt-0.5">{dailyStrategy.recommendedProduct.niche} · ${dailyStrategy.recommendedProduct.price}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold font-mono text-emerald-400">
                    {dailyStrategy.recommendedProduct.scores.winningScore.toFixed(0)}
                  </p>
                  <p className="text-xs text-slate-500">Winning Score</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="text-center p-2 rounded-lg bg-slate-800/60">
                  <p className="text-lg font-bold font-mono text-emerald-400">
                    {dailyStrategy.recommendedProduct.scores.successProbability}%
                  </p>
                  <p className="text-xs text-slate-500">Success Rate</p>
                </div>
                <div className="text-center p-2 rounded-lg bg-slate-800/60">
                  <p className="text-lg font-bold font-mono text-blue-400">${dailyStrategy.optimalBudget}</p>
                  <p className="text-xs text-slate-500">Daily Budget</p>
                </div>
                <div className="text-center p-2 rounded-lg bg-slate-800/60">
                  <p className="text-lg font-bold font-mono text-purple-400">
                    {dailyStrategy.recommendedProduct.scores.marketHeat}
                  </p>
                  <p className="text-xs text-slate-500">Market Heat</p>
                </div>
              </div>
            </div>

            {/* Score Breakdown */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Trend Velocity', value: dailyStrategy.recommendedProduct.scores.trendVelocity },
                { label: 'Engagement Growth', value: dailyStrategy.recommendedProduct.scores.engagementGrowth },
                { label: 'CPA Efficiency', value: dailyStrategy.recommendedProduct.scores.cpaEfficiency },
                { label: 'Competition Gap', value: dailyStrategy.recommendedProduct.scores.competitionGap },
              ].map(item => (
                <ScoreBar key={item.label} label={item.label} value={item.value} size="md" />
              ))}
            </div>
          </Card>

          {/* Strategy Details */}
          <Card className="p-5">
            <h4 className="text-sm font-semibold text-white mb-4">📋 Campaign Strategy</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-slate-800/60">
                  <p className="text-xs text-slate-500 mb-1">Marketing Angle</p>
                  <p className="text-sm font-medium text-white">{dailyStrategy.marketingAngle}</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/60">
                  <p className="text-xs text-slate-500 mb-1">Campaign Type</p>
                  <p className="text-sm font-medium text-white">{dailyStrategy.campaignType}</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/60">
                  <p className="text-xs text-slate-500 mb-1">Optimal Daily Budget</p>
                  <p className="text-xl font-bold font-mono text-emerald-400">${dailyStrategy.optimalBudget}</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-slate-800/60">
                  <p className="text-xs text-slate-500 mb-1">Target Audience</p>
                  <p className="text-sm font-medium text-white">
                    {dailyStrategy.targetAudience.ageRange} · {dailyStrategy.targetAudience.gender}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {(dailyStrategy.targetAudience.size / 1000000).toFixed(1)}M reach
                  </p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {dailyStrategy.targetAudience.interests.slice(0, 3).map(i => (
                      <span key={i} className="text-xs px-1.5 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded">
                        {i}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/60">
                  <p className="text-xs text-slate-500 mb-1">Expected Outcome</p>
                  <p className="text-xs text-slate-300">{dailyStrategy.expectedOutcome}</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Market Conditions */}
          <Card className="p-5">
            <h4 className="text-sm font-semibold text-white mb-3">🌍 Market Conditions</h4>
            <div className="p-4 rounded-xl bg-slate-800/60 border border-white/5">
              <p className="text-sm text-slate-300">{dailyStrategy.marketConditions}</p>
            </div>
          </Card>

          {/* AI Rationale */}
          <Card className="p-5" glow="blue">
            <h4 className="text-sm font-semibold text-white mb-3">🧠 AI Rationale & Decision Logic</h4>
            <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
              <p className="text-sm text-slate-300 leading-relaxed">{dailyStrategy.aiRationale}</p>
            </div>
          </Card>
        </div>

        {/* Action Items + Agent Status */}
        <div className="space-y-5">
          {/* Action Items */}
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-semibold text-white">⚡ Action Items</h4>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">{approvedCount}/{actions.length} approved</span>
                <button
                  onClick={approveAll}
                  className="text-xs px-2 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg hover:bg-emerald-500/20 transition-all"
                >
                  Approve All
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {actions.map((action) => {
                const pri = priorityConfig[action.priority];
                const type = actionTypeConfig[action.type];
                return (
                  <div
                    key={action.id}
                    className={cn(
                      'p-3 rounded-xl border transition-all',
                      action.approved
                        ? 'bg-emerald-500/5 border-emerald-500/20'
                        : 'bg-slate-800/60 border-white/5'
                    )}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm">{type.icon}</span>
                        <span className={cn('text-xs font-semibold', type.color)}>{type.label}</span>
                        <span className={cn('text-xs px-1.5 py-0.5 rounded border', pri.color, pri.bg, pri.border)}>
                          {action.priority.toUpperCase()}
                        </span>
                      </div>
                      <button
                        onClick={() => toggleApproval(action.id)}
                        className={cn(
                          'flex-shrink-0 p-1 rounded-lg transition-all',
                          action.approved
                            ? 'text-emerald-400 hover:text-emerald-300'
                            : 'text-slate-600 hover:text-slate-400'
                        )}
                      >
                        {action.approved ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                      </button>
                    </div>
                    <p className="text-xs text-slate-300">{action.action}</p>
                    {action.campaign && (
                      <p className="text-xs text-slate-600 mt-1 font-mono">ref: {action.campaign}</p>
                    )}
                  </div>
                );
              })}
            </div>

            {approvedCount > 0 && (
              <button className="w-full mt-4 py-2.5 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 rounded-xl text-sm font-semibold hover:bg-emerald-500/25 transition-all flex items-center justify-center gap-2">
                <Zap size={14} />
                Execute {approvedCount} Approved Action{approvedCount > 1 ? 's' : ''}
              </button>
            )}
          </Card>

          {/* Agent Status */}
          <Card className="p-5">
            <h4 className="text-sm font-semibold text-white mb-4">🤖 Agent Status</h4>
            <div className="space-y-3">
              {agentStatuses.map((agent) => {
                const statusConfig = {
                  running: { badge: 'success' as const, label: 'Running' },
                  processing: { badge: 'info' as const, label: 'Processing' },
                  idle: { badge: 'neutral' as const, label: 'Idle' },
                  error: { badge: 'danger' as const, label: 'Error' },
                };
                const config = statusConfig[agent.status];
                return (
                  <div key={agent.id} className="p-3 rounded-xl bg-slate-800/60 border border-white/5">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-medium text-slate-300">{agent.name}</span>
                      <Badge variant={config.badge} size="sm" pulse={agent.status === 'running'}>
                        {config.label}
                      </Badge>
                    </div>
                    {agent.currentTask && (
                      <p className="text-xs text-slate-600 mb-1.5">{agent.currentTask}</p>
                    )}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-slate-600">
                        <Clock size={10} />
                        <span className="text-xs">{new Date(agent.nextRun).toLocaleTimeString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="h-1 w-16 bg-slate-700 rounded-full">
                          <div
                            className="h-full bg-emerald-500 rounded-full"
                            style={{ width: `${agent.health}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-600 font-mono">{agent.health}%</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

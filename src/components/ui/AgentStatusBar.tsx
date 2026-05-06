import React from 'react';
import { Brain, Zap, BarChart2, Target, TrendingUp } from 'lucide-react';
import type { AgentStatus } from '../../types';
import { cn } from '../../utils/cn';

interface AgentStatusBarProps {
  agents: AgentStatus[];
}

const agentIcons: Record<string, React.ReactNode> = {
  agent_market: <TrendingUp size={14} />,
  agent_product: <Brain size={14} />,
  agent_campaign: <BarChart2 size={14} />,
  agent_strategy: <Target size={14} />,
  agent_optimizer: <Zap size={14} />,
};

const statusColors: Record<AgentStatus['status'], string> = {
  running: 'text-emerald-400',
  processing: 'text-blue-400',
  idle: 'text-slate-500',
  error: 'text-red-400',
};

const statusBg: Record<AgentStatus['status'], string> = {
  running: 'bg-emerald-500',
  processing: 'bg-blue-500',
  idle: 'bg-slate-600',
  error: 'bg-red-500',
};

export const AgentStatusBar: React.FC<AgentStatusBarProps> = ({ agents }) => {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {agents.map((agent) => (
        <div
          key={agent.id}
          className="group flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-white/5 hover:border-white/10 transition-all cursor-default"
          title={agent.currentTask || `Last run: ${new Date(agent.lastRun).toLocaleTimeString()}`}
        >
          <span className={statusColors[agent.status]}>
            {agentIcons[agent.id]}
          </span>
          <div className="relative flex h-1.5 w-1.5">
            {(agent.status === 'running' || agent.status === 'processing') && (
              <span className={cn('animate-ping absolute inline-flex h-full w-full rounded-full opacity-75', statusBg[agent.status])} />
            )}
            <span className={cn('relative inline-flex rounded-full h-1.5 w-1.5', statusBg[agent.status])} />
          </div>
          <span className="text-xs text-slate-400 hidden sm:block">
            {agent.name.split(' ')[0]}
          </span>
          <span className="text-xs font-mono text-slate-600 hidden md:block">
            {agent.tasksCompleted.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
};

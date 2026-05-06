import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glow?: 'green' | 'blue' | 'purple' | 'amber' | 'red' | 'none';
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children, className, glow = 'none', hover = false
}) => {
  const glowStyles = {
    green: 'shadow-[0_0_30px_rgba(16,185,129,0.08)] border-emerald-500/20',
    blue: 'shadow-[0_0_30px_rgba(59,130,246,0.08)] border-blue-500/20',
    purple: 'shadow-[0_0_30px_rgba(168,85,247,0.08)] border-purple-500/20',
    amber: 'shadow-[0_0_30px_rgba(245,158,11,0.08)] border-amber-500/20',
    red: 'shadow-[0_0_30px_rgba(239,68,68,0.08)] border-red-500/20',
    none: 'border-white/5',
  };

  return (
    <div className={cn(
      'relative rounded-2xl border bg-slate-900/80 backdrop-blur-sm',
      glowStyles[glow],
      hover && 'transition-all duration-300 hover:border-white/10 hover:bg-slate-900/90 hover:-translate-y-0.5',
      className
    )}>
      {children}
    </div>
  );
};

interface MetricCardProps {
  label: string;
  value: string | number;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
  color?: 'green' | 'blue' | 'purple' | 'amber' | 'red' | 'cyan';
  subtitle?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label, value, change, changeType = 'neutral', icon, color = 'blue', subtitle
}) => {
  const colorMap = {
    green: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
    blue: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/20' },
    purple: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/20' },
    amber: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
    red: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/20' },
    cyan: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/20' },
  };

  const colors = colorMap[color];

  return (
    <Card hover className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-slate-500 uppercase tracking-wider font-medium mb-1">{label}</p>
          <p className={`text-2xl font-bold font-mono ${colors.text}`}>{value}</p>
          {subtitle && <p className="text-xs text-slate-600 mt-1">{subtitle}</p>}
          {change && (
            <div className="flex items-center gap-1 mt-2">
              <span className={cn(
                'text-xs font-medium',
                changeType === 'up' ? 'text-emerald-400' :
                changeType === 'down' ? 'text-red-400' : 'text-slate-500'
              )}>
                {changeType === 'up' ? '↑' : changeType === 'down' ? '↓' : '→'} {change}
              </span>
            </div>
          )}
        </div>
        {icon && (
          <div className={cn('p-2.5 rounded-xl border flex-shrink-0', colors.bg, colors.border)}>
            <span className={colors.text}>{icon}</span>
          </div>
        )}
      </div>
    </Card>
  );
};

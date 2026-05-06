import React from 'react';
import { cn } from '../../utils/cn';

interface ScoreBarProps {
  label: string;
  value: number;
  max?: number;
  size?: 'sm' | 'md';
  showValue?: boolean;
  colorThreshold?: boolean;
}

export const ScoreBar: React.FC<ScoreBarProps> = ({
  label, value, max = 100, size = 'sm', showValue = true, colorThreshold = true
}) => {
  const pct = Math.min((value / max) * 100, 100);

  const getColor = () => {
    if (!colorThreshold) return 'bg-blue-500';
    if (pct >= 80) return 'bg-emerald-500';
    if (pct >= 60) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const getTextColor = () => {
    if (!colorThreshold) return 'text-blue-400';
    if (pct >= 80) return 'text-emerald-400';
    if (pct >= 60) return 'text-amber-400';
    return 'text-red-400';
  };

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <span className={cn('text-slate-400', size === 'sm' ? 'text-xs' : 'text-sm')}>{label}</span>
        {showValue && (
          <span className={cn('font-mono font-semibold', getTextColor(), size === 'sm' ? 'text-xs' : 'text-sm')}>
            {value}
          </span>
        )}
      </div>
      <div className={cn('rounded-full bg-slate-800', size === 'sm' ? 'h-1.5' : 'h-2')}>
        <div
          className={cn('h-full rounded-full transition-all duration-700', getColor())}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

interface RadarScoreProps {
  score: number;
  label: string;
  size?: 'sm' | 'md' | 'lg';
}

export const RadarScore: React.FC<RadarScoreProps> = ({ score, label, size = 'md' }) => {
  const radius = size === 'sm' ? 28 : size === 'md' ? 36 : 44;
  const strokeWidth = size === 'sm' ? 3 : 4;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getColor = () => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const svgSize = (radius + strokeWidth) * 2;
  const center = radius + strokeWidth;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative">
        <svg width={svgSize} height={svgSize} className="-rotate-90">
          <circle cx={center} cy={center} r={radius} fill="none" stroke="#1e293b" strokeWidth={strokeWidth} />
          <circle
            cx={center} cy={center} r={radius} fill="none"
            stroke={getColor()} strokeWidth={strokeWidth}
            strokeDasharray={circumference} strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1s ease' }}
          />
        </svg>
        <span
          className="absolute inset-0 flex items-center justify-center font-bold font-mono"
          style={{ color: getColor(), fontSize: size === 'sm' ? '11px' : size === 'md' ? '14px' : '18px' }}
        >
          {score}
        </span>
      </div>
      <span className="text-xs text-slate-500 text-center leading-tight">{label}</span>
    </div>
  );
};

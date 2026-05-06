import React from 'react';
import {
  LayoutDashboard, FlaskConical, BarChart3, Brain,
  Calculator, Radar, Database, ChevronRight,
  Zap, Shield, Settings
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { useTranslation } from 'react-i18next';

export type PageId =
  | 'executive'
  | 'products'
  | 'campaigns'
  | 'strategy'
  | 'simulator'
  | 'competitors'
  | 'memory';

interface NavItem {
  id: PageId;
  icon: React.ReactNode;
  badge?: string;
  badgeColor?: string;
}

const navItems: NavItem[] = [
  {
    id: 'executive',
    icon: <LayoutDashboard size={18} />,
    badge: '5 HOT',
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    id: 'products',
    icon: <FlaskConical size={18} />,
    badge: '5 HOT',
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    id: 'campaigns',
    icon: <BarChart3 size={18} />,
    badge: '14 LIVE',
    badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  },
  {
    id: 'strategy',
    icon: <Brain size={18} />,
    badge: 'TODAY',
    badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  },
  {
    id: 'simulator',
    icon: <Calculator size={18} />,
  },
  {
    id: 'competitors',
    icon: <Radar size={18} />,
    badge: '4 TRACKED',
    badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  },
  {
    id: 'memory',
    icon: <Database size={18} />,
    badge: '6 NEW',
    badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  },
];

interface SidebarProps {
  activePage: PageId;
  onPageChange: (page: PageId) => void;
  collapsed?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ activePage, onPageChange, collapsed = false }) => {
  const { t } = useTranslation();

  return (
    <aside className={cn(
      'flex flex-col h-full bg-slate-950 border-r border-white/5 transition-all duration-300',
      collapsed ? 'w-16' : 'w-64'
    )}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/5">
        <div className="relative flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Zap size={18} className="text-white" />
          </div>
          <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-slate-950 animate-pulse" />
        </div>
        {!collapsed && (
          <div>
            <h1 className="text-sm font-bold text-white tracking-tight">NEXUS<span className="text-blue-400">AI</span></h1>
            <p className="text-xs text-slate-600">{t('layout.sidebar.marketingIntelligence') || 'Marketing Intelligence'}</p>
          </div>
        )}
      </div>

      {/* AI Status */}
      {!collapsed && (
        <div className="mx-3 mt-3 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/15">
          <div className="flex items-center gap-2">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </div>
            <span className="text-xs text-emerald-400 font-medium">{t('layout.sidebar.aiEngineActive') || 'AI Engine Active'}</span>
          </div>
          <p className="text-xs text-slate-600 mt-1 ml-4">{t('layout.sidebar.agentsRunning') || '5 agents running • Model v3.2'}</p>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
        {!collapsed && (
          <p className="px-3 mb-2 text-xs font-semibold text-slate-600 uppercase tracking-wider">
            {t('layout.sidebar.intelligenceModules') || 'Intelligence Modules'}
          </p>
        )}
        {navItems.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 group',
                isActive
                  ? 'bg-blue-500/15 text-blue-400 border border-blue-500/20'
                  : 'text-slate-500 hover:text-slate-300 hover:bg-white/4 border border-transparent'
              )}
            >
              <span className={cn('flex-shrink-0', isActive ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300')}>
                {item.icon}
              </span>
              {!collapsed && (
                <>
                  <div className="flex-1 text-left">
                    <span className="block text-xs font-medium">{t(`app:${item.id}`) || item.id}</span>
                    <span className="block text-xs text-slate-600 mt-0.5">{t(`app:${item.id}Ar`) || ''}</span>
                  </div>
                  {item.badge && (
                    <span className={cn('text-xs px-1.5 py-0.5 rounded-md border font-mono', item.badgeColor)}>
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight size={14} className="text-blue-400 flex-shrink-0" />}
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-white/5 space-y-1">
        <div className={cn('flex items-center gap-2 px-3 py-2 rounded-lg', collapsed ? 'justify-center' : '')}>
          <Shield size={14} className="text-slate-600 flex-shrink-0" />
          {!collapsed && <span className="text-xs text-slate-600">{t('layout.sidebar.privateEncrypted') || 'Private & Encrypted'}</span>}
        </div>
        <div className={cn('flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/4 cursor-pointer transition-colors', collapsed ? 'justify-center' : '')}>
          <Settings size={14} className="text-slate-600 flex-shrink-0" />
          {!collapsed && <span className="text-xs text-slate-600">{t('layout.sidebar.systemSettings') || 'System Settings'}</span>}
        </div>
      </div>
    </aside>
  );
};

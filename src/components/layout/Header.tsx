import React, { useState, useEffect } from 'react';
import { Bell, RefreshCw, Menu, Clock, Activity } from 'lucide-react';
import { AgentStatusBar } from '../ui/AgentStatusBar';
import type { AgentStatus } from '../../types';
import { cn } from '../../utils/cn';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';

interface HeaderProps {
  title: string;
  subtitle?: string;
  agents: AgentStatus[];
  onMenuToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title, subtitle, agents, onMenuToggle }) => {
  const { t } = useTranslation();
  const [time, setTime] = useState(new Date());
  const [refreshing, setRefreshing] = useState(false);
  const [language, setLanguage] = useState(i18n.language);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleLanguageChange = (lng: string) => {
      setLanguage(lng);
    };
    i18n.on('languageChanged', handleLanguageChange);
    return () => {
      i18n.off('languageChanged', handleLanguageChange);
    };
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  };

  const runningAgents = agents.filter(a => a.status === 'running' || a.status === 'processing').length;

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 bg-slate-950/80 backdrop-blur-sm sticky top-0 z-20">
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="p-1.5 rounded-lg hover:bg-white/5 text-slate-500 hover:text-slate-300 transition-colors"
        >
          <Menu size={18} />
        </button>
        <div>
          <h2 className="text-sm font-semibold text-white">{t(`app:${title.toLowerCase().replace(/\s+/g, '')}`) || title}</h2>
          {subtitle && <p className="text-xs text-slate-600">{t(`app:${subtitle.toLowerCase().replace(/\s+/g, '')}`) || subtitle}</p>}
        </div>
      </div>

      {/* Center — Agent Status */}
      <div className="hidden lg:flex items-center gap-3">
        <AgentStatusBar agents={agents} />
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Live indicator */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/60 border border-white/5">
          <Activity size={12} className="text-emerald-400" />
          <span className="text-xs text-slate-400 font-mono">{runningAgents} agents live</span>
        </div>

        {/* Time */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/60 border border-white/5">
          <Clock size={12} className="text-slate-500" />
          <span className="text-xs text-slate-400 font-mono">
            {time.toLocaleTimeString(language === 'ar' ? 'ar-SA' : 'en-US', { hour12: false })}
          </span>
        </div>

        {/* Language Switcher */}
        <div className="relative">
          <button
            onClick={() => i18n.changeLanguage(language === 'ar' ? 'en' : 'ar')}
            className="p-2 rounded-lg hover:bg-white/5 text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1"
          >
            <span className="text-xs font-mono">{language === 'ar' ? t('languageSwitcher.english') : t('languageSwitcher.arabic')}</span>
          </button>
        </div>

        {/* Refresh */}
        <button
          onClick={handleRefresh}
          className="p-2 rounded-lg hover:bg-white/5 text-slate-500 hover:text-slate-300 transition-colors"
          title="Refresh data"
        >
          <RefreshCw size={16} className={cn(refreshing && 'animate-spin')} />
        </button>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-white/5 text-slate-500 hover:text-slate-300 transition-colors">
          <Bell size={16} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full border border-slate-950" />
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white cursor-pointer">
          AI
        </div>
      </div>
    </header>
  );
};

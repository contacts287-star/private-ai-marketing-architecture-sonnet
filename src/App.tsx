import { useState } from 'react';
import { Sidebar, type PageId } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { ExecutiveOverview } from './pages/ExecutiveOverview';
import { WinningProductsLab } from './pages/WinningProductsLab';
import { CampaignIntelligence } from './pages/CampaignIntelligence';
import { AIStrategyCenter } from './pages/AIStrategyCenter';
import { PredictionSimulator } from './pages/PredictionSimulator';
import { CompetitorRadar } from './pages/CompetitorRadar';
import { LearningInsights } from './pages/LearningInsights';
import { agentStatuses } from './data/mockData';
import { useTranslation } from 'react-i18next';

export default function App() {
  const { t } = useTranslation();
  const [activePage, setActivePage] = useState<PageId>('executive');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const pageConfig: Record<PageId, { title: string; subtitle: string }> = {
    executive: {
      title: t('app:executiveOverview') || 'Executive Overview',
      subtitle: t('app:executiveOverviewSubtitle') || 'Real-time marketing intelligence dashboard'
    },
    products: {
      title: t('app:winningProductsLab') || 'Winning Products Lab',
      subtitle: t('app:winningProductsLabSubtitle') || 'AI-powered product scoring and opportunity detection'
    },
    campaigns: {
      title: t('app:campaignIntelligence') || 'Campaign Intelligence',
      subtitle: t('app:campaignIntelligenceSubtitle') || 'Automated KPI analysis and optimization decisions'
    },
    strategy: {
      title: t('app:aiStrategyCenter') || 'AI Strategy Center',
      subtitle: t('app:aiStrategyCenterSubtitle') || "Today's AI-generated marketing plan and action items"
    },
    simulator: {
      title: t('app:predictionSimulator') || 'Prediction Simulator',
      subtitle: t('app:predictionSimulatorSubtitle') || 'ML-powered campaign forecasting engine'
    },
    competitors: {
      title: t('app:competitorRadar') || 'Competitor Radar',
      subtitle: t('app:competitorRadarSubtitle') || 'Real-time competitive intelligence and counter-strategies'
    },
    memory: {
      title: t('app:learningInsights') || 'Learning Insights',
      subtitle: t('app:learningInsightsSubtitle') || 'AI knowledge base — patterns, wins, failures, audience data'
    },
  };

  const currentPage = pageConfig[activePage];

  const renderPage = () => {
    switch (activePage) {
      case 'executive': return <ExecutiveOverview />;
      case 'products': return <WinningProductsLab />;
      case 'campaigns': return <CampaignIntelligence />;
      case 'strategy': return <AIStrategyCenter />;
      case 'simulator': return <PredictionSimulator />;
      case 'competitors': return <CompetitorRadar />;
      case 'memory': return <LearningInsights />;
      default: return <ExecutiveOverview />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-white overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-grid opacity-100" />
        <div className="absolute top-0 left-64 w-[600px] h-[400px] bg-blue-500/3 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-purple-500/3 rounded-full blur-[100px]" />
      </div>

      {/* Sidebar */}
      <div className={`flex-shrink-0 relative z-30 transition-all duration-300 ${sidebarCollapsed ? 'w-16' : 'w-64'}`}>
        <Sidebar
          activePage={activePage}
          onPageChange={setActivePage}
          collapsed={sidebarCollapsed}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        <Header
          title={currentPage.title}
          subtitle={currentPage.subtitle}
          agents={agentStatuses}
          onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 max-w-[1600px] mx-auto animate-fade-in">
            {renderPage()}
          </div>
        </main>
      </div>

      {/* Mobile overlay */}
      {!sidebarCollapsed && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarCollapsed(true)}
        />
      )}
    </div>
  );
}

// ============================================================
// NEXUS AI MARKETING SYSTEM — Core Type Definitions
// ============================================================

export interface Product {
  id: string;
  name: string;
  niche: string;
  price: number;
  country: string;
  category: string;
  problemSolved: string;
  platform: string[];
  addedAt: string;
  scores: ProductScores;
  status: 'hot' | 'testing' | 'high_risk' | 'winner' | 'dead';
}

export interface ProductScores {
  trendVelocity: number;
  adLongevity: number;
  engagementRate: number;
  competitionIndex: number;
  seasonalityFit: number;
  productScore: number;
  winningScore: number;
  successProbability: number;
  engagementGrowth: number;
  cpaEfficiency: number;
  competitionGap: number;
  marketHeat: number;
  creativeStability: number;
}

export interface Campaign {
  id: string;
  name: string;
  productId: string;
  platform: 'meta' | 'google' | 'tiktok';
  status: 'active' | 'paused' | 'completed' | 'testing';
  budget: number;
  spent: number;
  startDate: string;
  endDate?: string;
  country: string;
  audience: AudienceProfile;
  kpis: CampaignKPIs;
  creativeAngle: string;
  aiInsights: string[];
  recommendation: 'scale' | 'kill' | 'maintain' | 'test' | 'optimize';
  confidenceScore: number;
}

export interface CampaignKPIs {
  roas: number;
  cpa: number;
  ctr: number;
  cpc: number;
  frequency: number;
  impressions: number;
  clicks: number;
  conversions: number;
  revenue: number;
  spend: number;
}

export interface AudienceProfile {
  ageRange: string;
  gender: string;
  interests: string[];
  behaviors: string[];
  locations: string[];
  size: number;
}

export interface AgentStatus {
  id: string;
  name: string;
  status: 'running' | 'idle' | 'error' | 'processing';
  lastRun: string;
  nextRun: string;
  tasksCompleted: number;
  currentTask?: string;
  health: number;
}

export interface MarketSignal {
  id: string;
  type: 'trend' | 'competitor' | 'opportunity' | 'warning';
  title: string;
  description: string;
  platform: string;
  score: number;
  timestamp: string;
  actionable: boolean;
  tags: string[];
}

export interface PredictionInput {
  productName: string;
  productType: string;
  price: number;
  budget: number;
  country: string;
  platform: string;
  audienceSize: number;
  creativeType: string;
  niche: string;
}

export interface PredictionOutput {
  expectedROAS: number;
  expectedCPA: number;
  successProbability: number;
  riskLevel: 'low' | 'medium' | 'high' | 'very_high';
  recommendation: 'launch' | 'reject' | 'optimize_first';
  confidence: number;
  reasoning: string[];
  estimatedRevenue: number;
  breakEvenPoint: number;
  scenarios: {
    pessimistic: ScenarioData;
    realistic: ScenarioData;
    optimistic: ScenarioData;
  };
}

export interface ScenarioData {
  roas: number;
  cpa: number;
  revenue: number;
  profit: number;
}

export interface DailyStrategy {
  date: string;
  recommendedProduct: Product;
  optimalBudget: number;
  targetAudience: AudienceProfile;
  marketingAngle: string;
  campaignType: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  expectedOutcome: string;
  actionItems: ActionItem[];
  marketConditions: string;
  aiRationale: string;
}

export interface ActionItem {
  id: string;
  action: string;
  priority: 'high' | 'medium' | 'low';
  type: 'scale' | 'kill' | 'test' | 'optimize' | 'research';
  campaign?: string;
  approved: boolean;
}

export interface MemoryInsight {
  id: string;
  type: 'success' | 'failure' | 'pattern' | 'audience' | 'creative';
  title: string;
  content: string;
  tags: string[];
  relevanceScore: number;
  createdAt: string;
  usedInDecisions: number;
  niche: string;
  platform: string;
}

export interface CompetitorData {
  id: string;
  brand: string;
  platform: string;
  adCount: number;
  estimatedSpend: number;
  topCreativeAngles: string[];
  topProducts: string[];
  engagementScore: number;
  marketShare: number;
  trend: 'rising' | 'stable' | 'declining';
  lastSeen: string;
}

export interface SystemMetrics {
  totalProductsAnalyzed: number;
  activeCampaigns: number;
  avgROAS: number;
  totalRevenue: number;
  totalSpend: number;
  winRate: number;
  modelsAccuracy: number;
  dataPointsProcessed: number;
  lastModelUpdate: string;
  systemHealth: number;
}

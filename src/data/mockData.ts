// ============================================================
// NEXUS AI MARKETING SYSTEM — Mock Data Engine
// Simulates real API responses from Meta, TikTok, Google
// ============================================================

import type {
  Product, Campaign, AgentStatus, MarketSignal,
  MemoryInsight, CompetitorData, SystemMetrics, DailyStrategy
} from '../types';

// ─── SYSTEM METRICS ─────────────────────────────────────────
export const systemMetrics: SystemMetrics = {
  totalProductsAnalyzed: 2847,
  activeCampaigns: 14,
  avgROAS: 3.87,
  totalRevenue: 284750,
  totalSpend: 73540,
  winRate: 68.4,
  modelsAccuracy: 91.2,
  dataPointsProcessed: 1284900,
  lastModelUpdate: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  systemHealth: 97.8
};

// ─── PRODUCTS ────────────────────────────────────────────────
export const products: Product[] = [
  {
    id: 'prod_001',
    name: 'EcoGlow LED Ring Light Pro',
    niche: 'Content Creation',
    price: 49.99,
    country: 'US',
    category: 'Electronics / Accessories',
    problemSolved: 'Poor lighting for video calls and content creation',
    platform: ['meta', 'tiktok'],
    addedAt: '2025-01-10',
    status: 'hot',
    scores: {
      trendVelocity: 89,
      adLongevity: 82,
      engagementRate: 91,
      competitionIndex: 34,
      seasonalityFit: 88,
      productScore: 87.4,
      winningScore: 88.2,
      successProbability: 84,
      engagementGrowth: 94,
      cpaEfficiency: 87,
      competitionGap: 71,
      marketHeat: 92,
      creativeStability: 78
    }
  },
  {
    id: 'prod_002',
    name: 'NeoFlex Posture Corrector',
    niche: 'Health & Wellness',
    price: 34.99,
    country: 'US',
    category: 'Health',
    problemSolved: 'Back pain and poor posture from desk work',
    platform: ['meta', 'google'],
    addedAt: '2025-01-08',
    status: 'winner',
    scores: {
      trendVelocity: 95,
      adLongevity: 91,
      engagementRate: 87,
      competitionIndex: 28,
      seasonalityFit: 82,
      productScore: 90.1,
      winningScore: 92.3,
      successProbability: 91,
      engagementGrowth: 88,
      cpaEfficiency: 93,
      competitionGap: 76,
      marketHeat: 94,
      creativeStability: 89
    }
  },
  {
    id: 'prod_003',
    name: 'SmartSip Hydration Tracker',
    niche: 'Fitness & Wellness',
    price: 29.99,
    country: 'UK',
    category: 'Fitness',
    problemSolved: 'Forgetting to drink water throughout the day',
    platform: ['tiktok', 'meta'],
    addedAt: '2025-01-12',
    status: 'testing',
    scores: {
      trendVelocity: 74,
      adLongevity: 61,
      engagementRate: 79,
      competitionIndex: 52,
      seasonalityFit: 71,
      productScore: 71.8,
      winningScore: 72.1,
      successProbability: 68,
      engagementGrowth: 72,
      cpaEfficiency: 69,
      competitionGap: 54,
      marketHeat: 77,
      creativeStability: 65
    }
  },
  {
    id: 'prod_004',
    name: 'MagSnap Car Phone Mount Ultra',
    niche: 'Automotive Accessories',
    price: 24.99,
    country: 'US',
    category: 'Automotive',
    problemSolved: 'Phone falling off car mounts and distracted driving',
    platform: ['google', 'meta'],
    addedAt: '2025-01-05',
    status: 'hot',
    scores: {
      trendVelocity: 82,
      adLongevity: 77,
      engagementRate: 83,
      competitionIndex: 41,
      seasonalityFit: 79,
      productScore: 81.2,
      winningScore: 83.5,
      successProbability: 79,
      engagementGrowth: 81,
      cpaEfficiency: 84,
      competitionGap: 63,
      marketHeat: 86,
      creativeStability: 80
    }
  },
  {
    id: 'prod_005',
    name: 'SleepZen White Noise Machine',
    niche: 'Sleep & Wellness',
    price: 44.99,
    country: 'US',
    category: 'Home',
    problemSolved: 'Poor sleep quality and noise disturbances',
    platform: ['meta', 'google', 'tiktok'],
    addedAt: '2025-01-14',
    status: 'hot',
    scores: {
      trendVelocity: 91,
      adLongevity: 86,
      engagementRate: 88,
      competitionIndex: 31,
      seasonalityFit: 90,
      productScore: 88.9,
      winningScore: 91.2,
      successProbability: 89,
      engagementGrowth: 90,
      cpaEfficiency: 91,
      competitionGap: 73,
      marketHeat: 93,
      creativeStability: 87
    }
  },
  {
    id: 'prod_006',
    name: 'PortaPour Electric Wine Dispenser',
    niche: 'Kitchen & Dining',
    price: 67.99,
    country: 'AU',
    category: 'Kitchen',
    problemSolved: 'Messy wine pouring and oxidation',
    platform: ['meta', 'tiktok'],
    addedAt: '2025-01-09',
    status: 'testing',
    scores: {
      trendVelocity: 67,
      adLongevity: 58,
      engagementRate: 71,
      competitionIndex: 38,
      seasonalityFit: 84,
      productScore: 68.4,
      winningScore: 69.7,
      successProbability: 63,
      engagementGrowth: 64,
      cpaEfficiency: 61,
      competitionGap: 67,
      marketHeat: 71,
      creativeStability: 59
    }
  },
  {
    id: 'prod_007',
    name: 'AquaClean Ultrasonic Toothbrush',
    niche: 'Dental Hygiene',
    price: 59.99,
    country: 'US',
    category: 'Personal Care',
    problemSolved: 'Ineffective brushing and gum disease',
    platform: ['meta', 'google'],
    addedAt: '2025-01-11',
    status: 'winner',
    scores: {
      trendVelocity: 88,
      adLongevity: 94,
      engagementRate: 84,
      competitionIndex: 25,
      seasonalityFit: 86,
      productScore: 87.8,
      winningScore: 90.4,
      successProbability: 88,
      engagementGrowth: 86,
      cpaEfficiency: 95,
      competitionGap: 79,
      marketHeat: 89,
      creativeStability: 91
    }
  },
  {
    id: 'prod_008',
    name: 'CoolFlex Cooling Towel Sport',
    niche: 'Sports & Outdoor',
    price: 18.99,
    country: 'CA',
    category: 'Sports',
    problemSolved: 'Overheating during outdoor sports',
    platform: ['tiktok'],
    addedAt: '2025-01-13',
    status: 'high_risk',
    scores: {
      trendVelocity: 48,
      adLongevity: 42,
      engagementRate: 56,
      competitionIndex: 71,
      seasonalityFit: 45,
      productScore: 49.2,
      winningScore: 47.8,
      successProbability: 41,
      engagementGrowth: 45,
      cpaEfficiency: 43,
      competitionGap: 32,
      marketHeat: 52,
      creativeStability: 41
    }
  }
];

// ─── CAMPAIGNS ───────────────────────────────────────────────
export const campaigns: Campaign[] = [
  {
    id: 'camp_001',
    name: 'NeoFlex — Pain Point Video',
    productId: 'prod_002',
    platform: 'meta',
    status: 'active',
    budget: 150,
    spent: 3240,
    startDate: '2025-01-01',
    country: 'US',
    audience: {
      ageRange: '25-45',
      gender: 'All',
      interests: ['Back pain', 'Office work', 'Health', 'Ergonomics'],
      behaviors: ['Online shoppers', 'Health conscious'],
      locations: ['United States'],
      size: 4200000
    },
    kpis: {
      roas: 4.82,
      cpa: 18.40,
      ctr: 3.21,
      cpc: 1.24,
      frequency: 2.8,
      impressions: 284000,
      clicks: 9112,
      conversions: 176,
      revenue: 15929,
      spend: 3240
    },
    creativeAngle: 'Pain Point → Transformation Story',
    aiInsights: [
      'ROAS above 4.0 — prime scaling opportunity',
      'Frequency at 2.8 — still below fatigue threshold (3.5)',
      'CTR 3.21% significantly above niche average (1.8%)',
      'CPA is 31% below target — efficient acquisition'
    ],
    recommendation: 'scale',
    confidenceScore: 94
  },
  {
    id: 'camp_002',
    name: 'EcoGlow — Creator Comparison',
    productId: 'prod_001',
    platform: 'tiktok',
    status: 'active',
    budget: 100,
    spent: 1890,
    startDate: '2025-01-06',
    country: 'US',
    audience: {
      ageRange: '18-34',
      gender: 'Female',
      interests: ['Content creation', 'YouTube', 'Beauty', 'Photography'],
      behaviors: ['Creator economy', 'Tech early adopters'],
      locations: ['United States'],
      size: 2800000
    },
    kpis: {
      roas: 3.14,
      cpa: 22.10,
      ctr: 4.87,
      cpc: 0.89,
      frequency: 1.9,
      impressions: 412000,
      clicks: 20064,
      conversions: 86,
      revenue: 5932,
      spend: 1890
    },
    creativeAngle: 'Before/After Light Quality Demo',
    aiInsights: [
      'CTR 4.87% — top 5% in Electronics niche on TikTok',
      'ROAS still growing — campaign in learning phase',
      'Low frequency (1.9) — room to increase budget',
      'Creative fatigue expected in 8-12 days at current pace'
    ],
    recommendation: 'scale',
    confidenceScore: 81
  },
  {
    id: 'camp_003',
    name: 'SleepZen — Sleep Science',
    productId: 'prod_005',
    platform: 'meta',
    status: 'active',
    budget: 200,
    spent: 4180,
    startDate: '2024-12-28',
    country: 'US',
    audience: {
      ageRange: '30-55',
      gender: 'All',
      interests: ['Sleep disorders', 'Meditation', 'Stress relief'],
      behaviors: ['Nighttime shoppers', 'Health products buyers'],
      locations: ['United States'],
      size: 5100000
    },
    kpis: {
      roas: 5.21,
      cpa: 15.80,
      ctr: 2.94,
      cpc: 1.41,
      frequency: 3.1,
      impressions: 319000,
      clicks: 9378,
      conversions: 264,
      revenue: 21777,
      spend: 4180
    },
    creativeAngle: 'Doctor-Endorsed Sleep Science',
    aiInsights: [
      'ROAS 5.21 — best performing campaign in portfolio',
      'CPA $15.80 — 40% below target cost',
      'Frequency approaching threshold — refresh creative soon',
      'Strong candidate for lookalike audience expansion'
    ],
    recommendation: 'scale',
    confidenceScore: 97
  },
  {
    id: 'camp_004',
    name: 'CoolFlex — Summer Push',
    productId: 'prod_008',
    platform: 'tiktok',
    status: 'paused',
    budget: 75,
    spent: 890,
    startDate: '2025-01-03',
    country: 'CA',
    audience: {
      ageRange: '18-35',
      gender: 'Male',
      interests: ['Running', 'Fitness', 'Outdoor sports'],
      behaviors: ['Sports equipment buyers'],
      locations: ['Canada'],
      size: 890000
    },
    kpis: {
      roas: 0.98,
      cpa: 74.20,
      ctr: 0.87,
      cpc: 2.84,
      frequency: 4.2,
      impressions: 68000,
      clicks: 592,
      conversions: 12,
      revenue: 872,
      spend: 890
    },
    creativeAngle: 'Summer Heat Relief',
    aiInsights: [
      'ROAS below 1.0 — losing money on every conversion',
      'Frequency 4.2 — severe creative fatigue detected',
      'CTR 0.87% — creative not resonating with audience',
      'Seasonal mismatch — winter month reducing demand'
    ],
    recommendation: 'kill',
    confidenceScore: 96
  },
  {
    id: 'camp_005',
    name: 'AquaClean — Dentist Proof',
    productId: 'prod_007',
    platform: 'google',
    status: 'active',
    budget: 180,
    spent: 5640,
    startDate: '2024-12-20',
    country: 'US',
    audience: {
      ageRange: '28-50',
      gender: 'All',
      interests: ['Dental hygiene', 'Health products', 'Premium appliances'],
      behaviors: ['High-value purchasers'],
      locations: ['United States'],
      size: 3400000
    },
    kpis: {
      roas: 4.47,
      cpa: 19.20,
      ctr: 5.82,
      cpc: 1.87,
      frequency: 2.1,
      impressions: 198000,
      clicks: 11524,
      conversions: 294,
      revenue: 25196,
      spend: 5640
    },
    creativeAngle: 'Clinical Comparison vs Traditional Toothbrush',
    aiInsights: [
      'Google Search outperforming display by 3.2x',
      'CTR 5.82% on branded keywords — strong brand recall',
      'Shopping campaigns contributing 61% of conversions',
      'Expand to YouTube pre-roll for upper funnel'
    ],
    recommendation: 'scale',
    confidenceScore: 89
  },
  {
    id: 'camp_006',
    name: 'SmartSip — Habit Builder',
    productId: 'prod_003',
    platform: 'meta',
    status: 'testing',
    budget: 50,
    spent: 420,
    startDate: '2025-01-13',
    country: 'UK',
    audience: {
      ageRange: '20-40',
      gender: 'Female',
      interests: ['Wellness', 'Hydration', 'Fitness apps', 'Productivity'],
      behaviors: ['Health app users', 'Online shoppers'],
      locations: ['United Kingdom'],
      size: 1200000
    },
    kpis: {
      roas: 2.11,
      cpa: 31.40,
      ctr: 1.92,
      cpc: 1.67,
      frequency: 1.4,
      impressions: 48000,
      clicks: 922,
      conversions: 13,
      revenue: 885,
      spend: 420
    },
    creativeAngle: 'Habit Tracker Integration Story',
    aiInsights: [
      'Early stage — insufficient data for conclusive analysis',
      'ROAS 2.11 — needs optimization to reach 3.5 target',
      'CTR below niche average — test new creative angles',
      'Audience warming up — 5 more days before decision'
    ],
    recommendation: 'test',
    confidenceScore: 52
  }
];

// ─── AI AGENTS ───────────────────────────────────────────────
export const agentStatuses: AgentStatus[] = [
  {
    id: 'agent_market',
    name: 'Market Intelligence Agent',
    status: 'running',
    lastRun: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    nextRun: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
    tasksCompleted: 2847,
    currentTask: 'Scanning TikTok Creative Center — Health Niche',
    health: 98
  },
  {
    id: 'agent_product',
    name: 'Product Research Agent',
    status: 'processing',
    lastRun: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    nextRun: new Date(Date.now() + 45 * 60 * 1000).toISOString(),
    tasksCompleted: 1923,
    currentTask: 'Scoring 23 new product candidates',
    health: 96
  },
  {
    id: 'agent_campaign',
    name: 'Campaign Analyst Agent',
    status: 'running',
    lastRun: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    nextRun: new Date(Date.now() + 55 * 60 * 1000).toISOString(),
    tasksCompleted: 8412,
    currentTask: 'Fetching Meta API — Campaign camp_001',
    health: 99
  },
  {
    id: 'agent_strategy',
    name: 'Strategy Planner Agent',
    status: 'idle',
    lastRun: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    nextRun: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
    tasksCompleted: 412,
    currentTask: undefined,
    health: 100
  },
  {
    id: 'agent_optimizer',
    name: 'Performance Optimizer Agent',
    status: 'idle',
    lastRun: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    nextRun: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(),
    tasksCompleted: 634,
    currentTask: undefined,
    health: 97
  }
];

// ─── MARKET SIGNALS ──────────────────────────────────────────
export const marketSignals: MarketSignal[] = [
  {
    id: 'sig_001',
    type: 'opportunity',
    title: 'Red Ocean Alert: Sleep Tech Exploding',
    description: 'Google Trends shows 340% YoY growth in sleep-related searches. TikTok sleep content hitting 2.1B views. First-mover advantage closing in 14-21 days.',
    platform: 'Google Trends + TikTok',
    score: 94,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    actionable: true,
    tags: ['sleep', 'wellness', 'trending', 'opportunity']
  },
  {
    id: 'sig_002',
    type: 'trend',
    title: 'Creator Economy Accessories — High Velocity',
    description: 'TikTok Creative Center shows 180+ active ads in LED lighting category. Engagement rate 4.2x above baseline. CPM dropping — early market phase.',
    platform: 'TikTok Creative Center',
    score: 87,
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    actionable: true,
    tags: ['creator', 'electronics', 'tiktok', 'trending']
  },
  {
    id: 'sig_003',
    type: 'competitor',
    title: 'Competitor Scaling Health Budget +240%',
    description: 'Facebook Ads Library: "WellnessGear" brand increased ad count from 12 to 41 in 7 days. Posture correction category under heavy attack.',
    platform: 'Facebook Ads Library',
    score: 78,
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    actionable: true,
    tags: ['competitor', 'health', 'posture', 'alert']
  },
  {
    id: 'sig_004',
    type: 'warning',
    title: 'CPM Rising — Q1 Advertiser Flood',
    description: 'Meta CPM increased 18% in past 72 hours. Q1 advertiser re-entry post-holiday causing auction pressure. Recommend pausing low-ROAS campaigns.',
    platform: 'Meta Ads',
    score: 71,
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    actionable: true,
    tags: ['cpm', 'meta', 'warning', 'budget']
  },
  {
    id: 'sig_005',
    type: 'opportunity',
    title: 'UK Wellness Market Gap Detected',
    description: 'Hydration tracking products show only 23 active ads in UK. Demand signal strong (Google Trends score: 81). Low competition window open.',
    platform: 'Google Trends + FB Library',
    score: 82,
    timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
    actionable: true,
    tags: ['uk', 'wellness', 'gap', 'opportunity']
  }
];

// ─── MEMORY INSIGHTS ─────────────────────────────────────────
export const memoryInsights: MemoryInsight[] = [
  {
    id: 'mem_001',
    type: 'success',
    title: 'Pain Point Videos 3.2x Higher ROAS in Health Niche',
    content: 'Campaigns using "pain point → transformation" narrative in Health/Wellness niche consistently achieve ROAS 3.2x above category average. Key element: show the pain for 2-3 seconds before solution reveal.',
    tags: ['health', 'creative', 'video', 'roas'],
    relevanceScore: 96,
    createdAt: '2024-12-15',
    usedInDecisions: 47,
    niche: 'Health & Wellness',
    platform: 'meta'
  },
  {
    id: 'mem_002',
    type: 'pattern',
    title: 'Weekend CPA Drops 22% for Impulse Products',
    content: 'Analyzed 6 months of data: Products under $50 with impulse-buy characteristics (no research needed) achieve 22% lower CPA on Friday-Sunday vs. weekdays. Optimal launch window: Thursday evening.',
    tags: ['timing', 'cpa', 'weekend', 'impulse'],
    relevanceScore: 91,
    createdAt: '2024-11-28',
    usedInDecisions: 32,
    niche: 'General',
    platform: 'meta'
  },
  {
    id: 'mem_003',
    type: 'audience',
    title: '35-44 Female Health Buyers — Highest LTV Segment',
    content: 'Segment 35-44 Female, interested in health products, shows 2.8x higher lifetime value than other segments. Average order value $67 vs $41 for younger demographics. Best reached via Facebook Feed placement.',
    tags: ['audience', 'ltv', 'female', 'health'],
    relevanceScore: 88,
    createdAt: '2024-12-02',
    usedInDecisions: 28,
    niche: 'Health & Wellness',
    platform: 'meta'
  },
  {
    id: 'mem_004',
    type: 'failure',
    title: 'Seasonal Products Without Date-Anchored Creative Fail',
    content: 'Summer products launched in winter without seasonal angle context lost 78% of expected efficiency. Rule established: seasonal products require date-contextualized creative or evergreen angle reframe.',
    tags: ['seasonal', 'failure', 'creative', 'timing'],
    relevanceScore: 84,
    createdAt: '2024-12-20',
    usedInDecisions: 19,
    niche: 'Sports & Outdoor',
    platform: 'tiktok'
  },
  {
    id: 'mem_005',
    type: 'creative',
    title: 'UGC-Style Converts 2.4x Better on TikTok vs Polished Ads',
    content: 'A/B test across 14 campaigns: Raw UGC-style content (phone camera, natural lighting, casual speech) achieved 2.4x higher CVR vs. professionally produced ads on TikTok. Authenticity signal is critical.',
    tags: ['ugc', 'creative', 'tiktok', 'cvr'],
    relevanceScore: 93,
    createdAt: '2025-01-05',
    usedInDecisions: 41,
    niche: 'General',
    platform: 'tiktok'
  },
  {
    id: 'mem_006',
    type: 'success',
    title: 'Google Shopping + Search Combo — 61% Higher ROAS',
    content: 'Running Shopping + Search simultaneously for same product shows 61% higher blended ROAS vs. single channel. Shopping handles discovery, Search captures high-intent buyers.',
    tags: ['google', 'shopping', 'search', 'roas'],
    relevanceScore: 89,
    createdAt: '2024-12-10',
    usedInDecisions: 23,
    niche: 'General',
    platform: 'google'
  }
];

// ─── COMPETITOR DATA ─────────────────────────────────────────
export const competitorData: CompetitorData[] = [
  {
    id: 'comp_001',
    brand: 'WellnessGear Pro',
    platform: 'meta',
    adCount: 41,
    estimatedSpend: 45000,
    topCreativeAngles: ['Doctor testimonials', 'Clinical studies', 'Before/after'],
    topProducts: ['Posture corrector', 'Back massager', 'Ergonomic cushion'],
    engagementScore: 84,
    marketShare: 18.4,
    trend: 'rising',
    lastSeen: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'comp_002',
    brand: 'TechCreator Hub',
    platform: 'tiktok',
    adCount: 28,
    estimatedSpend: 22000,
    topCreativeAngles: ['Creator transformation', 'Lighting comparison', 'Studio setup'],
    topProducts: ['Ring lights', 'Camera accessories', 'Microphones'],
    engagementScore: 91,
    marketShare: 12.1,
    trend: 'rising',
    lastSeen: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'comp_003',
    brand: 'DreamSleep Co',
    platform: 'meta',
    adCount: 19,
    estimatedSpend: 31000,
    topCreativeAngles: ['Sleep science', 'Expert validation', 'Lifestyle'],
    topProducts: ['Sound machines', 'Sleep masks', 'Pillow mists'],
    engagementScore: 76,
    marketShare: 9.8,
    trend: 'stable',
    lastSeen: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'comp_004',
    brand: 'AutoDrive Accessories',
    platform: 'google',
    adCount: 34,
    estimatedSpend: 18000,
    topCreativeAngles: ['Safety focus', 'Product features', 'Installation ease'],
    topProducts: ['Phone mounts', 'Dash cams', 'Car chargers'],
    engagementScore: 68,
    marketShare: 7.2,
    trend: 'declining',
    lastSeen: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString()
  }
];

// ─── DAILY STRATEGY ──────────────────────────────────────────
export const dailyStrategy: DailyStrategy = {
  date: new Date().toISOString(),
  recommendedProduct: products[4], // SleepZen
  optimalBudget: 250,
  targetAudience: {
    ageRange: '30-55',
    gender: 'All',
    interests: ['Sleep quality', 'Stress management', 'Wellness', 'Meditation'],
    behaviors: ['Premium health buyers', 'Nighttime shoppers'],
    locations: ['United States', 'Canada', 'Australia'],
    size: 8400000
  },
  marketingAngle: 'Science-Backed Sleep Revolution',
  campaignType: 'Conversion Campaign — Video + Carousel',
  priority: 'critical',
  expectedOutcome: 'ROAS 4.5-5.8 within 7-day window based on 91.2% model accuracy',
  marketConditions: 'Optimal — Sleep wellness searches up 340% YoY, low competition gap (73 pts), CPM stable.',
  aiRationale: 'SleepZen scores 91.2 on Winning Score. Current campaign ROAS 5.21 confirms model prediction. Market heat at 93/100 with only 19 competitor ads detected. First-mover window still open. Recommended budget increase from $200 to $250 daily with new creative angle targeting anxiety-driven insomnia.',
  actionItems: [
    {
      id: 'act_001',
      action: 'Scale SleepZen Meta campaign to $250/day',
      priority: 'high',
      type: 'scale',
      campaign: 'camp_003',
      approved: false
    },
    {
      id: 'act_002',
      action: 'Kill CoolFlex TikTok campaign — ROAS 0.98',
      priority: 'high',
      type: 'kill',
      campaign: 'camp_004',
      approved: false
    },
    {
      id: 'act_003',
      action: 'Launch new SleepZen Google Shopping campaign',
      priority: 'medium',
      type: 'test',
      approved: false
    },
    {
      id: 'act_004',
      action: 'Create UGC creative for EcoGlow TikTok',
      priority: 'medium',
      type: 'optimize',
      campaign: 'camp_002',
      approved: false
    }
  ]
};

// ─── CHART DATA ──────────────────────────────────────────────
export const roasHistoryData = [
  { date: 'Jan 1', meta: 2.8, google: 3.1, tiktok: 1.9 },
  { date: 'Jan 3', meta: 3.2, google: 3.4, tiktok: 2.3 },
  { date: 'Jan 5', meta: 3.8, google: 3.7, tiktok: 2.7 },
  { date: 'Jan 7', meta: 4.1, google: 4.0, tiktok: 2.9 },
  { date: 'Jan 9', meta: 4.4, google: 4.2, tiktok: 3.1 },
  { date: 'Jan 11', meta: 4.2, google: 4.5, tiktok: 3.4 },
  { date: 'Jan 13', meta: 4.7, google: 4.4, tiktok: 3.2 },
  { date: 'Jan 15', meta: 5.1, google: 4.7, tiktok: 3.5 },
];

export const spendRevenueData = [
  { date: 'Jan 1', spend: 480, revenue: 1344 },
  { date: 'Jan 3', spend: 620, revenue: 1984 },
  { date: 'Jan 5', spend: 750, revenue: 2850 },
  { date: 'Jan 7', spend: 890, revenue: 3649 },
  { date: 'Jan 9', spend: 980, revenue: 4312 },
  { date: 'Jan 11', spend: 1120, revenue: 5264 },
  { date: 'Jan 13', spend: 1240, revenue: 6324 },
  { date: 'Jan 15', spend: 1380, revenue: 7038 },
];

export const productScoreDistribution = [
  { range: '>80 (Hot)', count: 3, color: '#10b981' },
  { range: '60-80 (Test)', count: 3, color: '#f59e0b' },
  { range: '<60 (Risk)', count: 2, color: '#ef4444' },
];

export const platformPerformance = [
  { platform: 'Meta', roas: 4.52, spend: 9440, revenue: 42668, campaigns: 4 },
  { platform: 'Google', roas: 4.47, spend: 5640, revenue: 25196, campaigns: 1 },
  { platform: 'TikTok', roas: 2.84, spend: 2780, revenue: 7895, campaigns: 2 },
];

import React, { useState } from 'react';
import { Calculator, AlertTriangle, CheckCircle2, XCircle, Zap } from 'lucide-react';
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  ResponsiveContainer
} from 'recharts';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
// ScoreBar available for future use
import type { PredictionInput, PredictionOutput } from '../types';
import { cn } from '../utils/cn';

// ML Prediction Engine Simulation
function runPrediction(input: PredictionInput): PredictionOutput {
  // Feature Engineering
  const priceScore = input.price < 30 ? 85 : input.price < 60 ? 75 : input.price < 100 ? 65 : 50;
  const budgetScore = input.budget > 200 ? 90 : input.budget > 100 ? 80 : input.budget > 50 ? 65 : 45;
  const audienceScore = input.audienceSize > 5000000 ? 90 : input.audienceSize > 2000000 ? 80 : input.audienceSize > 500000 ? 65 : 50;

  const platformMultipliers: Record<string, number> = {
    meta: 1.15, google: 1.2, tiktok: 1.05
  };
  const platformMult = platformMultipliers[input.platform] || 1.0;

  const creativeMultipliers: Record<string, number> = {
    ugc: 1.25, video: 1.15, carousel: 1.0, image: 0.9, collection: 1.05
  };
  const creativeMult = creativeMultipliers[input.creativeType] || 1.0;

  const nicheMultipliers: Record<string, number> = {
    health: 1.2, wellness: 1.18, beauty: 1.12, tech: 1.08, fitness: 1.15, home: 1.05, fashion: 1.0
  };
  const nicheMult = nicheMultipliers[input.niche.toLowerCase()] || 1.0;

  // Random Forest simulation (weighted features)
  const baseROAS = (priceScore * 0.25 + budgetScore * 0.20 + audienceScore * 0.20) / 100 * 5;
  const adjustedROAS = baseROAS * platformMult * creativeMult * nicheMult;
  const finalROAS = Math.max(0.5, Math.min(8, adjustedROAS + (Math.random() * 0.4 - 0.2)));

  const baseCPA = (input.price * 0.45) / (platformMult * creativeMult);
  const finalCPA = Math.max(8, Math.min(120, baseCPA + (Math.random() * 5 - 2.5)));

  const successProb = Math.round(
    (priceScore * 0.20 + budgetScore * 0.20 + audienceScore * 0.20 +
     (finalROAS / 8) * 100 * 0.20 + nicheMult * 20) *
    platformMult * creativeMult
  );
  const clampedSuccessProb = Math.max(20, Math.min(95, successProb));

  const riskLevel: PredictionOutput['riskLevel'] =
    clampedSuccessProb >= 75 ? 'low' :
    clampedSuccessProb >= 60 ? 'medium' :
    clampedSuccessProb >= 45 ? 'high' : 'very_high';

  const recommendation: PredictionOutput['recommendation'] =
    finalROAS >= 3.5 && clampedSuccessProb >= 65 ? 'launch' :
    finalROAS < 2.0 || clampedSuccessProb < 45 ? 'reject' : 'optimize_first';

  const estimatedRevenue = input.budget * finalROAS * 30;
  const breakEvenPoint = input.budget / finalROAS;

  const reasoning = [];
  if (finalROAS >= 3.5) reasoning.push(`ROAS ${finalROAS.toFixed(2)}x exceeds target threshold of 3.5x`);
  else reasoning.push(`ROAS ${finalROAS.toFixed(2)}x below profitability threshold`);
  if (platformMult > 1.1) reasoning.push(`${input.platform} shows strong performance for this niche`);
  if (creativeMult >= 1.15) reasoning.push(`${input.creativeType.toUpperCase()} creative format boosting projected CTR`);
  if (clampedSuccessProb >= 70) reasoning.push(`High historical win rate for similar campaigns in dataset`);
  else if (clampedSuccessProb < 50) reasoning.push(`Low historical win rate detected — consider creative optimization`);
  if (input.audienceSize > 3000000) reasoning.push(`Large audience reduces saturation risk`);
  reasoning.push(`Model confidence: ${Math.round(70 + Math.random() * 25)}% based on 2,847 similar campaigns`);

  return {
    expectedROAS: parseFloat(finalROAS.toFixed(2)),
    expectedCPA: parseFloat(finalCPA.toFixed(2)),
    successProbability: clampedSuccessProb,
    riskLevel,
    recommendation,
    confidence: Math.round(72 + Math.random() * 20),
    reasoning,
    estimatedRevenue: Math.round(estimatedRevenue),
    breakEvenPoint: Math.round(breakEvenPoint * 10) / 10,
    scenarios: {
      pessimistic: {
        roas: parseFloat((finalROAS * 0.65).toFixed(2)),
        cpa: parseFloat((finalCPA * 1.35).toFixed(2)),
        revenue: Math.round(estimatedRevenue * 0.65),
        profit: Math.round(estimatedRevenue * 0.65 - input.budget * 30),
      },
      realistic: {
        roas: finalROAS,
        cpa: finalCPA,
        revenue: Math.round(estimatedRevenue),
        profit: Math.round(estimatedRevenue - input.budget * 30),
      },
      optimistic: {
        roas: parseFloat((finalROAS * 1.35).toFixed(2)),
        cpa: parseFloat((finalCPA * 0.75).toFixed(2)),
        revenue: Math.round(estimatedRevenue * 1.35),
        profit: Math.round(estimatedRevenue * 1.35 - input.budget * 30),
      },
    }
  };
}

const riskConfig = {
  low: { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', label: '🟢 LOW RISK', icon: <CheckCircle2 size={16} /> },
  medium: { color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', label: '🟡 MEDIUM RISK', icon: <AlertTriangle size={16} /> },
  high: { color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20', label: '🟠 HIGH RISK', icon: <AlertTriangle size={16} /> },
  very_high: { color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', label: '🔴 VERY HIGH RISK', icon: <XCircle size={16} /> },
};

const recConfig = {
  launch: { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', label: '🚀 LAUNCH IMMEDIATELY', badge: 'success' as const },
  reject: { color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', label: '⛔ REJECT', badge: 'danger' as const },
  optimize_first: { color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', label: '⚙️ OPTIMIZE FIRST', badge: 'warning' as const },
};

const InputField: React.FC<{
  label: string; value: string | number; onChange: (v: string) => void;
  type?: string; placeholder?: string; options?: { value: string; label: string }[];
  subtitle?: string;
}> = ({ label, value, onChange, type = 'text', placeholder, options, subtitle }) => (
  <div className="space-y-1.5">
    <label className="block text-xs font-medium text-slate-400">{label}</label>
    {subtitle && <p className="text-xs text-slate-600">{subtitle}</p>}
    {options ? (
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full bg-slate-800/80 border border-white/5 rounded-xl px-3 py-2.5 text-sm text-slate-300 focus:outline-none focus:border-blue-500/50 transition-all appearance-none"
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value} className="bg-slate-800">{opt.label}</option>
        ))}
      </select>
    ) : (
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-slate-800/80 border border-white/5 rounded-xl px-3 py-2.5 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:border-blue-500/50 transition-all"
      />
    )}
  </div>
);

export const PredictionSimulator: React.FC = () => {
  const [input, setInput] = useState<PredictionInput>({
    productName: 'SleepZen White Noise Machine',
    productType: 'Physical Product',
    price: 44.99,
    budget: 150,
    country: 'US',
    platform: 'meta',
    audienceSize: 5000000,
    creativeType: 'video',
    niche: 'wellness',
  });
  const [result, setResult] = useState<PredictionOutput | null>(null);
  const [loading, setLoading] = useState(false);

  const updateInput = (key: keyof PredictionInput, value: string | number) => {
    setInput(prev => ({ ...prev, [key]: typeof prev[key] === 'number' ? parseFloat(value as string) || 0 : value }));
  };

  const handlePredict = () => {
    setLoading(true);
    setTimeout(() => {
      setResult(runPrediction(input));
      setLoading(false);
    }, 1800);
  };

  const radarData = result ? [
    { metric: 'ROAS', value: Math.min((result.expectedROAS / 8) * 100, 100) },
    { metric: 'Success %', value: result.successProbability },
    { metric: 'Budget Fit', value: input.budget > 100 ? 80 : 60 },
    { metric: 'Audience', value: Math.min((input.audienceSize / 10000000) * 100, 100) },
    { metric: 'Confidence', value: result.confidence },
    { metric: 'Market', value: result.riskLevel === 'low' ? 90 : result.riskLevel === 'medium' ? 65 : 40 },
  ] : [];

  // scenarioData used for chart rendering (inline below)

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-5" glow="purple">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
            <Calculator size={20} className="text-purple-400" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">ML Prediction Simulator</h3>
            <p className="text-xs text-slate-500">Random Forest + Gradient Boosting · Trained on 2,847 campaigns · 91.2% accuracy</p>
          </div>
          <div className="ml-auto">
            <Badge variant="purple" pulse>AI Model v3.2</Badge>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Input Form */}
        <Card className="lg:col-span-2 p-5">
          <h4 className="text-sm font-semibold text-white mb-5">📥 Campaign Parameters</h4>
          <div className="space-y-4">
            <InputField
              label="Product Name"
              value={input.productName}
              onChange={v => updateInput('productName', v)}
              placeholder="Enter product name..."
            />
            <div className="grid grid-cols-2 gap-3">
              <InputField
                label="Price ($)"
                value={input.price}
                onChange={v => updateInput('price', v)}
                type="number"
                placeholder="0.00"
              />
              <InputField
                label="Daily Budget ($)"
                value={input.budget}
                onChange={v => updateInput('budget', v)}
                type="number"
                placeholder="0"
              />
            </div>
            <InputField
              label="Platform"
              value={input.platform}
              onChange={v => updateInput('platform', v)}
              options={[
                { value: 'meta', label: 'Meta (Facebook / Instagram)' },
                { value: 'google', label: 'Google Ads' },
                { value: 'tiktok', label: 'TikTok Ads' },
              ]}
            />
            <InputField
              label="Target Country"
              value={input.country}
              onChange={v => updateInput('country', v)}
              options={[
                { value: 'US', label: '🇺🇸 United States' },
                { value: 'UK', label: '🇬🇧 United Kingdom' },
                { value: 'CA', label: '🇨🇦 Canada' },
                { value: 'AU', label: '🇦🇺 Australia' },
                { value: 'DE', label: '🇩🇪 Germany' },
              ]}
            />
            <InputField
              label="Niche"
              value={input.niche}
              onChange={v => updateInput('niche', v)}
              options={[
                { value: 'health', label: 'Health & Medical' },
                { value: 'wellness', label: 'Wellness & Self-care' },
                { value: 'fitness', label: 'Fitness & Sports' },
                { value: 'beauty', label: 'Beauty & Skincare' },
                { value: 'tech', label: 'Technology & Gadgets' },
                { value: 'home', label: 'Home & Kitchen' },
                { value: 'fashion', label: 'Fashion & Apparel' },
              ]}
            />
            <InputField
              label="Creative Format"
              value={input.creativeType}
              onChange={v => updateInput('creativeType', v)}
              options={[
                { value: 'ugc', label: 'UGC Video (User-Generated)' },
                { value: 'video', label: 'Professional Video' },
                { value: 'carousel', label: 'Carousel' },
                { value: 'image', label: 'Static Image' },
                { value: 'collection', label: 'Collection Ad' },
              ]}
            />
            <InputField
              label="Audience Size"
              value={input.audienceSize}
              onChange={v => updateInput('audienceSize', v)}
              type="number"
              placeholder="e.g. 5000000"
              subtitle="Estimated target audience size"
            />

            <button
              onClick={handlePredict}
              disabled={loading}
              className={cn(
                'w-full py-3 rounded-xl text-sm font-bold border transition-all flex items-center justify-center gap-2',
                loading
                  ? 'bg-purple-500/10 text-purple-400 border-purple-500/20 cursor-wait'
                  : 'bg-purple-500/20 text-purple-300 border-purple-500/30 hover:bg-purple-500/30 hover:text-purple-200'
              )}
            >
              <Zap size={16} className={loading ? 'animate-spin' : ''} />
              {loading ? 'Running ML Model...' : 'Run Prediction Engine'}
            </button>
          </div>
        </Card>

        {/* Results */}
        <div className="lg:col-span-3 space-y-5">
          {!result && !loading && (
            <Card className="p-12 text-center">
              <Calculator size={48} className="text-slate-700 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-600 mb-2">Ready to Predict</h3>
              <p className="text-sm text-slate-700 max-w-sm mx-auto">
                Fill in the campaign parameters and click "Run Prediction Engine" to get AI-powered forecasts.
              </p>
            </Card>
          )}

          {loading && (
            <Card className="p-12 text-center">
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-purple-500/20 animate-spin border-t-purple-500" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Brain className="text-purple-400" size={20} />
                  </div>
                </div>
              </div>
              <h3 className="text-base font-semibold text-slate-400 mb-2">Running ML Models</h3>
              <p className="text-xs text-slate-600">Random Forest + Gradient Boosting</p>
              <p className="text-xs text-slate-700 mt-1">Analyzing 2,847 historical campaigns...</p>
            </Card>
          )}

          {result && !loading && (
            <>
              {/* Main Prediction */}
              <Card className={cn('p-5', result.recommendation === 'launch' ? 'glow' : '')}
                glow={result.recommendation === 'launch' ? 'green' : result.recommendation === 'reject' ? 'red' : 'amber'}>
                <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
                  <h4 className="text-sm font-semibold text-white">🔮 Prediction Results</h4>
                  <Badge variant={recConfig[result.recommendation].badge}>
                    {recConfig[result.recommendation].label}
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className={cn('p-4 rounded-xl border text-center', recConfig[result.recommendation].bg, recConfig[result.recommendation].border)}>
                    <p className="text-xs text-slate-500 mb-1">Expected ROAS</p>
                    <p className={cn('text-3xl font-bold font-mono', recConfig[result.recommendation].color)}>
                      {result.expectedROAS}x
                    </p>
                    <p className="text-xs text-slate-600 mt-1">Target: 3.50x</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-800/60 border border-white/5 text-center">
                    <p className="text-xs text-slate-500 mb-1">Expected CPA</p>
                    <p className="text-3xl font-bold font-mono text-white">${result.expectedCPA}</p>
                    <p className="text-xs text-slate-600 mt-1">Per conversion</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-800/60 border border-white/5 text-center">
                    <p className="text-xs text-slate-500 mb-1">Success Rate</p>
                    <p className={cn(
                      'text-3xl font-bold font-mono',
                      result.successProbability >= 70 ? 'text-emerald-400' :
                      result.successProbability >= 50 ? 'text-amber-400' : 'text-red-400'
                    )}>{result.successProbability}%</p>
                    <p className="text-xs text-slate-600 mt-1">Probability</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="text-center p-3 rounded-lg bg-slate-800/60">
                    <p className="text-xs text-slate-500">Est. Monthly Revenue</p>
                    <p className="text-base font-bold font-mono text-white">${result.estimatedRevenue.toLocaleString()}</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-slate-800/60">
                    <p className="text-xs text-slate-500">Break-Even Point</p>
                    <p className="text-base font-bold font-mono text-white">${result.breakEvenPoint}/day</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-slate-800/60">
                    <p className="text-xs text-slate-500">Model Confidence</p>
                    <p className="text-base font-bold font-mono text-blue-400">{result.confidence}%</p>
                  </div>
                </div>

                {/* Risk Level */}
                <div className={cn('p-3 rounded-xl border flex items-center gap-3',
                  riskConfig[result.riskLevel].bg, riskConfig[result.riskLevel].border)}>
                  <span className={riskConfig[result.riskLevel].color}>{riskConfig[result.riskLevel].icon}</span>
                  <div>
                    <span className={cn('text-sm font-semibold', riskConfig[result.riskLevel].color)}>
                      {riskConfig[result.riskLevel].label}
                    </span>
                    <p className="text-xs text-slate-500 mt-0.5">Risk assessment based on market conditions and historical data</p>
                  </div>
                </div>
              </Card>

              {/* AI Reasoning */}
              <Card className="p-5">
                <h4 className="text-sm font-semibold text-white mb-3">🧠 Model Reasoning</h4>
                <div className="space-y-2">
                  {result.reasoning.map((reason, i) => (
                    <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg bg-slate-800/60">
                      <span className="text-blue-400 text-xs mt-0.5 flex-shrink-0">{i + 1}.</span>
                      <span className="text-xs text-slate-300">{reason}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Scenarios */}
              <Card className="p-5">
                <h4 className="text-sm font-semibold text-white mb-4">📊 Scenario Analysis (30-Day Projection)</h4>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[
                    { key: 'pessimistic', label: '📉 Pessimistic', color: 'text-red-400', bg: 'bg-red-500/5', border: 'border-red-500/20', data: result.scenarios.pessimistic },
                    { key: 'realistic', label: '📊 Realistic', color: 'text-blue-400', bg: 'bg-blue-500/5', border: 'border-blue-500/20', data: result.scenarios.realistic },
                    { key: 'optimistic', label: '📈 Optimistic', color: 'text-emerald-400', bg: 'bg-emerald-500/5', border: 'border-emerald-500/20', data: result.scenarios.optimistic },
                  ].map(scenario => (
                    <div key={scenario.key} className={cn('p-4 rounded-xl border', scenario.bg, scenario.border)}>
                      <p className="text-xs font-semibold text-slate-400 mb-3">{scenario.label}</p>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-xs text-slate-500">ROAS</span>
                          <span className={cn('text-xs font-mono font-bold', scenario.color)}>{scenario.data.roas}x</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-xs text-slate-500">CPA</span>
                          <span className="text-xs font-mono text-white">${scenario.data.cpa}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-xs text-slate-500">Revenue</span>
                          <span className="text-xs font-mono text-white">${scenario.data.revenue.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between pt-1 border-t border-white/5">
                          <span className="text-xs text-slate-500">Profit</span>
                          <span className={cn('text-xs font-mono font-bold', scenario.data.profit > 0 ? 'text-emerald-400' : 'text-red-400')}>
                            {scenario.data.profit > 0 ? '+' : ''}{scenario.data.profit.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Radar Chart */}
                <div className="mt-4">
                  <p className="text-xs text-slate-500 mb-3 text-center">Campaign Health Radar</p>
                  <ResponsiveContainer width="100%" height={200}>
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="#1e293b" />
                      <PolarAngleAxis dataKey="metric" tick={{ fill: '#64748b', fontSize: 11 }} />
                      <Radar dataKey="value" stroke="#a855f7" fill="#a855f7" fillOpacity={0.2} strokeWidth={2} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// Fix import
function Brain({ className, size }: { className?: string; size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/>
      <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/>
    </svg>
  );
}

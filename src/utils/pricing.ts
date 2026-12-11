export type CommercialPlanId = 'developer' | 'startup' | 'growth' | 'scale';

export interface CommercialPlan {
  id: CommercialPlanId;
  kicker: string;
  name: string;
  monthlyPrice: number;
  summary: string;
  includedCredits: number;
  overageRatePer1k: number | null;
  recommended?: boolean;
  footnote?: string;
  features: string[];
  ctaLabel: string;
  ctaTarget: 'developers' | 'contact' | 'enterprise';
}

export interface MauTier {
  id: string;
  label: string;
  monthlyPrice: number | null;
  priceDisplay: string;
}

export interface TokenBenchmark {
  providerModel: string;
  inputPer1M: string;
  outputPer1M: string;
  note?: string;
}

export const COMMERCIAL_PLANS: CommercialPlan[] = [
  {
    id: 'developer',
    kicker: 'Free developer access',
    name: 'Developer',
    monthlyPrice: 0,
    summary: 'For developers evaluating PAMHA.',
    includedCredits: 2000,
    overageRatePer1k: null,
    features: [
      '2,000 intelligence credits monthly',
      'API documentation and developer console',
      'Test environment',
      'Basic usage analytics',
      'Community support'
    ],
    footnote: 'Testing only, using synthetic or appropriately de-identified data.',
    ctaLabel: 'Explore Developer Console',
    ctaTarget: 'developers'
  },
  {
    id: 'startup',
    kicker: 'Small integrations',
    name: 'Startup',
    monthlyPrice: 99,
    summary: '10,000 intelligence credits included.',
    includedCredits: 10000,
    overageRatePer1k: 12,
    features: [
      'Entitlement-based API access when a published plan and deployment are configured',
      'Standard intelligence endpoints',
      'API key management',
      'Usage dashboard',
      'Standard technical support',
      'Additional credits: $12 per 1,000'
    ],
    ctaLabel: 'Request Startup Access',
    ctaTarget: 'contact'
  },
  {
    id: 'growth',
    kicker: 'Recommended growth plan',
    name: 'Growth',
    monthlyPrice: 499,
    summary: '75,000 intelligence credits included.',
    includedCredits: 75000,
    overageRatePer1k: 8,
    recommended: true,
    features: [
      'All standard intelligence endpoints',
      'Longitudinal intelligence',
      'Assessment and recommendation APIs',
      'Higher rate limits',
      'Advanced analytics',
      'Priority support',
      'Additional credits: $8 per 1,000'
    ],
    ctaLabel: 'Enquire About Growth',
    ctaTarget: 'contact'
  },
  {
    id: 'scale',
    kicker: 'Large-scale deployments',
    name: 'Scale',
    monthlyPrice: 1499,
    summary: '300,000 intelligence credits included.',
    includedCredits: 300000,
    overageRatePer1k: 6,
    features: [
      'Full standard API portfolio',
      'Higher throughput',
      'Advanced usage and performance analytics',
      'Dedicated integration assistance',
      'Enhanced security options',
      'Additional credits: $6 per 1,000'
    ],
    ctaLabel: 'Discuss Scale Deployment',
    ctaTarget: 'enterprise'
  }
];

export const ENTERPRISE_COMMERCIAL_PLAN = {
  kicker: 'Dedicated & custom infrastructure',
  name: 'Enterprise',
  priceLabel: 'Custom pricing',
  anchorStatement:
    'Commercial terms are set per deployment and are not presented as a standard public list price.',
  features: [
    'Custom API limits',
    'Dedicated infrastructure options',
    'Enterprise security and governance',
    'Service-level agreements',
    'Data residency options where supported',
    'Dedicated technical support',
    'Volume-based pricing',
    'Custom integrations'
  ]
};

export const MAU_TIERS: MauTier[] = [
  { id: 'none', label: 'No longitudinal MAU tier', monthlyPrice: 0, priceDisplay: '$0' },
  { id: 'up_to_1k', label: 'Up to 1,000 MAU', monthlyPrice: 49, priceDisplay: '$49' },
  { id: '1k_to_5k', label: '1,001–5,000 MAU', monthlyPrice: 149, priceDisplay: '$149' },
  { id: '5k_to_10k', label: '5,001–10,000 MAU', monthlyPrice: 299, priceDisplay: '$299' },
  { id: '10k_to_25k', label: '10,001–25,000 MAU', monthlyPrice: 599, priceDisplay: '$599' },
  { id: '25k_to_50k', label: '25,001–50,000 MAU', monthlyPrice: 999, priceDisplay: '$999' },
  { id: 'above_50k', label: 'Above 50,000 MAU', monthlyPrice: null, priceDisplay: 'Custom' }
];

export const MODEL_TOKEN_BENCHMARKS: TokenBenchmark[] = [
  {
    providerModel: 'Google Gemini 3.8 Flash',
    inputPer1M: '$0.75',
    outputPer1M: '$3.75',
    note: 'Scheduled rate increase Jan 1, 2027'
  },
  {
    providerModel: 'Anthropic Claude Sonnet 5.5',
    inputPer1M: '$2.00',
    outputPer1M: '$10.00'
  },
  {
    providerModel: 'OpenAI GPT-6.2 Sol',
    inputPer1M: '$2.00',
    outputPer1M: '$10.00'
  }
];

export interface CostEstimateResult {
  plan: CommercialPlan;
  mauTier: MauTier;
  basePrice: number;
  includedCredits: number;
  extraCredits: number;
  overageBlocks: number;
  overageCost: number;
  exceedsFreeAllowance: boolean;
  mauCost: number;
  mauCustom: boolean;
  totalEstimatedMonthly: number;
}

export function estimateMonthlyCost(params: {
  planId: CommercialPlanId;
  monthlyCredits: number;
  mauTierId: string;
}): CostEstimateResult {
  const plan = COMMERCIAL_PLANS.find((p) => p.id === params.planId) || COMMERCIAL_PLANS[1];
  const mauTier = MAU_TIERS.find((m) => m.id === params.mauTierId) || MAU_TIERS[0];
  const safeCredits = Number.isFinite(params.monthlyCredits)
    ? Math.max(0, Math.round(params.monthlyCredits))
    : plan.includedCredits;

  const extraCredits = Math.max(0, safeCredits - plan.includedCredits);
  const exceedsFreeAllowance = plan.overageRatePer1k === null && extraCredits > 0;
  const overageBlocks =
    plan.overageRatePer1k !== null && extraCredits > 0 ? Math.ceil(extraCredits / 1000) : 0;
  const overageCost =
    plan.overageRatePer1k !== null ? overageBlocks * plan.overageRatePer1k : 0;

  const mauCustom = mauTier.monthlyPrice === null;
  const mauCost = mauTier.monthlyPrice ?? 0;
  const totalEstimatedMonthly = plan.monthlyPrice + overageCost + mauCost;

  return {
    plan,
    mauTier,
    basePrice: plan.monthlyPrice,
    includedCredits: plan.includedCredits,
    extraCredits,
    overageBlocks,
    overageCost,
    exceedsFreeAllowance,
    mauCost,
    mauCustom,
    totalEstimatedMonthly
  };
}

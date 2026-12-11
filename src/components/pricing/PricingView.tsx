import React, { useState } from 'react';
import { PageId } from '../../types/pamha';
import {
  COMMERCIAL_PLANS,
  ENTERPRISE_COMMERCIAL_PLAN,
  MAU_TIERS,
  MODEL_TOKEN_BENCHMARKS,
  CommercialPlanId,
  estimateMonthlyCost
} from '../../utils/pricing';
import {
  Check,
  ArrowRight,
  Calculator,
  ShieldCheck,
  Server,
  Building2,
  Cpu
} from 'lucide-react';

interface PricingViewProps {
  onNavigate: (page: PageId) => void;
}

export const PricingView: React.FC<PricingViewProps> = ({ onNavigate }) => {
  const [selectedPlanId, setSelectedPlanId] = useState<CommercialPlanId>('growth');
  const [monthlyCredits, setMonthlyCredits] = useState<number>(75000);
  const [selectedMauTierId, setSelectedMauTierId] = useState<string>('10k_to_25k');

  const estimate = estimateMonthlyCost({
    planId: selectedPlanId,
    monthlyCredits,
    mauTierId: selectedMauTierId
  });

  const handlePlanPreset = (planId: CommercialPlanId) => {
    setSelectedPlanId(planId);
    const matchingPlan = COMMERCIAL_PLANS.find((p) => p.id === planId);
    if (matchingPlan) {
      setMonthlyCredits(matchingPlan.includedCredits);
    }
  };

  return (
    <div className="py-12 bg-[#070B14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Header */}
        <section className="max-w-3xl mb-14 space-y-4">
          <div className="inline-flex items-center flex-wrap gap-2 text-xs font-mono font-medium text-indigo-400">
            <span>Commercial Architecture</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>Proposed Commercial Model</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight text-balance">
            An indicative commercial model for an infrastructure platform in development.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed text-balance">
            These proposed tiers illustrate how PAMHA may be priced after launch. The API, hosted sandbox, subscriptions, and billing are not generally available for purchase.
          </p>
          <div className="p-4 rounded-lg bg-amber-950/30 border border-amber-700/40 text-sm text-amber-200 leading-relaxed">
            Prices below are indicative planning figures only, subject to confirmation before launch. They are not an offer to purchase or a subscription to an operational API.
          </div>
        </section>

        {/* Indicative Proposed Commercial Plans */}
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {COMMERCIAL_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`p-6 rounded-2xl bg-[#0B1120] border flex flex-col justify-between transition-colors ${
                  plan.recommended
                    ? 'border-indigo-500/70'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="space-y-5">
                  <div className="space-y-2">
                    <div className="text-xs font-mono text-indigo-400">
                      {plan.kicker}
                    </div>
                    <h2 className="text-2xl font-display font-bold text-white">
                      {plan.name}
                    </h2>
                    <div className="flex items-baseline gap-1.5 pt-1">
                      <span className="text-3xl sm:text-4xl font-display font-extrabold text-white tabular-nums">
                        ${plan.monthlyPrice.toLocaleString()}
                      </span>
                      <span className="text-xs font-mono text-slate-400">/ month</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {plan.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80">
                    <ul className="space-y-2.5 text-xs text-slate-300">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                    {plan.footnote && (
                      <p className="mt-4 pt-3 border-t border-slate-800/60 text-[11px] text-slate-400 leading-relaxed">
                        {plan.footnote}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800/80">
                  <button
                    onClick={() => onNavigate(plan.ctaTarget)}
                    className={`w-full px-4 py-2.5 text-xs font-semibold rounded-md transition-colors cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap ${
                      plan.recommended
                        ? 'text-white bg-indigo-600 hover:bg-indigo-500 shadow-sm shadow-indigo-600/20'
                        : 'text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700'
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Enterprise Custom Tier */}
        <section className="mb-10 p-6 sm:p-8 rounded-2xl bg-[#0B1120] border border-slate-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-3">
              <div className="text-xs font-mono text-indigo-400">
                {ENTERPRISE_COMMERCIAL_PLAN.kicker}
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                {ENTERPRISE_COMMERCIAL_PLAN.name}
              </h2>
              <div className="text-xl font-display font-bold text-indigo-300">
                {ENTERPRISE_COMMERCIAL_PLAN.priceLabel}
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {ENTERPRISE_COMMERCIAL_PLAN.anchorStatement}
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('enterprise')}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span>Discuss Enterprise Licensing</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 pt-6 lg:pt-0 lg:pl-8 border-t lg:border-t-0 lg:border-l border-slate-800">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs sm:text-sm text-slate-300">
                {ENTERPRISE_COMMERCIAL_PLAN.features.map((feat) => (
                  <div key={feat} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Introductory Pricing & Staged Model Rollout Qualification */}
        <section className="mb-20 p-5 sm:p-6 rounded-xl bg-slate-900/50 border border-slate-800/90 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1 max-w-4xl">
            <div className="text-xs font-mono text-indigo-400 font-semibold">
              Introductory Pricing &amp; Staged Service Rollout
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              These figures are proposed commercial values, not published or purchase-ready plans. The core commercial API keeps draft, approval, publication, subscriptions, credits, MAU, and payment events separate. A deployment must configure payment, tenant, key, invoice, and tax infrastructure before billing is live.
            </p>
          </div>
          <button
            onClick={() => onNavigate('contact')}
            className="px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start md:self-center"
          >
            Request Commercial Brief
          </button>
        </section>

        {/* Longitudinal Intelligence MAU Pricing + Interactive Cost Estimator */}
        <section className="mb-20">
          <div className="max-w-3xl mb-10 space-y-2">
            <div className="text-xs font-mono font-medium text-indigo-400">
              Longitudinal Intelligence · Active-User Metering
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight text-balance">
              Monthly active-user pricing for ongoing user histories
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Applications tracking wellbeing changes across 20,000+ users require continuous longitudinal state and memory infrastructure beyond stateless API requests. A dedicated MAU tier covers agreed longitudinal processing and storage without double-charging against standard credits.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* MAU Pricing Table */}
            <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#0B1120] border border-slate-800 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-display font-bold text-white">
                    Longitudinal MAU Schedule
                  </h3>
                  <span className="text-xs font-mono text-slate-400">
                    Initial Hypothesis
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-800 text-xs font-mono text-slate-400">
                        <th className="py-2.5 pr-4 font-medium">Monthly Active Users</th>
                        <th className="py-2.5 text-right font-medium">Monthly Price</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {MAU_TIERS.filter((t) => t.id !== 'none').map((tier) => (
                        <tr key={tier.id} className="hover:bg-slate-900/40 transition-colors">
                          <td className="py-3 pr-4 text-slate-200">{tier.label.replace(' MAU', '')}</td>
                          <td className="py-3 text-right font-mono tabular-nums font-semibold text-white">
                            {tier.priceDisplay}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 text-xs text-slate-400 leading-relaxed">
                Covers an agreed allowance of longitudinal processing and episodic history storage. Intensive cross-cohort or ad-hoc deep analyses consume additional intelligence credits—with clear boundaries in commercial documentation so customers are never charged twice for the same capability.
              </div>
            </div>

            {/* Interactive Pricing & MAU Estimator */}
            <div id="spend-estimator" className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#0B1120] border border-indigo-500/30 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono font-semibold">
                    <Calculator className="w-4 h-4" />
                    <span>Monthly Spend Estimator</span>
                  </div>
                  <span className="text-xs font-mono text-slate-400">
                    USD · Introductory
                  </span>
                </div>

                {/* Plan Segmented Selector */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-slate-300">
                    01. Base Commercial Tier
                  </label>
                  <div className="grid grid-cols-4 gap-1.5 p-1 bg-slate-900 rounded-lg border border-slate-800">
                    {COMMERCIAL_PLANS.map((plan) => (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => handlePlanPreset(plan.id)}
                        className={`px-2 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          selectedPlanId === plan.id
                            ? 'bg-indigo-600 text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {plan.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Credits Slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <label htmlFor="credits-range" className="text-slate-300">
                      02. Monthly Intelligence Credits
                    </label>
                    <span className="text-white font-semibold tabular-nums">
                      {monthlyCredits.toLocaleString()} credits
                    </span>
                  </div>
                  <input
                    id="credits-range"
                    type="range"
                    min={1000}
                    max={450000}
                    step={1000}
                    value={monthlyCredits}
                    onChange={(e) => setMonthlyCredits(Number(e.target.value))}
                    className="w-full accent-indigo-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-slate-500 tabular-nums">
                    <span>1,000</span>
                    <span>75,000</span>
                    <span>300,000</span>
                    <span>450,000</span>
                  </div>
                </div>

                {/* MAU Selector */}
                <div className="space-y-2">
                  <label htmlFor="mau-tier-select" className="block text-xs font-mono text-slate-300">
                    03. Longitudinal Active Users (MAU)
                  </label>
                  <select
                    id="mau-tier-select"
                    value={selectedMauTierId}
                    onChange={(e) => setSelectedMauTierId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-800 text-sm text-white focus:border-indigo-500 focus:outline-none"
                  >
                    {MAU_TIERS.map((tier) => (
                      <option key={tier.id} value={tier.id}>
                        {tier.label} ({tier.priceDisplay})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Calculation Summary */}
              <div className="pt-5 border-t border-slate-800 space-y-3">
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-slate-300">
                    <span>{estimate.plan.name} plan ({estimate.includedCredits.toLocaleString()} credits included)</span>
                    <span className="font-mono tabular-nums text-white">${estimate.basePrice.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span>
                      Additional credits ({estimate.extraCredits.toLocaleString()} extra
                      {estimate.plan.overageRatePer1k !== null
                        ? ` · $${estimate.plan.overageRatePer1k}/1k`
                        : ''}
                      )
                    </span>
                    <span className="font-mono tabular-nums text-white">
                      {estimate.exceedsFreeAllowance
                        ? 'Upgrade required'
                        : `$${estimate.overageCost.toLocaleString()}`}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Longitudinal MAU ({estimate.mauTier.label})</span>
                    <span className="font-mono tabular-nums text-white">
                      {estimate.mauCustom ? 'Custom' : `$${estimate.mauCost.toLocaleString()}`}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-baseline justify-between">
                  <span className="text-sm font-semibold text-white">Estimated Monthly Total</span>
                  <div className="text-right">
                    <span className="text-2xl font-display font-extrabold text-indigo-300 tabular-nums">
                      ${estimate.totalEstimatedMonthly.toLocaleString()}
                      {estimate.mauCustom ? ' + Custom MAU' : ''}
                    </span>
                    <span className="text-xs font-mono text-slate-400 ml-1">/ mo</span>
                  </div>
                </div>

                {estimate.exceedsFreeAllowance && (
                  <p className="text-[11px] text-amber-300 leading-relaxed">
                    Proposed test-credit allowances and production tiers are planning assumptions only. No PAMHA subscription tier is currently available.
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Hybrid Metering Rationale & Token Benchmark Comparison */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-mono font-medium text-indigo-400">
                  Value-Aligned Metering
                </div>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight text-balance">
                  Why PAMHA prices intelligence outcomes, not raw tokens alone
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  General-purpose foundation model providers charge per million tokens because they expose general inference. Platforms integrating PAMHA care about receiving dependable mental-wellbeing insights, longitudinal scores, and verified safety checks rather than raw token counts.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="p-4 rounded-xl bg-[#0B1120] border border-slate-800">
                  <div className="text-sm font-semibold text-white">01. Intelligence Credits — Specialised PAMHA Operations</div>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Predictable unit consumption for wellbeing scoring, assessments, structured insights, recommendations, and safety evaluation.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#0B1120] border border-slate-800">
                  <div className="text-sm font-semibold text-white">02. Token-Based Pricing — General Model Generation</div>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Reserved for open-ended foundational model text generation once PAMHA-Core is deployed and benchmarked.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#0B1120] border border-slate-800">
                  <div className="text-sm font-semibold text-white">03. Monthly Active Users — Longitudinal State</div>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Aligns recurring fees with persistent user histories and ongoing memory indexing costs.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#0B1120] border border-slate-800">
                  <div className="text-sm font-semibold text-white">04. Negotiated Enterprise Licences</div>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Dedicated infrastructure, compliance SLAs, regional data residency, and custom volume commitments.
                  </p>
                </div>
              </div>
            </div>

            {/* General-Purpose Model Token Rates Reference Table */}
            <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#0B1120] border border-slate-800 space-y-5">
              <div className="space-y-1">
                <div className="text-xs font-mono text-indigo-400">
                  Industry Reference · General Model Inference
                </div>
                <h3 className="text-lg font-display font-bold text-white">
                  Published Standard Token Rates (Dec 11, 2026)
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  General-purpose AI infrastructure providers price raw token throughput independently of domain outcomes.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 text-xs font-mono text-slate-400">
                      <th className="py-2.5 pr-4 font-medium">Provider / Model</th>
                      <th className="py-2.5 px-3 text-right font-medium">Input / 1M</th>
                      <th className="py-2.5 pl-3 text-right font-medium">Output / 1M</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {MODEL_TOKEN_BENCHMARKS.map((row) => (
                      <tr key={row.providerModel}>
                        <td className="py-3.5 pr-4">
                          <div className="text-white font-medium">{row.providerModel}</div>
                          {row.note && (
                            <div className="text-[11px] text-slate-400 mt-0.5">{row.note}</div>
                          )}
                        </td>
                        <td className="py-3.5 px-3 text-right font-mono tabular-nums text-slate-200">
                          {row.inputPer1M}
                        </td>
                        <td className="py-3.5 pl-3 text-right font-mono tabular-nums text-slate-200">
                          {row.outputPer1M}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="pt-4 border-t border-slate-800 text-xs text-slate-400 leading-relaxed">
                Standard published rates as of December 11, 2026. Google Gemini 3.8 Flash pricing is scheduled to increase on January 1, 2027. PAMHA abstracts underlying inference complexity behind clear outcome-oriented credits.
              </div>
            </div>
          </div>
        </section>

        {/* Commercial Architecture Diagram & Unit-Economics Governance */}
        <section className="mb-12">
          <div className="p-6 sm:p-10 rounded-2xl bg-[#0B1120] border border-slate-800 space-y-8">
            <div className="max-w-3xl space-y-2">
              <div className="text-xs font-mono font-medium text-indigo-400">
                Commercial System Blueprint
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                PAMHA Commercial Architecture
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                The intended commercial model combines subscriptions, usage-based services, and enterprise agreements. These are future plans; PAMHA has no hosted sandbox, developer console, or billing service available today.
              </p>
            </div>

            {/* 4-Layer Commercial Stack */}
            <div className="space-y-3">
              <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Server className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span className="text-sm font-semibold text-white">PAMHA Developer Platform</span>
                </div>
                <div className="text-xs font-mono text-slate-300">
                  Planned: API access · Documentation · Developer console · Billing · Usage analytics
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
                  <div className="text-xs font-mono text-indigo-400">Subscriptions</div>
                  <div className="text-sm font-semibold text-white">
                    Developer · Startup · Growth · Scale · Enterprise
                  </div>
                </div>
                <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
                  <div className="text-xs font-mono text-indigo-400">Usage Billing</div>
                  <div className="text-sm font-semibold text-white">
                    Intelligence credits · Tokens (when deployed) · Active users
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-slate-900/70 border border-indigo-500/30 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Cpu className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span className="text-sm font-semibold text-white">PAMHA Intelligence APIs</span>
                </div>
                <div className="text-xs font-mono text-indigo-300">
                  Wellbeing · Assessments · Insights · Recommendations · Longitudinal · Generation
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <div className="text-xs font-mono text-emerald-400">Peptok</div>
                  <div className="text-xs text-slate-300 mt-1">
                    Intended first reference integration; status to be confirmed
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <div className="text-xs font-mono text-indigo-400">Third Parties</div>
                  <div className="text-xs text-slate-300 mt-1">
                    External digital mental-health &amp; wellbeing applications
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <div className="text-xs font-mono text-indigo-400">Enterprises</div>
                  <div className="text-xs text-slate-300 mt-1">
                    Healthcare systems, insurers &amp; clinic networks
                  </div>
                </div>
              </div>
            </div>

            {/* Peptok Reference Governance & Direct Cost Margin Discipline */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-800">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 font-semibold">
                  <Building2 className="w-4 h-4" />
                  <span>Peptok as First Metered Customer</span>
                </div>
                <h3 className="text-base font-display font-bold text-white">
                  Independent API accounting from day one
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  PAMHA is intended to support a Peptok reference integration alongside third-party partners. This describes the planned commercial architecture, not a confirmed live customer account or metered deployment.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Unit Economics &amp; Serving Costs</span>
                </div>
                <h3 className="text-base font-display font-bold text-white">
                  Future unit economics target
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Proposed rates will need benchmarking against verified service costs, including any future foundation-model inference, retrieval, storage, hosting, and third-party services. These economics are not yet established.
                </p>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { PageId, SolutionItem } from '../../types/pamha';
import { SOLUTIONS_DATA } from '../../data/solutions';
import { 
  CheckCircle2, 
  ArrowRight, 
  Smartphone, 
  Sparkles, 
  Users, 
  Building2, 
  ShieldCheck 
} from 'lucide-react';

interface SolutionsViewProps {
  onNavigate: (page: PageId) => void;
}

export const SolutionsView: React.FC<SolutionsViewProps> = ({ onNavigate }) => {
  const [activeSolutionId, setActiveSolutionId] = useState<string>(SOLUTIONS_DATA[0].id);

  const activeSolution = SOLUTIONS_DATA.find(s => s.id === activeSolutionId) || SOLUTIONS_DATA[0];

  const getCustomerIcon = (id: string) => {
    switch (id) {
      case 'mental-health-apps': return Smartphone;
      case 'digital-wellness': return Sparkles;
      case 'therapy-marketplaces': return Users;
      case 'healthcare-organisations': return Building2;
      case 'enterprise-wellbeing': return ShieldCheck;
      default: return Smartphone;
    }
  };

  return (
    <div className="py-12 bg-[#070B14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs font-mono font-medium text-indigo-400 mb-2">
            Ecosystem Solutions & Workflows
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight text-balance">
            Tailored Intelligence Infrastructure by Organisation Type
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed text-balance">
            PAMHA is being designed to support consumer mental-health apps, wellbeing programmes, healthcare, and research. The architecture and integration concepts are under development; services are not generally available.
          </p>
        </div>

        {/* Customer Segment Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {SOLUTIONS_DATA.map((sol) => {
            const isSelected = activeSolutionId === sol.id;
            const Icon = getCustomerIcon(sol.id);

            return (
              <button
                key={sol.id}
                onClick={() => setActiveSolutionId(sol.id)}
                className={`px-4 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 border ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/20'
                    : 'bg-[#0B1120] text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{sol.customerType}</span>
              </button>
            );
          })}
        </div>

        {/* Active Solution Deep Dive Section */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[#0B1120] border border-slate-800 mb-16 shadow-xl">
          
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-8 border-b border-slate-800">
            <div className="space-y-2 max-w-3xl">
              <span className="text-xs font-mono text-indigo-400 uppercase tracking-wider font-semibold">
                SOLUTION PROFILE: {activeSolution.customerType}
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                {activeSolution.headline}
              </h2>
            </div>

            <button
              onClick={() => onNavigate('enterprise')}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-md transition-colors cursor-pointer shrink-0 shadow-sm"
            >
              Discuss {activeSolution.customerType} Integration
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
            
            {/* Problem & PAMHA Capability */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-rose-400 mb-2">
                  The Integration Challenge
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed bg-slate-900/60 p-4 rounded-lg border border-slate-800">
                  {activeSolution.problem}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-indigo-400 mb-2">
                  PAMHA Modular Capability
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed bg-indigo-950/20 p-4 rounded-lg border border-indigo-500/20">
                  {activeSolution.pamhaCapability}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Recommended Integration Approach
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed font-mono bg-slate-950 p-4 rounded-lg border border-slate-800">
                  {activeSolution.integrationApproach}
                </p>
              </div>
            </div>

            {/* Potential Benefits & Recommended Modules */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="p-6 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4">
                <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">
                  Potential Strategic Benefits
                </h3>
                <ul className="space-y-3 text-xs text-slate-300">
                  {activeSolution.potentialBenefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
                <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
                  Key PAMHA Modules Involved
                </h3>
                <div className="flex flex-wrap gap-2 pt-1">
                  {activeSolution.recommendedModules.map((m) => (
                    <span 
                      key={m}
                      className="px-2.5 py-1 text-xs font-mono bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 rounded"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* All Solutions Overview Cards */}
        <div className="mb-16">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl font-display font-bold text-white">
              Comparative Solutions Overview
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              Select any category above or review how PAMHA addresses other organizational profiles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOLUTIONS_DATA.filter(s => s.id !== activeSolutionId).map((sol) => (
              <div
                key={sol.id}
                className="p-6 rounded-xl bg-[#0B1120] border border-slate-800 hover:border-slate-700 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-mono text-indigo-400 uppercase tracking-wider font-semibold">
                    {sol.customerType}
                  </span>
                  <h3 className="text-base font-semibold text-white mt-2 mb-3">
                    {sol.headline}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3 mb-6">
                    {sol.problem}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-400">
                    {sol.recommendedModules.length} Modules
                  </span>
                  <button
                    onClick={() => {
                      setActiveSolutionId(sol.id);
                      window.scrollTo({ top: 300, behavior: 'smooth' });
                    }}
                    className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Inspect Solution</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

import React from 'react';
import { PageId } from '../../types/pamha';
import { 
  KeyRound, 
  Layers, 
  Palette, 
  DatabaseZap, 
  Cpu, 
  ServerCog,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

interface PlatformIndependenceSectionProps {
  onNavigate: (page: PageId) => void;
}

export const PlatformIndependenceSection: React.FC<PlatformIndependenceSectionProps> = ({ onNavigate }) => {
  const pillars = [
    {
      icon: Palette,
      title: 'Zero Interface Imposition',
      desc: 'Your brand, your design system, your user journeys. PAMHA provides pure backend intelligence—we never dictate buttons, fonts, or user flows.'
    },
    {
      icon: DatabaseZap,
      title: 'Tenant-Level Data Isolation',
      desc: 'Each organization operates in a cryptographically isolated tenant enclave. Your proprietary data never mingles with other customers.'
    },
    {
      icon: KeyRound,
      title: 'Zero User Identity Leakage',
      desc: 'Integrate using pseudonymized user identifiers. PAMHA never requires real names, personal contact records, or national ID numbers.'
    },
    {
      icon: ServerCog,
      title: 'Independent of Peptok Ecosystem',
      desc: 'While Peptok is PAMHA\'s first reference customer, PAMHA is fully independent. You never adopt Peptok\'s app, database, or commercial terms.'
    },
    {
      icon: Layers,
      title: 'Modular Capability Selection',
      desc: 'License only what you need. Adopt conversational intelligence today, add professional verification tomorrow, or deploy full-stack intelligence.'
    },
    {
      icon: Cpu,
      title: 'Flexible Deployment Options',
      desc: 'Deploy via global managed multi-tenant cloud or dedicated private VPC enclaves with custom data residency controls.'
    }
  ];

  return (
    <section className="py-20 bg-[#090E1A] border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs font-mono font-medium text-indigo-400 mb-2">
            Architectural Autonomy
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight text-balance">
            Your platform. Your users. PAMHA intelligence.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed text-balance">
            Organisations integrate PAMHA without redesigning their products or relinquishing control over user data. We supply the backend intelligence layer while you maintain total autonomy over customer relationships.
          </p>
        </div>

        {/* 6 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-6 rounded-xl bg-[#0B1120] border border-slate-800 hover:border-slate-700 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-indigo-950/60 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Comparison Callout: In-house vs Generic LLM vs PAMHA */}
        <div className="mt-14 p-6 sm:p-8 rounded-xl bg-[#0B1120] border border-slate-800">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-mono text-indigo-400 uppercase tracking-wider font-semibold">
                INTEGRATION VERIFICATION
              </span>
              <h3 className="text-xl font-display font-bold text-white">
                How PAMHA differs from generic foundation model APIs
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Generic LLMs require you to engineer, validate, and certify mental-health prompt guardrails, longitudinal scoring algorithms, and therapist verification scrapers from scratch. PAMHA delivers them as certified, out-of-the-box infrastructure modules.
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onNavigate('solutions')}
                className="px-5 py-2.5 text-xs font-semibold text-slate-200 bg-slate-850 hover:bg-slate-800 border border-slate-700 rounded-md transition-colors cursor-pointer"
              >
                Explore Solutions
              </button>
              <button
                onClick={() => onNavigate('enterprise')}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-md transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Enterprise Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

import React from 'react';
import { PageId } from '../../types/pamha';
import { ExternalLink, Check, Network, ShieldCheck, ArrowRight } from 'lucide-react';

interface PeptokReferenceSectionProps {
  onNavigate: (page: PageId) => void;
}

export const PeptokReferenceSection: React.FC<PeptokReferenceSectionProps> = ({ onNavigate }) => {
  return (
    <section className="py-20 bg-[#090E1A] border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="p-8 sm:p-12 rounded-2xl bg-[#0B1120] border border-slate-800 relative overflow-hidden">
          
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-medium text-indigo-400">
                <span>REFERENCE IMPLEMENTATION</span>
                <span aria-hidden="true">·</span>
                <span>PEPTOK TECHNOLOGIES LIMITED</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight">
                Built by Peptok. Designed for the wider ecosystem.
              </h2>

              <p className="text-base text-slate-300 leading-relaxed">
                Peptok is PAMHA's first intended integration and reference implementation. PAMHA remains a separate, platform-neutral infrastructure project; specific Peptok integrations must be distinguished from repository reference capabilities.
              </p>

              <div className="space-y-3 pt-2 text-sm text-slate-300">
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5 text-emerald-400">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>Planned conversational integration; PAMHA-Converse is not implemented as a product module.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5 text-emerald-400">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>Host-configured safety assessment and escalation boundaries where implemented.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5 text-emerald-400">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>Reference-score and longitudinal contracts exist; no validated clinical outcome or successful deployment is claimed.</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <a
                  href="https://peptok.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-slate-850 hover:bg-slate-800 border border-slate-700 rounded-md transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Visit Peptok</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>

                <button
                  onClick={() => onNavigate('about')}
                  className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Learn about Peptok Technologies Limited</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Reference Architecture Card */}
            <div className="lg:col-span-5 p-6 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="text-xs font-mono text-slate-400 uppercase">Architecture Independence</span>
                <span className="text-xs font-mono text-slate-400">Deployment-Defined</span>
              </div>

              <div className="space-y-3 text-xs font-mono text-slate-300">
                <div className="p-3 rounded bg-slate-950 border border-slate-800/80">
                  <div className="text-slate-400 text-[10px]">INTEGRATION PATTERN</div>
                  <div className="text-indigo-300 font-semibold mt-0.5">Stateless Authenticated Proxy</div>
                </div>
                <div className="p-3 rounded bg-slate-950 border border-slate-800/80">
                  <div className="text-slate-400 text-[10px]">TENANT SEPARATION</div>
                  <div className="text-white mt-0.5">Peptok operates on standard tenant isolation identical to all 3P enterprise customers.</div>
                </div>
                <div className="p-3 rounded bg-slate-950 border border-slate-800/80">
                  <div className="text-slate-400 text-[10px]">ECOSYSTEM AVAILABILITY</div>
                  <div className="text-emerald-400 mt-0.5">Open to all qualified health and digital wellbeing platforms.</div>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed font-sans pt-1">
                PAMHA is not a proprietary Peptok UI feature; it is an autonomous intelligence layer designed for international deployment across diverse software ecosystems.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

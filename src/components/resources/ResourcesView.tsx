import React from 'react';
import { PageId } from '../../types/pamha';
import { CAPABILITY_READINESS } from '../../data/capabilities';
import { BookOpen, FileText, FlaskConical, Building2, ArrowRight } from 'lucide-react';

interface ResourcesViewProps {
  onNavigate: (page: PageId) => void;
}

export const ResourcesView: React.FC<ResourcesViewProps> = ({ onNavigate }) => (
  <div className="py-12 bg-[#070B14]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section className="max-w-3xl mb-14">
        <div className="text-xs font-mono text-indigo-400 mb-2">Resources</div>
        <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white leading-tight">Technical and Corporate Resources</h1>
        <p className="mt-4 text-lg text-slate-300 leading-relaxed">Implementation references, capability evidence, and company information for evaluators and integration teams.</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
        {[
          { icon: BookOpen, title: 'Developer API', text: 'Contracts, authentication boundaries, and discovery routes.', action: 'developers' as PageId },
          { icon: FlaskConical, title: 'Research Collaboration', text: 'Universities, researchers, NGOs, NHS organisations, and research institutions can discuss development and validation partnerships.', action: 'contact' as PageId },
          { icon: Building2, title: 'Peptok Reference Vision', text: 'Explore the intended relationship between Peptok and PAMHA; this is not a claim of a live integration.', action: 'platform' as PageId },
          { icon: FileText, title: 'Trust Centre', text: 'Security, privacy, safety, and model limitations.', action: 'trust' as PageId }
        ].map(({ icon: Icon, title, text, action }) => (
          <button key={title} onClick={() => onNavigate(action)} className="p-6 text-left rounded-xl bg-[#0B1120] border border-slate-800 hover:border-indigo-500/40 transition-colors">
            <Icon className="w-5 h-5 text-indigo-400 mb-4" />
            <h2 className="text-base font-semibold text-white mb-2">{title}</h2>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">{text}</p>
            <span className="text-xs text-indigo-400 inline-flex items-center gap-1">Open <ArrowRight className="w-3 h-3" /></span>
          </button>
        ))}
      </section>

      <section>
        <div className="mb-8">
          <div className="text-xs font-mono text-indigo-400 mb-1">Implementation status</div>
          <h2 className="text-2xl font-display font-bold text-white">Capability readiness register</h2>
        </div>
        <div className="rounded-xl border border-slate-800 overflow-hidden">
          {CAPABILITY_READINESS.map((item) => (
            <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-3 p-5 border-b border-slate-800 last:border-b-0 bg-[#0B1120]">
              <div className="md:col-span-3">
                <div className="text-sm font-semibold text-white">{item.name}</div>
                <div className="text-[11px] font-mono text-indigo-400 mt-1">{item.status}</div>
              </div>
              <p className="md:col-span-6 text-xs text-slate-300 leading-relaxed">{item.publicNote}</p>
              <p className="md:col-span-3 text-[11px] font-mono text-slate-400">{item.evidence}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  </div>
);

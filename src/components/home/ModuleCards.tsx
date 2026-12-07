import React, { useState } from 'react';
import { PAMHA_MODULES } from '../../data/modules';
import { PamhaModule, PageId } from '../../types/pamha';
import { StatusBadge } from '../common/StatusBadge';
import { 
  Cpu, 
  Sparkles, 
  Activity, 
  Database, 
  ShieldCheck, 
  Sliders, 
  MessageSquare, 
  CheckCircle2, 
  ArrowRight,
  X,
  Code2
} from 'lucide-react';

interface ModuleCardsProps {
  onNavigate: (page: PageId) => void;
  onExploreModuleInDevs?: (moduleId: string) => void;
}

export const ModuleCards: React.FC<ModuleCardsProps> = ({ onNavigate, onExploreModuleInDevs }) => {
  const [selectedModule, setSelectedModule] = useState<PamhaModule | null>(null);

  const getModuleIcon = (id: string) => {
    switch (id) {
      case 'core': return Cpu;
      case 'insights': return Sparkles;
      case 'score': return Activity;
      case 'memory': return Database;
      case 'safety': return ShieldCheck;
      case 'adapt': return Sliders;
      case 'converse': return MessageSquare;
      case 'verify': return CheckCircle2;
      default: return Cpu;
    }
  };

  const handleTestInSandbox = (moduleId: string) => {
    setSelectedModule(null);
    if (onExploreModuleInDevs) {
      onExploreModuleInDevs(moduleId);
    } else {
      onNavigate('developers');
    }
  };

  return (
    <section className="py-20 bg-[#090E1A] border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-3xl">
            <div className="text-xs font-mono font-medium text-indigo-400 mb-2">
              Modular Intelligence Architecture
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight text-balance">
              One infrastructure. Multiple intelligence capabilities.
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed text-balance">
              PAMHA operates as an interconnected modular backend. Platforms can license individual specialized engines or deploy the comprehensive intelligence layer.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Operational: 5</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>In Development: 3</span>
            </div>
          </div>
        </div>

        {/* 8 Module Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PAMHA_MODULES.map((module) => {
            const Icon = getModuleIcon(module.id);
            const isOperational = module.status === 'Operational';

            return (
              <div
                key={module.id}
                className="group p-6 rounded-xl bg-[#0B1120] border border-slate-800/90 hover:border-indigo-500/50 hover:bg-[#0E1528] transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Card Header: Icon & Status */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-indigo-950/70 border border-indigo-500/30 flex items-center justify-center text-indigo-400 group-hover:text-indigo-300 group-hover:scale-105 transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <StatusBadge status={module.status} />
                  </div>

                  {/* Module Name & Tagline */}
                  <h3 className="text-lg font-display font-bold text-white group-hover:text-indigo-200 transition-colors">
                    {module.name}
                  </h3>
                  <div className="text-xs font-mono text-indigo-400/90 mb-3">
                    {module.tagline}
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-300 leading-relaxed line-clamp-3 mb-6">
                    {module.description}
                  </p>
                </div>

                {/* Footer Action */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-400">
                    {module.code}
                  </span>
                  <button
                    onClick={() => setSelectedModule(module)}
                    className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Explore Module</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 p-6 rounded-xl bg-[#0B1120] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-sm font-semibold text-white">
              Looking for architecture documentation?
            </div>
            <div className="text-xs text-slate-400">
              Explore how each module integrates via REST, WebSocket streaming, and client SDKs.
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('platform')}
              className="px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-850 hover:bg-slate-800 border border-slate-700 rounded-md transition-colors cursor-pointer"
            >
              Platform Overview
            </button>
            <button
              onClick={() => onNavigate('developers')}
              className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-md transition-colors cursor-pointer"
            >
              Interactive API Sandbox
            </button>
          </div>
        </div>

      </div>

      {/* Interactive Module Detail Modal */}
      {selectedModule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-[#0B1120] border border-slate-800 rounded-xl max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl relative">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-2xl font-display font-bold text-white">
                    {selectedModule.name}
                  </h3>
                  <StatusBadge status={selectedModule.status} />
                </div>
                <div className="text-xs font-mono text-indigo-400 mt-1">
                  {selectedModule.tagline} · {selectedModule.code}
                </div>
              </div>
              <button
                onClick={() => setSelectedModule(null)}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="py-6 space-y-6">
              <div>
                <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Module Purpose & Scope
                </h4>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {selectedModule.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Key Capabilities
                </h4>
                <ul className="space-y-2 text-sm text-slate-300">
                  {selectedModule.capabilities.map((cap, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-indigo-400 font-mono text-xs mt-0.5">•</span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technical Specifications Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-lg bg-slate-900/90 border border-slate-800 text-xs font-mono">
                <div>
                  <div className="text-slate-400 text-[10px]">LATENCY TIER</div>
                  <div className="text-white font-semibold mt-0.5">{selectedModule.technicalDetails.latencyTier}</div>
                </div>
                <div>
                  <div className="text-slate-400 text-[10px]">THROUGHPUT</div>
                  <div className="text-white font-semibold mt-0.5">{selectedModule.technicalDetails.throughputTarget}</div>
                </div>
                <div>
                  <div className="text-slate-400 text-[10px]">ENCRYPTION</div>
                  <div className="text-white font-semibold mt-0.5">AES-256 / TLS</div>
                </div>
                <div>
                  <div className="text-slate-400 text-[10px]">AUDIT LOGGING</div>
                  <div className="text-emerald-400 font-semibold mt-0.5">Verified Active</div>
                </div>
              </div>

              {/* API Endpoint Example */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
                    Integration Endpoint
                  </h4>
                  <span className="text-[11px] font-mono text-indigo-400">
                    {selectedModule.integrationMethod}
                  </span>
                </div>
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs font-mono text-emerald-400">
                  {selectedModule.apiEndpointExample}
                </div>
              </div>

              {/* Sample Response Preview */}
              <div>
                <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Illustrative Output Schema
                </h4>
                <pre className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-300 overflow-x-auto max-h-40">
                  {JSON.stringify(selectedModule.sampleResponse, null, 2)}
                </pre>
              </div>

            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
              <button
                onClick={() => setSelectedModule(null)}
                className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
              >
                Close
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleTestInSandbox(selectedModule.id)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-md transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Simulate in API Sandbox</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};

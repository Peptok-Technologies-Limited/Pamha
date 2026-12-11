import React, { useState } from 'react';
import { PageId } from '../../types/pamha';
import { ARCHITECTURE_LAYERS, PAMHA_MODULES } from '../../data/modules';
import { StatusBadge } from '../common/StatusBadge';
import { 
  ShieldCheck, 
  Layers, 
  Cpu, 
  Lock, 
  Server, 
  Terminal, 
  Database, 
  ArrowRight,
  Check
} from 'lucide-react';

interface PlatformViewProps {
  onNavigate: (page: PageId) => void;
}

export const PlatformView: React.FC<PlatformViewProps> = ({ onNavigate }) => {
  const [selectedLayerIndex, setSelectedLayerIndex] = useState<number>(1);
  const currentLayer = ARCHITECTURE_LAYERS[selectedLayerIndex];

  return (
    <div className="py-12 bg-[#070B14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs font-mono font-medium text-indigo-400 mb-2">
            System Platform Whitepaper
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight text-balance">
            Platform Architecture & Integration Boundary
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed text-balance">
            PAMHA is an independent, platform-agnostic Mental Health Backend Intelligence Layer. Designed from first principles to decouple emotional intelligence and longitudinal scoring from frontend user interfaces.
          </p>
        </div>

        {/* Isometric Architecture Mesh Visual Banner */}
        <div className="relative rounded-2xl border border-slate-800 bg-[#0B1120] overflow-hidden mb-16 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
            <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[400px] overflow-hidden bg-slate-950">
              <img
                src="/src/assets/images/pamha_architecture_mesh_1794156759311.jpg"
                alt="PAMHA Modular Backend Intelligence isometric visualization"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0B1120]/40 to-[#0B1120]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-transparent" />
            </div>

            <div className="lg:col-span-5 p-6 sm:p-10 space-y-4">
              <span className="text-xs font-mono text-indigo-400 uppercase tracking-wider font-semibold">
                SYSTEM DESIGN PHILOSOPHY
              </span>
              <h2 className="text-2xl font-display font-bold text-white">
                Decoupled Intelligence for Healthcare & Wellness
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Traditional healthcare apps bundle interface logic, database persistence, and conversational rules into brittle monoliths. PAMHA abstracts domain intelligence into specialized, stateless microservice engines that any authorized client can integrate.
              </p>
              <div className="pt-2 text-xs font-mono text-slate-400 space-y-2">
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Provider-configured inference; no public latency guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Deployment-configured tenant principals and scopes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Host-controlled UI and identity</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Deep 4-Layer Architecture Inspector */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-mono text-indigo-400 uppercase font-semibold mb-1">
              THE 4 ARCHITECTURE TIERS
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
              Interactive Architectural Stack
            </h2>
            <p className="text-sm text-slate-300 mt-2">
              Click each layer to inspect its component topology, data flows, and security protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
            {ARCHITECTURE_LAYERS.map((layer, idx) => {
              const isSelected = selectedLayerIndex === idx;
              return (
                <button
                  key={layer.id}
                  onClick={() => setSelectedLayerIndex(idx)}
                  className={`p-5 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#0E1528] border-indigo-500 shadow-lg shadow-indigo-500/10'
                      : 'bg-[#0B1120] border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <span className="text-indigo-400">Layer {layer.level}</span>
                    <span className="text-slate-400">{layer.components.length} components</span>
                  </div>
                  <h3 className={`text-base font-semibold mb-1 ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                    {layer.subtitle}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2">
                    {layer.title.replace(/^Layer \d+: /, '')}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Layer Deep Dive Card */}
          <div className="p-6 sm:p-8 rounded-xl bg-[#0B1120] border border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-800 gap-4 mb-6">
              <div>
                <div className="text-xs font-mono text-indigo-400">
                  LAYER {currentLayer.level} DEEP-DIVE
                </div>
                <h3 className="text-2xl font-display font-bold text-white mt-1">
                  {currentLayer.title}
                </h3>
              </div>
              <div className="text-xs font-mono text-slate-400 flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-indigo-400" />
                <span>Deployment-Defined Verification</span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8 max-w-4xl">
              {currentLayer.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentLayer.components.map((comp) => (
                <div
                  key={comp.name}
                  className="p-4 rounded-lg bg-slate-900/90 border border-slate-800 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-white">
                        {comp.name}
                      </span>
                      <span className="text-[11px] font-mono text-indigo-400">
                        {comp.type}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {comp.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>Interface: Reference contract</span>
                    <span className="text-amber-300">Architecture node</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key Platform Guarantees Grid */}
        <div className="mb-20">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl font-display font-bold text-white">
              Platform Governance Boundaries
            </h2>
            <p className="text-sm text-slate-300 mt-2">
              PAMHA's architecture is designed around data-governance and tenancy boundaries. Production enforcement depends on a configured deployment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-[#0B1120] border border-slate-800">
              <div className="w-10 h-10 rounded-lg bg-indigo-950/60 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4">
                <Database className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">
                Tenant-Scoped Design
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Service contracts support tenant-scoped identity. Production isolation, encryption, database controls, and key management must be implemented and verified by the deployment operator.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#0B1120] border border-slate-800">
              <div className="w-10 h-10 rounded-lg bg-indigo-950/60 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4">
                <Terminal className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">
                API-First Architecture
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                PAMHA exposes versioned WSGI and HTTP contracts for discovery and configured services. OpenAPI coverage is staged: a static discovery document does not merge every legacy service contract.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#0B1120] border border-slate-800">
              <div className="w-10 h-10 rounded-lg bg-indigo-950/60 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">
                Consent Governance
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Subject operations require purpose-specific consent and verified tenant identity. The integrating platform remains responsible for consent verification, deletion propagation, retention, and audit storage.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Bar */}
        <div className="p-8 rounded-xl bg-gradient-to-r from-indigo-950/70 to-slate-900 border border-indigo-500/30 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-display font-bold text-white">
              Ready to integrate PAMHA into your stack?
            </h3>
            <p className="text-sm text-slate-300 mt-1">
              Explore API specifications and the explicitly labeled preview in the developer portal.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('developers')}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-md transition-colors cursor-pointer"
            >
              Developer Portal
            </button>
            <button
              onClick={() => onNavigate('enterprise')}
              className="px-5 py-2.5 text-xs font-semibold text-slate-200 bg-slate-850 hover:bg-slate-800 border border-slate-700 rounded-md transition-colors cursor-pointer"
            >
              Enterprise Consultation
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

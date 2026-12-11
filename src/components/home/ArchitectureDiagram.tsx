import React, { useState } from 'react';
import { ARCHITECTURE_LAYERS } from '../../data/modules';
import { PageId } from '../../types/pamha';
import { 
  AppWindow, 
  Shield, 
  Cpu, 
  Sparkles, 
  ArrowRight, 
  Check, 
  Lock, 
  Server, 
  Layers 
} from 'lucide-react';

interface ArchitectureDiagramProps {
  onNavigate: (page: PageId) => void;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ onNavigate }) => {
  const [activeLayerIndex, setActiveLayerIndex] = useState<number>(1); // Layer 2 or 3 by default

  const currentLayer = ARCHITECTURE_LAYERS[activeLayerIndex];

  const getLayerIcon = (level: number) => {
    switch (level) {
      case 1: return AppWindow;
      case 2: return Shield;
      case 3: return Cpu;
      case 4: return Sparkles;
      default: return Layers;
    }
  };

  return (
    <section className="py-20 bg-[#070B14] border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono font-medium text-indigo-400 mb-2">
            Technical System Architecture
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight text-balance">
            Built to integrate. Designed to scale.
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed text-balance">
            PAMHA separates host applications, authenticated service contracts, bounded intelligence adapters, and data-governance boundaries. The diagram describes intended architecture rather than a live production deployment.
          </p>
        </div>

        {/* Interactive Architecture Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Layer Tabs / Stack */}
          <div className="lg:col-span-5 space-y-3">
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
              Select Architecture Layer:
            </div>

            {ARCHITECTURE_LAYERS.map((layer, index) => {
              const isSelected = activeLayerIndex === index;
              const Icon = getLayerIcon(layer.level);

              return (
                <button
                  key={layer.id}
                  onClick={() => setActiveLayerIndex(index)}
                  className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#0E1528] border-indigo-500 shadow-md shadow-indigo-500/10'
                      : 'bg-[#0B1120] border-slate-800/90 hover:border-slate-700 hover:bg-[#0E1528]/50'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-indigo-400">
                          Layer {layer.level}
                        </span>
                        <span className="text-xs text-slate-400">·</span>
                        <span className="text-xs text-slate-400">{layer.subtitle}</span>
                      </div>
                      <div className={`text-sm font-semibold mt-0.5 ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                        {layer.title.replace(/^Layer \d+: /, '')}
                      </div>
                    </div>
                  </div>

                  <ArrowRight className={`w-4 h-4 transition-transform ${
                    isSelected ? 'text-indigo-400 translate-x-1' : 'text-slate-400'
                  }`} />
                </button>
              );
            })}

            {/* Quick Architecture Fact */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 font-mono space-y-1.5 mt-4">
              <div className="text-slate-300 font-semibold flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-indigo-400" />
                <span>TENANT BOUNDARY ASSURANCE</span>
              </div>
              <p className="text-slate-400 leading-relaxed font-sans">
                Tenant identity and scoped operations depend on the deployed authenticator and persistence controls. The repository does not itself guarantee production isolation.
              </p>
            </div>
          </div>

          {/* Right Column: Layer Detailed Inspection Board */}
          <div className="lg:col-span-7 bg-[#0B1120] border border-slate-800 rounded-xl p-6 sm:p-8 relative overflow-hidden shadow-xl">
            
            <div className="flex items-start justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-indigo-400">
                  <span>LAYER {currentLayer.level} OF 4</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentLayer.subtitle}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-white mt-1">
                  {currentLayer.title}
                </h3>
              </div>
              <div className="px-3 py-1 rounded bg-slate-900 border border-slate-700/80 text-[11px] font-mono text-emerald-400">
                Encrypted Transit
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              {currentLayer.description}
            </p>

            {/* Sub-components in this layer */}
            <div className="space-y-3 mb-8">
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
                Layer Components & Capabilities:
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentLayer.components.map((comp) => (
                  <div
                    key={comp.name}
                    className="p-3.5 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold text-white">
                        {comp.name}
                      </span>
                      <span className="text-[10px] font-mono text-indigo-400">
                        {comp.type}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {comp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Layer Guarantees */}
            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-400 font-mono">
                <Server className="w-3.5 h-3.5 text-indigo-400" />
                <span>Reference and Provider-Gated Services</span>
              </div>
              <button
                onClick={() => onNavigate('platform')}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Read Full Platform Whitepaper</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

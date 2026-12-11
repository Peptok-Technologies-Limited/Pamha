import React, { useState } from 'react';
import { PageId } from '../../types/pamha';
import { ArrowRight, Layers, Code2, ShieldCheck, Activity, BrainCircuit } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (page: PageId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const [activePlatformNode, setActivePlatformNode] = useState<string>('mental_health_app');

  const connectedPlatforms = [
    {
      id: 'mental_health_app',
      name: 'Mental-Health Apps',
      protocol: 'Reference HTTP',
      activeModules: ['Knowledge API', 'Risk integration boundary'],
      description: 'Development teams can evaluate the guarded conversation interface alongside host-provided safety, consent, and escalation services.'
    },
    {
      id: 'wellness_platform',
      name: 'Digital Wellness',
      protocol: 'Reference HTTP',
      activeModules: ['PAMHA-Insights', 'PAMHA-Score'],
      description: 'Provisional reference services work with structured, authorized observations; they do not establish clinical outcomes.'
    },
    {
      id: 'therapy_marketplace',
      name: 'Therapy Marketplaces',
      protocol: 'Provider-dependent',
      activeModules: ['Professional verification reference'],
      description: 'Marketplaces can explore provider-backed verification contracts that require trusted registry providers and human review.'
    },
    {
      id: 'healthcare_org',
      name: 'Healthcare Networks',
      protocol: 'Deployment-Defined',
      activeModules: ['Knowledge and assessment foundations'],
      description: 'Hospitals evaluating non-diagnostic knowledge, assessment, and structured review boundaries.'
    }
  ];

  const currentPlatform = connectedPlatforms.find(p => p.id === activePlatformNode) || connectedPlatforms[0];

  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-16 md:pb-28 bg-[#070B14] bg-tech-grid border-b border-slate-800/60">
      
      {/* Background ambient radial glow */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Hero Copy & Positioning */}
        <div className="text-center max-w-4xl mx-auto space-y-6 mb-14">
          
          <div className="inline-flex items-center justify-center flex-wrap gap-2 text-xs font-mono font-medium text-indigo-400">
            <span className="whitespace-nowrap">Platform-Neutral Mental-Health Technology</span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <span className="whitespace-nowrap">Under Development</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.1] text-balance">
            Building the Intelligence Infrastructure for the Mental Health Ecosystem.
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-3xl mx-auto text-balance">
            PAMHA is developing platform-neutral mental-health intelligence and model infrastructure designed to power the next generation of digital mental-health, healthcare and wellbeing applications.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto px-6 py-3.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 rounded-md transition-all shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 cursor-pointer group"
            >
              <span>Join the Early Access Waitlist</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('technology')}
              className="w-full sm:w-auto px-6 py-3.5 text-sm font-semibold text-slate-200 bg-slate-900/80 hover:bg-slate-800/90 border border-slate-700/80 rounded-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Code2 className="w-4 h-4 text-indigo-400" />
              <span>Explore the Technology</span>
            </button>
          </div>

          <div className="text-xs text-slate-400 pt-2 font-mono flex items-center justify-center gap-3 flex-wrap">
            <span>Technology in Development</span>
            <span aria-hidden="true">·</span>
            <span>Tenant-Scoped Architecture</span>
            <span aria-hidden="true">·</span>
            <span>Provider-Backed Verification Interfaces</span>
          </div>
        </div>

        {/* Central Architecture Interactive Visualisation */}
        <div className="mt-8 relative rounded-xl border border-slate-800 bg-[#0B1120]/80 shadow-2xl overflow-hidden backdrop-blur-sm">
          
          <div className="p-4 sm:p-6 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#090E1A]/80">
            <div>
              <div className="text-xs font-mono font-medium text-slate-400 uppercase tracking-wider">
                Architecture Under Development
              </div>
              <h2 className="text-base sm:text-lg font-semibold text-white">
                One Intelligence Layer. Multiple Independent Applications.
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <span className="text-slate-400 font-semibold">Repository Architecture</span>
              <span aria-hidden="true">/</span>
              <span>Reference Design</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            
            {/* Visual Canvas Area with Generated Image & Overlays */}
            <div className="lg:col-span-7 relative min-h-[320px] sm:min-h-[380px] bg-slate-950 flex items-center justify-center overflow-hidden">
              <img
                src="/src/assets/images/hero_intelligence_network_1794156758769.jpg"
                alt="PAMHA Central Intelligence Network connecting independent platforms"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-transparent opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0B1120]/40 via-transparent to-[#0B1120]" />
              
              {/* Overlay Callout: The Central PAMHA Nexus */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-lg bg-slate-900/90 border border-indigo-500/30 backdrop-blur-md">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <BrainCircuit className="w-4 h-4 text-indigo-400" />
                    <span className="text-xs font-mono font-semibold text-white">PAMHA Platform Vision</span>
                  </div>
                  <span className="text-[11px] font-mono text-indigo-300">Modular Orchestration Engine</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Provides bounded engine, score, knowledge, recommendation, and verification contracts. Provider configuration and production hosting remain deployment responsibilities.
                </p>
              </div>
            </div>

            {/* Interactive Connected Platform Selector */}
            <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between bg-[#0B1120] border-t lg:border-t-0 lg:border-l border-slate-800">
              <div className="space-y-4">
                <div className="text-xs font-mono text-slate-400 flex items-center justify-between">
                  <span>SELECT INTEGRATING PLATFORM:</span>
                  <span className="text-indigo-400 font-semibold">Click to inspect</span>
                </div>

                <div className="space-y-2">
                  {connectedPlatforms.map((platform) => {
                    const isSelected = activePlatformNode === platform.id;
                    return (
                      <button
                        key={platform.id}
                        onClick={() => setActivePlatformNode(platform.id)}
                        className={`w-full text-left p-3 rounded-lg border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-950/40 border-indigo-500/50 shadow-sm'
                            : 'bg-slate-900/50 border-slate-800 hover:border-slate-700 hover:bg-slate-900/80'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-sm font-semibold ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                            {platform.name}
                          </span>
                          <span className="text-[11px] font-mono text-slate-400">
                            {platform.protocol}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-indigo-300 font-mono">
                          <span>Modules:</span>
                          <span>{platform.activeModules.join(', ')}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Platform Detail Box */}
                <div className="mt-4 p-4 rounded-lg bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white">Integration Profile</span>
                    <span className="text-[11px] font-mono text-amber-300">Development Context</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {currentPlatform.description}
                  </p>
                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>Planned API boundary</span>
                    <span>Host-controlled UX</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">Interested in early technical discussions?</span>
                <button
                  onClick={() => onNavigate('developers')}
                  className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>View Developer Docs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

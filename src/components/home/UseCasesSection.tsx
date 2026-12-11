import React, { useState } from 'react';
import { USE_CASES_DATA } from '../../data/solutions';
import { PageId, UseCaseItem } from '../../types/pamha';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface UseCasesSectionProps {
  onNavigate: (page: PageId) => void;
}

export const UseCasesSection: React.FC<UseCasesSectionProps> = ({ onNavigate }) => {
  const [selectedUseCase, setSelectedUseCase] = useState<string>(USE_CASES_DATA[0].id);

  const activeUseCase = USE_CASES_DATA.find(u => u.id === selectedUseCase) || USE_CASES_DATA[0];

  return (
    <section className="py-20 bg-[#070B14] border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs font-mono font-medium text-indigo-400 mb-2">
            Ecosystem Integration
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight text-balance">
            Intelligence for the entire mental-health ecosystem.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed text-balance">
            PAMHA is being designed for mental-health applications, digital wellness platforms, professional networks, healthcare organisations, and research teams. Integration opportunities are exploratory while the platform is under development.
          </p>
        </div>

        {/* 8 Use-case Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {USE_CASES_DATA.map((uc, index) => {
            const isSelected = selectedUseCase === uc.id;

            return (
              <button
                key={uc.id}
                onClick={() => setSelectedUseCase(uc.id)}
                className={`text-left p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#0E1528] border-indigo-500 shadow-md shadow-indigo-500/10'
                    : 'bg-[#0B1120] border-slate-800/80 hover:border-slate-700 hover:bg-[#0E1528]/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3 text-xs font-mono">
                    <span className="text-indigo-400">0{index + 1}</span>
                    <span className="text-slate-400">{uc.targetAudience}</span>
                  </div>

                  <h3 className={`text-base font-semibold mb-2 ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                    {uc.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 mb-4">
                    {uc.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-indigo-300">
                  <span>{uc.keyModules.join(' · ')}</span>
                  <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'translate-x-1 text-white' : 'text-slate-400'}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Spotlight of Selected Use-Case */}
        <div className="mt-10 p-6 sm:p-8 rounded-xl bg-[#0B1120] border border-slate-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-mono text-indigo-400">
              <span>SELECTED USE CASE</span>
              <span aria-hidden="true">·</span>
              <span>{activeUseCase.targetAudience}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
              {activeUseCase.title}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {activeUseCase.description}
            </p>
            <div className="pt-2 text-xs text-emerald-400 font-mono flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Integration Boundary: {activeUseCase.valueDelivered}</span>
            </div>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <button
              onClick={() => onNavigate('solutions')}
              className="px-5 py-2.5 text-xs font-semibold text-slate-200 bg-slate-850 hover:bg-slate-800 border border-slate-700 rounded-md transition-colors cursor-pointer text-center"
            >
              View Full Solutions Matrix
            </button>
            <button
              onClick={() => onNavigate('enterprise')}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-md transition-colors cursor-pointer text-center"
            >
              Discuss Your Use Case
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

import React from 'react';
import { PageId } from '../../types/pamha';
import { ArrowRight, Mail } from 'lucide-react';

interface ClosingCtaSectionProps {
  onNavigate: (page: PageId) => void;
}

export const ClosingCtaSection: React.FC<ClosingCtaSectionProps> = ({ onNavigate }) => {
  return (
    <section className="py-24 bg-[#070B14] relative overflow-hidden">
      
      {/* Background soft ambient gradient */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <div className="inline-flex items-center gap-2 text-xs font-mono font-medium text-indigo-400 mb-4">
          <span>Enterprise & Developer Access</span>
          <span aria-hidden="true">·</span>
          <span>Inquire Today</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight text-balance">
          Build the future of mental-health intelligence.
        </h2>

        <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed text-balance">
          Whether you are building a mental-health application, developing a digital wellness platform or exploring enterprise AI infrastructure, PAMHA provides a foundation for your next generation of intelligent experiences.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => onNavigate('enterprise')}
            className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 rounded-md transition-all shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 cursor-pointer group"
          >
            <span>Partner with PAMHA</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>

          <button
            onClick={() => onNavigate('contact')}
            className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Mail className="w-4 h-4 text-slate-400" />
            <span>Contact Our Team</span>
          </button>
        </div>

        <div className="mt-8 text-xs font-mono text-slate-400 flex items-center justify-center gap-4 flex-wrap">
          <span>Dedicated Enclaves Available</span>
          <span aria-hidden="true">·</span>
          <span>Versioned API Contracts</span>
          <span aria-hidden="true">·</span>
          <span>Peptok Technologies Limited</span>
        </div>

      </div>
    </section>
  );
};

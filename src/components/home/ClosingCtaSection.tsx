import React from 'react';
import { PageId } from '../../types/pamha';
import { ArrowRight, BookOpen, Building2, FlaskConical, Rocket, Users } from 'lucide-react';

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
          <span>Development, Research & Investment</span>
          <span aria-hidden="true">·</span>
          <span>Help Shape What Comes Next</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight text-balance">
          Help build the future of mental-health intelligence.
        </h2>

        <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed text-balance">
          PAMHA is under development. Explore the technical foundations, join the early-access waitlist, partner on research and validation, discuss future integration, or invest in the work.
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-left">
          {[
            { icon: BookOpen, title: 'Explore the Technology', detail: 'See the architecture and model-development vision.', page: 'technology' as PageId },
            { icon: Rocket, title: 'Join Early Access', detail: 'Register interest ahead of a future launch.', page: 'contact' as PageId },
            { icon: FlaskConical, title: 'Partner in Development', detail: 'Research, validation, and co-development conversations.', page: 'contact' as PageId },
            { icon: Building2, title: 'Discuss Enterprise Integration', detail: 'Explore future use cases and deployment needs.', page: 'enterprise' as PageId },
            { icon: Users, title: 'Invest in PAMHA', detail: 'Support development, validation, and eventual launch.', page: 'investors' as PageId }
          ].map(({ icon: Icon, title, detail, page }) => (
            <button
              key={title}
              onClick={() => onNavigate(page)}
              className="p-5 rounded-xl bg-[#0B1120] border border-slate-800 hover:border-indigo-500/50 transition-colors"
            >
              <Icon className="w-5 h-5 text-indigo-400 mb-4" />
              <span className="block text-sm font-semibold text-white">{title}</span>
              <span className="block mt-2 text-xs leading-relaxed text-slate-400">{detail}</span>
              <span className="inline-flex items-center gap-1 mt-4 text-xs font-semibold text-indigo-300">
                Learn more <ArrowRight className="w-3 h-3" />
              </span>
            </button>
          ))}
        </div>

        <p className="mt-6 text-xs text-slate-400">
          Research partnerships welcome: universities, mental-health researchers, NGOs, NHS organisations, and research institutions.
        </p>

      </div>
    </section>
  );
};

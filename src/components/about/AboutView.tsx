import React from 'react';
import { PageId } from '../../types/pamha';
import { 
  Compass, 
  Eye, 
  Building2, 
  ShieldCheck, 
  HeartHandshake, 
  Lock, 
  ExternalLink,
  ArrowRight
} from 'lucide-react';

interface AboutViewProps {
  onNavigate: (page: PageId) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  const ethicalPrinciples = [
    {
      title: 'Zero Diagnostic Overreach',
      description: 'PAMHA enforces hard architectural boundaries against clinical diagnoses, psychiatric categorization, or prescription suggestions. Our systems support emotional reflection and triage, never replacing certified medical clinicians.'
    },
    {
      title: 'Human-Centered Clinical Respect',
      description: 'We believe technology should amplify and protect human care relationships. Through modules like PAMHA-Verify, we champion licensed therapists and statutory credential standards.'
    },
    {
      title: 'User Consent Sovereignty',
      description: 'Wellbeing data belongs strictly to the individual. All contextual memory, longitudinal metrics, and reflections are subject to granular user consent, transparent auditability, and immediate erasure.'
    },
    {
      title: 'Algorithmic Explainability',
      description: 'Mental health intelligence cannot be a black box. PAMHA-Score and PAMHA-Insights generate explainable rationale vectors for every score change and cognitive theme.'
    }
  ];

  return (
    <div className="py-12 bg-[#070B14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs font-mono font-medium text-indigo-400 mb-2">
            Corporate Mission & Provenance
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight text-balance">
            About PAMHA & Peptok Technologies Limited
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed text-balance">
            PAMHA (Peptok Adaptive Mental Health AI) is proprietary technology created to establish a foundational intelligence infrastructure for the global mental-wellbeing technology ecosystem.
          </p>
        </div>

        {/* Mission & Vision Twin Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          <div className="p-8 rounded-2xl bg-[#0B1120] border border-slate-800 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-950/70 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Compass className="w-6 h-6" />
            </div>
            <div className="text-xs font-mono text-indigo-400 uppercase tracking-wider font-semibold">
              OUR MISSION
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-white">
              Accessibility Through Infrastructure
            </h2>
            <blockquote className="text-base text-slate-200 leading-relaxed italic border-l-2 border-indigo-500 pl-4 py-1">
              "To make advanced, adaptive mental-health intelligence accessible to the platforms and organisations building the future of mental-wellbeing support."
            </blockquote>
            <p className="text-xs text-slate-400 leading-relaxed">
              We empower startups, established wellness brands, and healthcare networks to deploy safe, empathetic, and evidence-informed AI without the immense risk and overhead of building proprietary models from scratch.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#0B1120] border border-slate-800 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-950/70 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Eye className="w-6 h-6" />
            </div>
            <div className="text-xs font-mono text-indigo-400 uppercase tracking-wider font-semibold">
              OUR VISION
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-white">
              A Connected Global Ecosystem
            </h2>
            <blockquote className="text-base text-slate-200 leading-relaxed italic border-l-2 border-indigo-500 pl-4 py-1">
              "To become a foundational intelligence infrastructure powering a connected global ecosystem of intelligent mental-health and digital wellbeing platforms."
            </blockquote>
            <p className="text-xs text-slate-400 leading-relaxed">
              A future where digital mental-health platforms operate with interoperable standards for conversational safety, continuous wellbeing scoring, and verified human professional credentials.
            </p>
          </div>

        </div>

        {/* Ownership & Stewardship Section */}
        <div className="p-8 sm:p-12 rounded-2xl bg-[#0B1120] border border-slate-800 mb-16">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-slate-800">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-indigo-400 uppercase font-semibold">
                <Building2 className="w-4 h-4" />
                <span>CORPORATE OWNERSHIP</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                Developed and Owned by Peptok Technologies Limited
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                PAMHA represents the proprietary AI intelligence infrastructure division of Peptok Technologies Limited. Peptok's consumer application serves as the flagship reference implementation, proving that PAMHA modules operate reliably under real-world engagement loads.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 shrink-0 text-xs font-mono space-y-2 text-slate-300">
              <div className="text-indigo-400 font-semibold uppercase text-[11px]">Entity Information</div>
              <div>Entity: <span className="text-white">Peptok Technologies Limited</span></div>
              <div>Product: <span className="text-white">PAMHA Intelligence Layer</span></div>
              <div>Deployment: <span className="text-emerald-400">Platform-Agnostic</span></div>
            </div>
          </div>

          <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-slate-300 leading-relaxed">
            <div>
              <h3 className="text-base font-semibold text-white mb-2">
                The Ecosystem Model
              </h3>
              <p>
                Unlike closed-loop AI companies that restrict their models to a single proprietary consumer app, Peptok Technologies designed PAMHA from inception to be an open, licensable infrastructure product for third-party platforms across the globe.
              </p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-white mb-2">
                Long-Term International Ambition
              </h3>
              <p>
                Our roadmap focuses on expanding statutory verification integrations with medical and counseling boards across the UK, EU, North America, and Commonwealth jurisdictions, establishing universal standards for digital mental-health trust.
              </p>
            </div>
          </div>
        </div>

        {/* Ethical AI Constitution */}
        <div className="mb-16">
          <div className="max-w-2xl mb-8">
            <div className="text-xs font-mono text-indigo-400 uppercase font-semibold mb-1">
              RESPONSIBLE TECHNOLOGY
            </div>
            <h2 className="text-2xl font-display font-bold text-white">
              Ethical AI Principles in Mental Health
            </h2>
            <p className="text-sm text-slate-300 mt-2">
              Non-negotiable ethical guidelines baked directly into the PAMHA model-serving architecture and safety guardrails.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ethicalPrinciples.map((principle) => (
              <div
                key={principle.title}
                className="p-6 rounded-xl bg-[#0B1120] border border-slate-800 space-y-2"
              >
                <h3 className="text-base font-semibold text-white">
                  {principle.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Bar */}
        <div className="p-8 rounded-xl bg-[#0B1120] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-display font-bold text-white">
              Explore partnership with PAMHA
            </h3>
            <p className="text-sm text-slate-300 mt-1">
              Discuss enterprise licensing, research collaborations, or technology integration.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('contact')}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-md transition-colors cursor-pointer"
            >
              Contact Our Team
            </button>
            <button
              onClick={() => onNavigate('platform')}
              className="px-5 py-2.5 text-xs font-semibold text-slate-200 bg-slate-850 hover:bg-slate-800 border border-slate-700 rounded-md transition-colors cursor-pointer"
            >
              Platform Overview
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

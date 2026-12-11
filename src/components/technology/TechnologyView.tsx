import React from 'react';
import { PageId } from '../../types/pamha';
import { PAMHA_MODULES } from '../../data/modules';
import { StatusBadge } from '../common/StatusBadge';
import { 
  Cpu, 
  Binary, 
  Workflow, 
  ShieldCheck, 
  Server, 
  Terminal, 
  Lock, 
  Check, 
  AlertCircle 
} from 'lucide-react';

interface TechnologyViewProps {
  onNavigate: (page: PageId) => void;
}

export const TechnologyView: React.FC<TechnologyViewProps> = ({ onNavigate }) => {
  return (
    <div className="py-12 bg-[#070B14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs font-mono font-medium text-indigo-400 mb-2">
            Technical Specification & R&D Disclosure
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight text-balance">
            Underlying AI & Data Architecture
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed text-balance">
            An engineering breakdown of PAMHA's foundation language modeling research, modular inference pipelines, multi-tenant data enclaves, and rigorous ethical guardrails.
          </p>
        </div>

        {/* Factual Integrity & Readiness Status Banner */}
        <div className="p-4 sm:p-5 rounded-xl bg-slate-900/90 border border-slate-800 mb-16 flex items-start gap-3.5">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs sm:text-sm">
            <span className="font-semibold text-white">Transparency & Factual Disclosure:</span>
            <p className="text-slate-300 leading-relaxed">
              PAMHA distinguishes repository and reference capabilities from hosted production services. Discovery, knowledge, assessment, score, recommendation, verification, and engine composition contracts exist as reference or provider-gated implementations. The foundation model and several product experiences remain in development.
            </p>
          </div>
        </div>

        {/* PAMHA-Core Foundation Model Section */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[#0B1120] border border-slate-800 mb-16">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-indigo-400">
                <span>FOUNDATION MODEL R&D</span>
                <span aria-hidden="true">·</span>
                <span>PAMHA-CORE</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mt-1">
                PAMHA-Core: Domain-Tuned Foundation Modeling
              </h2>
            </div>
            <StatusBadge status="In Development" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6">
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-white">
                R&D Objectives & Architecture
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                General-purpose foundation models exhibit well-documented failure modes in emotional contexts: unwarranted sycophancy, premature advice-giving, or clinical over-diagnoses. PAMHA-Core is being designed specifically to address these limitations.
              </p>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 font-mono mt-0.5">•</span>
                  <span><strong>Affective Vocabulary Tokenisation:</strong> Specialized subword tokens optimized for nuanced emotional states and non-pathologizing expressions.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 font-mono mt-0.5">•</span>
                  <span><strong>Reflective Inquiry Alignment:</strong> Reinforcement learning from clinical feedback (RLCF) tuned specifically for non-judgmental, exploratory dialogue.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 font-mono mt-0.5">•</span>
                  <span><strong>Zero-Diagnosis Boundary:</strong> Architectural constraints preventing the model from declaring medical diagnoses or prescribing pharmaceuticals.</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between space-y-4 font-mono text-xs">
              <div className="text-slate-400 uppercase text-[11px] pb-2 border-b border-slate-800">
                Current R&D Pipeline Phase
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Architecture Spec:</span>
                  <span className="text-emerald-400 font-semibold">Completed</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Curated Alignment Corpus:</span>
                  <span className="text-emerald-400 font-semibold">Active Review</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Ethical Boundary Benchmarking:</span>
                  <span className="text-amber-400 font-semibold">In Progress</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Inference Optimization:</span>
                  <span className="text-slate-400 font-semibold">Scheduled</span>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 font-sans leading-relaxed">
                During this phase, operational modules leverage managed low-latency inference proxies to deliver immediate commercial value.
              </div>
            </div>
          </div>
        </div>

        {/* Intelligence Interplay Architecture */}
        <div className="mb-16">
          <div className="max-w-2xl mb-8">
            <div className="text-xs font-mono text-indigo-400 uppercase font-semibold mb-1">
              ORCHESTRATION PIPELINE
            </div>
            <h2 className="text-2xl font-display font-bold text-white">
              The Intelligence Interplay
            </h2>
            <p className="text-sm text-slate-300 mt-2">
              How PAMHA coordinates dialogue, longitudinal scoring, safety interceptors, and verification into a synchronous pipeline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-[#0B1120] border border-slate-800 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-indigo-950/60 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Workflow className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white">
                1. Synchronous Safety Intercept
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Every inbound token stream is evaluated in parallel by PAMHA-Safety (&lt;45ms). If acute crisis or self-harm markers are identified, the conversational generator is preempted and emergency escalation flows trigger instantly.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#0B1120] border border-slate-800 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-indigo-950/60 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Binary className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white">
                2. Affective Semantic Decoding
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                PAMHA-Converse parses conversational turns for cognitive patterns (overgeneralization, catastrophizing, somatic stress markers) and selects appropriate therapeutic orientations (CBT, ACT, or mindful reflection).
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#0B1120] border border-slate-800 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-indigo-950/60 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white">
                3. Longitudinal State Update
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Interaction signals are dispatched asynchronously to PAMHA-Score and PAMHA-Insights, updating the user\'s longitudinal resilience vector without introducing latency to conversational token delivery.
              </p>
            </div>
          </div>
        </div>

        {/* Data Architecture & Security Governance */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[#0B1120] border border-slate-800 mb-16">
          <div className="max-w-2xl mb-8">
            <div className="text-xs font-mono text-indigo-400 uppercase font-semibold mb-1">
              DATA ARCHITECTURE & SECURITY
            </div>
            <h2 className="text-2xl font-display font-bold text-white">
              Data Architecture & Tenant Security
            </h2>
            <p className="text-sm text-slate-300 mt-2">
              Engineered to meet the stringent data governance requirements of international healthcare systems and enterprise enterprises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="text-xs font-mono text-indigo-400 uppercase font-semibold">
                HARDWARE-ENCLAVE TENANT ISOLATION
              </div>
              <h3 className="text-base font-semibold text-white">
                Zero Cross-Tenant Data Mingling
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Every enterprise tenant operates with independent cryptographic key material. At no point can a query from Organization A access vector representations, cache nodes, or interaction records of Organization B.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="text-xs font-mono text-indigo-400 uppercase font-semibold">
                EPHEMERAL INFERENCE OPTION
              </div>
              <h3 className="text-base font-semibold text-white">
                Zero-Retention Processing
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                For clinical and highly confidential workflows, platforms can enable Ephemeral Processing mode: user tokens are processed entirely in volatile memory and purged immediately upon response generation.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="text-xs font-mono text-indigo-400 uppercase font-semibold">
                REGULATORY COMPLIANCE DESIGN
              </div>
              <h3 className="text-base font-semibold text-white">
                Privacy and Jurisdiction Review
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Tenant identity, purpose-specific consent, provenance, revocation, and deletion interfaces are represented in repository contracts. Jurisdiction-specific privacy, retention, and compliance obligations require deployment review and are not automatically satisfied by the codebase.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="text-xs font-mono text-indigo-400 uppercase font-semibold">
                STATUTORY VERIFICATION ORCHESTRATION
              </div>
              <h3 className="text-base font-semibold text-white">
                Direct Regulatory Board Connectors
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                PAMHA-Verify maintains cryptographically signed audit logs of all practitioner identity checks against statutory registries, protecting platforms against administrative negligence claims.
              </p>
            </div>
          </div>
        </div>

        {/* Modular Status Inventory Table */}
        <div className="mb-16">
          <div className="max-w-2xl mb-6">
            <h2 className="text-2xl font-display font-bold text-white">
              Full Module Status Matrix
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              Transparent overview of reference, provider-gated, and in-development capabilities across the PAMHA catalog.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#0B1120]">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-slate-900/90 text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="p-4 uppercase">Module Name</th>
                  <th className="p-4 uppercase">Domain Scope</th>
                  <th className="p-4 uppercase">Status</th>
                  <th className="p-4 uppercase">Latency Target</th>
                  <th className="p-4 uppercase">Integration Interface</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-slate-300">
                {PAMHA_MODULES.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="p-4 font-semibold text-white">
                      {m.name}
                    </td>
                    <td className="p-4 text-slate-400">
                      {m.tagline}
                    </td>
                    <td className="p-4">
                      <StatusBadge status={m.status} />
                    </td>
                    <td className="p-4 text-slate-400">
                      {m.technicalDetails.latencyTier}
                    </td>
                    <td className="p-4 text-indigo-400">
                      {m.integrationMethod.split(',')[0]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

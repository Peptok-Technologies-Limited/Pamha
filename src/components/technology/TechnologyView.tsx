import React from 'react';
import { ModuleStatus, PageId } from '../../types/pamha';
import { PAMHA_MODULES } from '../../data/modules';
import { ReadinessStatus } from '../../data/capabilities';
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

const MODULE_READINESS: Record<ModuleStatus, ReadinessStatus> = {
  'Reference Available': 'Implemented but provisional',
  'Partially Implemented': 'Implemented but provisional',
  'Architectural Boundary': 'Under active development',
  'Not Implemented': 'Planned future capability',
  'In Development': 'Under active development',
  Planned: 'Planned future capability'
};

interface ModuleStatusMatrixRow {
  id: string;
  name: string;
  domainScope: string;
  status: ReadinessStatus;
  latencyStatus: string;
  integrationInterface: string;
}

const recommendationsMatrixRow: ModuleStatusMatrixRow = {
  id: 'recommendations',
  name: 'PAMHA Recommendations',
  domainScope: 'Four support pillars: Content, Coping Tools, Professional Help, and Support Groups',
  status: 'Implemented but provisional',
  latencyStatus: 'Not established',
  integrationInterface: 'POST /v1/recommendations/generate — local reference API; consent and Safety providers required'
};

const moduleStatusRows: ModuleStatusMatrixRow[] = PAMHA_MODULES.flatMap((module) => {
  const row: ModuleStatusMatrixRow = {
    id: module.id,
    name: module.id === 'adapt' ? 'PAMHA-Adapt reference coordinator' : module.name,
    domainScope: module.id === 'adapt'
      ? 'Local four-pillar coordinator; the platform-wide product is not deployed'
      : module.tagline,
    status: MODULE_READINESS[module.status],
    latencyStatus: module.technicalDetails.latencyTier,
    integrationInterface: module.id === 'adapt'
      ? 'POST /v1/recommendations/generate — local reference; consent and external Safety decision required'
      : module.integrationMethod
  };
  return module.id === 'score' ? [row, recommendationsMatrixRow] : [row];
});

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
            An engineering overview of PAMHA's from-scratch foundation-model research, backend service foundations, integration boundaries, and planned capabilities.
          </p>
        </div>

        {/* Factual Integrity & Readiness Status Banner */}
        <div className="p-4 sm:p-5 rounded-xl bg-slate-900/90 border border-slate-800 mb-16 flex items-start gap-3.5">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs sm:text-sm">
            <span className="font-semibold text-white">Transparency & Factual Disclosure:</span>
            <p className="text-slate-300 leading-relaxed">
              PAMHA is under development. The status labels below distinguish existing technical foundations, provisional implementations, active development, and planned capabilities. Local services and API contracts do not imply a hosted production service; the proprietary foundation model has not yet been trained.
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
                PAMHA-Core: Foundation-Model R&D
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
              <p className="text-sm text-slate-300 leading-relaxed">
                The strategy is to develop a domain-specific foundation model from scratch, rather than present a fine-tuned third-party model as PAMHA. The core repository includes model architecture and training/evaluation foundations, but no approved corpus or trained PAMHA weights are established.
              </p>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 font-mono mt-0.5">•</span>
                  <span><strong>Affective Vocabulary Tokenisation:</strong> Specialized subword tokens optimized for nuanced emotional states and non-pathologizing expressions.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 font-mono mt-0.5">•</span>
                  <span><strong>Post-training R&D:</strong> SFT and preference-training mechanics exist locally; human-reviewed stage data and aligned checkpoints remain outstanding.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 font-mono mt-0.5">•</span>
                  <span><strong>Non-diagnostic Boundary:</strong> Contracts require explicit non-diagnostic limits and professional judgment; no clinical release is established.</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between space-y-4 font-mono text-xs">
              <div className="text-slate-400 uppercase text-[11px] pb-2 border-b border-slate-800">
                Current R&D Pipeline Phase
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Decoder architecture:</span>
                  <span className="text-sky-300 font-semibold">Implemented locally</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Approved training corpus:</span>
                  <span className="text-amber-300 font-semibold">Not established</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Trained PAMHA checkpoint:</span>
                  <span className="text-amber-300 font-semibold">Not established</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Independent safety evaluation:</span>
                  <span className="text-slate-400 font-semibold">Outstanding</span>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 font-sans leading-relaxed">
                Reference services exist locally or behind configured providers. No trained PAMHA release or public production model is established.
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
              How PAMHA composes bounded service contracts, provider decisions, and host-controlled workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-[#0B1120] border border-slate-800 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-indigo-950/60 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Workflow className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white">
                1. Consent and Safety Gate
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Risk routes consume externally issued, current safety decisions. Missing or invalid decisions fail closed; PAMHA does not detect crisis or confirm emergency response.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#0B1120] border border-slate-800 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-indigo-950/60 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Binary className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white">
                2. Authorized Context
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Host applications provide purpose-specific consent and opaque subject references. Engine operations distinguish direct reports, platform observations, and model-inferred signals.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#0B1120] border border-slate-800 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-indigo-950/60 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white">
                3. Structured Intelligence
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Reference services calculate deterministic scores or descriptive insights, preserve limitations and provenance, and return them to the integrating platform for display and retention.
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
                Tenant-Scoped Data Boundaries
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Tenant identity is required by scoped operations and PostgreSQL RLS/tenant-state patterns exist. Independent deployment verification and key management remain operator responsibilities.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="text-xs font-mono text-indigo-400 uppercase font-semibold">
                EPHEMERAL INFERENCE OPTION
              </div>
              <h3 className="text-base font-semibold text-white">
                Deployment-Specific Retention
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Retention and erasure must be implemented by the host and backed by production storage controls. The repository does not provide an automatic zero-retention deployment.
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
                PAMHA-Verify routes provider-backed checks and records reviewable status. It does not make an independent legal qualification finding or maintain deployed statutory-registry connections.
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
              Transparent status overview: existing technical foundation, implemented but provisional, under active development, or planned future capability.
            </p>
            <p className="text-xs text-slate-400 mt-2">
              PAMHA-Adapt has a tested local reference coordinator within Recommendations; the platform-wide product is not deployed. Other planned products may have adjacent reference routes without having the product module implemented.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#0B1120]">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-slate-900/90 text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="p-4 uppercase">Module Name</th>
                  <th className="p-4 uppercase">Domain Scope</th>
                  <th className="p-4 uppercase">Status</th>
                  <th className="p-4 uppercase">Latency / SLO Status</th>
                  <th className="p-4 uppercase">Integration Interface</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-slate-300">
                {moduleStatusRows.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="p-4 font-semibold text-white">
                      {row.name}
                    </td>
                    <td className="p-4 text-slate-400">
                      {row.domainScope}
                    </td>
                    <td className="p-4">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="p-4 text-slate-400">
                      {row.latencyStatus}
                    </td>
                    <td className="p-4 text-indigo-400">
                      {row.integrationInterface}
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

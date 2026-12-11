import React from 'react';
import { PageId } from '../../types/pamha';
import { ShieldCheck, LockKeyhole, Database, Eye, Scale, AlertTriangle, ArrowRight } from 'lucide-react';

interface TrustSafetyViewProps {
  onNavigate: (page: PageId) => void;
}

const controls = [
  { icon: LockKeyhole, title: 'Identity and authorization', status: 'Implemented but provisional', text: 'OIDC bearer adapters, tenant principals, scopes, and revocation hooks exist. Production identity, secret lifecycle, MFA evidence, and shared rate limiting remain deployment responsibilities.' },
  { icon: Database, title: 'Tenant and contextual governance', status: 'Implemented but provisional', text: 'Tenant identity is derived from authenticated principals. Subject consent, purpose, provenance, correction, and deletion interfaces are staged rather than guaranteed by the composition gateway.' },
  { icon: Eye, title: 'Data minimization and provenance', status: 'Implemented but provisional', text: 'Opaque correlation IDs and provenance fields are supported in bounded contracts. Audit retention, consent records, deletion propagation, and cross-system storage require a deployed implementation.' },
  { icon: Scale, title: 'Model boundaries', status: 'Under active development', text: 'Service contracts define explicit non-diagnostic limits. No trained PAMHA model is available, and model suitability requires future independent assessment.' },
  { icon: AlertTriangle, title: 'Safety and escalation', status: 'Implemented but provisional', text: 'Risk routes fail closed when external decisions are missing or unavailable. Crisis detection and staffed jurisdiction-specific escalation are host responsibilities.' },
  { icon: ShieldCheck, title: 'Human oversight', status: 'Planned future capability', text: 'Human review must be included in future integrations for clinical workflows. PAMHA does not provide a clinician-in-the-loop service, replace clinical judgment, or provide emergency services.' }
];

export const TrustSafetyView: React.FC<TrustSafetyViewProps> = ({ onNavigate }) => (
  <div className="py-12 bg-[#070B14]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section className="max-w-3xl mb-14">
        <div className="text-xs font-mono text-indigo-400 mb-2">Enterprise Trust Centre</div>
        <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white leading-tight">Trust, Safety and Governance</h1>
        <p className="mt-4 text-lg text-slate-300 leading-relaxed">
          PAMHA separates implemented controls from architectural requirements and host-deployment obligations. This page does not represent certification or clinical validation.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
        {controls.map(({ icon: Icon, title, status, text }) => (
          <article key={title} className="p-6 rounded-xl bg-[#0B1120] border border-slate-800">
            <Icon className="w-5 h-5 text-indigo-400 mb-4" />
            <div className={`text-[11px] font-mono mb-2 ${status === 'Under active development' ? 'text-amber-300' : status === 'Planned future capability' ? 'text-slate-400' : 'text-sky-300'}`}>{status}</div>
            <h2 className="text-base font-semibold text-white mb-2">{title}</h2>
            <p className="text-xs text-slate-300 leading-relaxed">{text}</p>
          </article>
        ))}
      </section>

      <section className="p-6 sm:p-8 rounded-2xl border border-amber-500/30 bg-amber-950/10 mb-14">
        <h2 className="text-xl font-display font-bold text-white mb-3">What PAMHA does not claim</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm text-slate-300">
          <p>No medical-device certification or regulatory-compliance certification is claimed.</p>
          <p>No clinical screening, diagnosis, treatment, or crisis-detector replacement is claimed.</p>
          <p>No zero-hallucination or guaranteed-safety guarantee is implied.</p>
          <p>No production SDK, hosted account system, or managed API key issuance is implied.</p>
        </div>
      </section>

      <button onClick={() => onNavigate('enterprise')} className="px-5 py-3 rounded-md bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold text-white inline-flex items-center gap-2">
        Discuss enterprise security requirements <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  </div>
);

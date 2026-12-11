import React, { useState } from 'react';
import { PageId } from '../../types/pamha';
import { PAMHA_MODULES } from '../../data/modules';
import { 
  Terminal, 
  Code2, 
  Play, 
  Copy, 
  Check, 
  Key, 
  Layers, 
  ShieldCheck, 
  AlertTriangle, 
  BookOpen,
  ArrowRight
} from 'lucide-react';

interface DevelopersViewProps {
  onNavigate: (page: PageId) => void;
  initialModuleId?: string;
  onOpenDocs: () => void;
}

export const DevelopersView: React.FC<DevelopersViewProps> = ({ 
  onNavigate, 
  initialModuleId = 'converse',
  onOpenDocs
}) => {
  const [selectedModuleId, setSelectedModuleId] = useState<string>(initialModuleId);
  const [activeCodeTab, setActiveCodeTab] = useState<'typescript' | 'python' | 'curl'>('typescript');
  const [copiedCode, setCopiedCode] = useState(false);

  const activeModule = PAMHA_MODULES.find(m => m.id === selectedModuleId) || PAMHA_MODULES[6]; // converse by default

  const handleModuleSelect = (modId: string) => {
    setSelectedModuleId(modId);
  };

  // Generate code snippet dynamically based on tab and active module
  const getCodeSnippet = () => {
    const endpoint = activeModule.apiEndpointExample.replace('POST ', '');
    const reqJson = JSON.stringify(activeModule.sampleRequest, null, 2);

    if (activeCodeTab === 'typescript') {
      return `// Illustrative request only; PAMHA has no hosted public API endpoint.
const response = await fetch('https://api.pamha.example${endpoint}', {
  method: 'POST',
  headers: {
    'Authorization': \`Bearer \${process.env.PAMHA_ACCESS_TOKEN}\`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(${reqJson}),
});

const payload = await response.json();
console.log(payload);`;
    }

    if (activeCodeTab === 'python') {
      return `# Illustrative request only; PAMHA has no hosted public API endpoint.
import requests

response = requests.post(
    "https://api.pamha.example${endpoint}",
    headers={
        "Authorization": "Bearer <host-configured-token>",
        "Content-Type": "application/json",
    },
    json=${JSON.stringify(activeModule.sampleRequest, null, 4)},
)

print(response.status_code)
print(response.json())`;
    }

    return `# Illustrative request only; PAMHA has no hosted public API endpoint.
curl -X POST https://api.pamha.example${endpoint} \\
  -H "Authorization: Bearer <host-configured-token>" \\
  -H "Content-Type: application/json" \\
  -d '${JSON.stringify(activeModule.sampleRequest)}'`;
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(getCodeSnippet());
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const docChapters = [
    { num: '01', title: 'Discovery', desc: 'Capability and engine registry routes' },
    { num: '02', title: 'Authentication', desc: 'Host-configured identity and service authentication boundaries' },
    { num: '03', title: 'Tenant and Consent', desc: 'Tenant principals, purpose scopes, and host consent verification' },
    { num: '04', title: 'Knowledge APIs', desc: 'Governed search, retrieval, and guarded answer boundaries' },
    { num: '05', title: 'Insights APIs', desc: 'Descriptive structured-trend reports' },
    { num: '06', title: 'Score APIs', desc: 'Provisional deterministic wellbeing scoring' },
    { num: '07', title: 'Longitudinal APIs', desc: 'Observation, snapshot, retraction, and erasure contracts' },
    { num: '08', title: 'Risk Boundaries', desc: 'External assessor and host escalation interfaces' },
    { num: '09', title: 'Verification APIs', desc: 'Provider-backed professional verification and human review' },
    { num: '10', title: 'Errors and Versioning', desc: 'Service-specific errors and additive v1 compatibility' },
  ];

  return (
    <div className="py-12 bg-[#070B14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs font-mono font-medium text-indigo-400 mb-2">
            Developer Architecture &amp; Documentation Preview
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight text-balance">
            Explore the integration architecture PAMHA is developing.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed text-balance">
            Review API design, schemas, and early integration concepts. These materials are previews: PAMHA has no generally available hosted API or runnable sandbox.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('pricing')}
              className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-md transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>              View Indicative Pricing</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onOpenDocs}
              className="px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-md transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
              <span>Browse API Reference</span>
            </button>
          </div>
        </div>

        {/* 4 Core Integration Principles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          <div className="p-5 rounded-xl bg-[#0B1120] border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono">
              <Key className="w-4 h-4" />
              <span>IDENTITY BOUNDARY</span>
            </div>
            <h3 className="text-sm font-semibold text-white">Host-Configured Identity</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              The host deployment must configure authentication and authorization. PAMHA does not issue public API keys or user tokens today.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#0B1120] border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono">
              <Layers className="w-4 h-4" />
              <span>TENANCY BOUNDARY</span>
            </div>
            <h3 className="text-sm font-semibold text-white">Tenant-Scoped Contracts</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Repository contracts accept scoped principals; production isolation depends on the operator's identity, storage, and deployment controls.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#0B1120] border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono">
              <AlertTriangle className="w-4 h-4" />
              <span>PLANNED CAPABILITY</span>
            </div>
            <h3 className="text-sm font-semibold text-white">Event Notifications</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Webhook delivery and automated alerting are future integration capabilities, not currently available PAMHA services.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#0B1120] border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono">
              <ShieldCheck className="w-4 h-4" />
              <span>GOVERNANCE</span>
            </div>
            <h3 className="text-sm font-semibold text-white">Consent Tagging</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Consent and purpose boundaries are part of the service design. Production enforcement requires configured host verification and integration controls.
            </p>
          </div>
        </div>

        {/* API Reference Preview */}
        <div className="mb-20 rounded-2xl border border-slate-800 bg-[#0B1120] overflow-hidden shadow-2xl">
          
          <div className="p-5 sm:p-6 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#090E1A]">
            <div>
              <div className="text-xs font-mono font-medium text-indigo-400 uppercase tracking-wider">
                API Design Preview
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-white">
                Example Request Shapes
              </h2>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {['converse', 'score', 'insights', 'safety', 'verify'].map((modId) => {
                const isSelected = selectedModuleId === modId;
                const mod = PAMHA_MODULES.find(m => m.id === modId);
                return (
                  <button
                    key={modId}
                    onClick={() => handleModuleSelect(modId)}
                    className={`px-3 py-1.5 rounded text-xs font-mono transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 text-white font-semibold'
                        : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-850'
                    }`}
                  >
                    {mod?.name || modId}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Playground Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
            
            {/* Left Column: Request & Code Generator */}
            <div className="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between space-y-6">
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-mono text-slate-400">
                    HTTP REQUEST CONFIGURATION
                  </div>
                  <div className="flex items-center gap-1 bg-slate-900 p-1 rounded border border-slate-800">
                    {(['typescript', 'python', 'curl'] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveCodeTab(tab)}
                        className={`px-2.5 py-1 text-[11px] font-mono rounded cursor-pointer transition-colors ${
                          activeCodeTab === tab
                            ? 'bg-indigo-600 text-white font-semibold'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono bg-slate-950 p-2.5 rounded border border-slate-800 text-indigo-300">
                  <span className="font-bold text-emerald-400">POST</span>
                  <span className="text-slate-300">{activeModule.apiEndpointExample.replace('POST ', '')}</span>
                </div>

                {/* Code Box */}
                <div className="relative">
                  <pre className="p-4 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 overflow-x-auto max-h-[320px] leading-relaxed">
                    {getCodeSnippet()}
                  </pre>
                  <button
                    onClick={handleCopyCode}
                    className="absolute top-3 right-3 p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-mono flex items-center gap-1 transition-colors cursor-pointer"
                    aria-label="Copy code snippet"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {/* Execution Action */}
              <div className="pt-2 flex items-center justify-between">
                <span className="text-xs font-mono text-amber-300">
                  This code is illustrative and cannot call a live PAMHA service.
                </span>
                <button
                  disabled
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-md transition-all flex items-center gap-2 cursor-pointer shadow-sm disabled:opacity-50"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Not available to run</span>
                </button>
              </div>

            </div>

            {/* Right Column: Preview Status */}
            <div className="lg:col-span-6 p-5 sm:p-6 bg-[#090E1A] flex flex-col justify-between space-y-4">
              
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">SAMPLE RESPONSE</span>
                </div>

                {/* Headers Strip */}
                {/* JSON Body */}
                <div className="relative">
                  <pre className="p-4 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto max-h-[300px] leading-relaxed">
                    {'// Sample payloads are documentation examples, not live PAMHA responses'}
                  </pre>
                </div>
              </div>

              <div className="text-xs text-slate-400 font-mono">
                This documentation preview does not call PAMHA. API availability, credential issuance, and hosted sandbox access are not yet offered.
              </div>

            </div>

          </div>

        </div>

        {/* Documentation Chapters Index */}
        <div className="mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-display font-bold text-white">
                Developer Documentation Portal
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                Explore the complete API specification, schemas, error codes, and integration guides.
              </p>
            </div>
            <button
              onClick={onOpenDocs}
              className="px-4 py-2 text-xs font-semibold text-indigo-400 hover:text-white bg-slate-900 border border-slate-700 rounded-md transition-colors inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Open Interactive Docs Viewer</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {docChapters.map((chap) => (
              <button
                key={chap.num}
                onClick={onOpenDocs}
                className="p-4 rounded-xl bg-[#0B1120] border border-slate-800 hover:border-slate-700 text-left transition-colors cursor-pointer flex items-center justify-between group"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono text-indigo-400">{chap.num}</span>
                    <h3 className="text-sm font-semibold text-white group-hover:text-indigo-200 transition-colors">
                      {chap.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400">
                    {chap.desc}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0 ml-4" />
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

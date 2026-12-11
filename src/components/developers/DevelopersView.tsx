import React, { useState } from 'react';
import { PageId } from '../../types/pamha';
import { PAMHA_MODULES } from '../../data/modules';
import { generateSimulationResponse } from '../../utils/validation';
import { 
  Terminal, 
  Code2, 
  Play, 
  Copy, 
  Check, 
  Key, 
  Layers, 
  ShieldCheck, 
  Webhook, 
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
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState<ReturnType<typeof generateSimulationResponse> | null>(() => {
    return generateSimulationResponse(initialModuleId, {});
  });

  const activeModule = PAMHA_MODULES.find(m => m.id === selectedModuleId) || PAMHA_MODULES[6]; // converse by default

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      const res = generateSimulationResponse(selectedModuleId, activeModule.sampleRequest);
      setSimulationResult(res);
      setIsSimulating(false);
    }, 450);
  };

  const handleModuleSelect = (modId: string) => {
    setSelectedModuleId(modId);
    const mod = PAMHA_MODULES.find(m => m.id === modId) || activeModule;
    setSimulationResult(generateSimulationResponse(modId, mod.sampleRequest));
  };

  // Generate code snippet dynamically based on tab and active module
  const getCodeSnippet = () => {
    const endpoint = activeModule.apiEndpointExample.replace('POST ', '');
    const reqJson = JSON.stringify(activeModule.sampleRequest, null, 2);

    if (activeCodeTab === 'typescript') {
      return `const response = await fetch('https://api.example.org${endpoint}', {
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
      return `import os
import requests

response = requests.post(
    "https://api.example.org${endpoint}",
    headers={
        "Authorization": f"Bearer {os.environ['PAMHA_ACCESS_TOKEN']}",
        "Content-Type": "application/json",
    },
    json=${JSON.stringify(activeModule.sampleRequest, null, 4)},
)

print(response.status_code)
print(response.json())`;
    }

    return `curl -X POST https://api.pamha.peptok.tech${endpoint} \\
  -H "Authorization: Bearer $PAMHA_API_KEY" \\
  -H "X-PAMHA-Tenant-ID: your_org_tenant_id" \\
  -H "Content-Type: application/json" \\
  -d '${JSON.stringify(activeModule.sampleRequest)}'`;
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(getCodeSnippet());
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const docChapters = [
    { num: '01', title: 'Getting Started', desc: 'SDK installation and rapid tenant provisioning' },
    { num: '02', title: 'Authentication & Tokens', desc: 'HMAC signing, Bearer tokens, and short-lived session grants' },
    { num: '03', title: 'Tenant Architecture', desc: 'Configuring cryptographic tenant separation and CMEK' },
    { num: '04', title: 'Conversation APIs', desc: 'Stateful multi-turn dialogue with streaming SSE' },
    { num: '05', title: 'Insights APIs', desc: 'Asynchronous reflection parsing and theme extraction' },
    { num: '06', title: 'Score APIs', desc: 'Longitudinal resilience and wellbeing mathematical scoring' },
    { num: '07', title: 'Memory APIs', desc: 'Consent-governed episodic stores and Right to be Forgotten' },
    { num: '08', title: 'Safety and Risk APIs', desc: 'Host-configured external assessment and escalation boundaries' },
    { num: '09', title: 'Verification APIs', desc: 'Live statutory registry verification and webhook alerts' },
    { num: '10', title: 'Error Codes & Retries', desc: 'Standardized RFC-7807 error responses and exponential backoff' },
  ];

  return (
    <div className="py-12 bg-[#070B14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs font-mono font-medium text-indigo-400 mb-2">
            Developer Documentation & Sandbox
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight text-balance">
            Integrate mental-health intelligence into your application.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed text-balance">
            Connect to PAMHA via platform-native SDKs, REST endpoints, and WebSocket channels. Built for developer productivity with structured OpenAPI schemas and strict backward compatibility.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('pricing')}
              className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-md transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>View API Pricing &amp; Credit Plans</span>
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
              <span>AUTHENTICATION</span>
            </div>
            <h3 className="text-sm font-semibold text-white">Scoped API Credentials</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Authenticate via tenant-bound API keys and ephemeral user session tokens. Never expose master keys to client apps.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#0B1120] border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono">
              <Layers className="w-4 h-4" />
              <span>TENANCY</span>
            </div>
            <h3 className="text-sm font-semibold text-white">Tenant-Isolated Namespaces</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every API call requires a verified `X-PAMHA-Tenant-ID` header. Requests are executed within isolated container enclaves.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#0B1120] border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono">
              <Webhook className="w-4 h-4" />
              <span>WEBHOOKS</span>
            </div>
            <h3 className="text-sm font-semibold text-white">Event Alert Buses</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Receive webhook dispatches for therapist license suspensions, safety escalations, and longitudinal score anomalies.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#0B1120] border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono">
              <ShieldCheck className="w-4 h-4" />
              <span>GOVERNANCE</span>
            </div>
            <h3 className="text-sm font-semibold text-white">Consent Tagging</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Pass `consented_scopes` in headers or payloads. PAMHA models deterministically prune context outside authorized scopes.
            </p>
          </div>
        </div>

        {/* Live Interactive API Playground / Simulator */}
        <div className="mb-20 rounded-2xl border border-slate-800 bg-[#0B1120] overflow-hidden shadow-2xl">
          
          <div className="p-5 sm:p-6 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#090E1A]">
            <div>
              <div className="text-xs font-mono font-medium text-indigo-400 uppercase tracking-wider">
                Development Sandbox Preview
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-white">
                PAMHA API Sandbox Status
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
                  Target: Preview only — no hosted sandbox endpoint configured
                </span>
                <button
                  onClick={handleRunSimulation}
                  disabled
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-md transition-all flex items-center gap-2 cursor-pointer shadow-sm disabled:opacity-50"
                >
                  <Play className={`w-3.5 h-3.5 ${isSimulating ? 'animate-spin' : ''}`} />
                  <span>Sandbox unavailable</span>
                </button>
              </div>

            </div>

            {/* Right Column: Live Simulated Response Output */}
            <div className="lg:col-span-6 p-5 sm:p-6 bg-[#090E1A] flex flex-col justify-between space-y-4">
              
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">RESPONSE PAYLOAD (RFC-7807)</span>
                  {simulationResult && (
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 font-semibold">{simulationResult.statusCode} {simulationResult.statusText}</span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="text-slate-400">{simulationResult.latencyMs}ms</span>
                    </div>
                  )}
                </div>

                {/* Headers Strip */}
                {simulationResult && (
                  <div className="p-3 rounded bg-slate-950 border border-slate-800/80 text-[11px] font-mono text-slate-400 space-y-1">
                    <div className="text-indigo-400 font-semibold mb-1">Response Headers:</div>
                    <div>x-pamha-request-id: <span className="text-slate-200">{simulationResult.headers['x-pamha-request-id']}</span></div>
                    <div>x-pamha-tenant-isolation: <span className="text-emerald-400">{simulationResult.headers['x-pamha-tenant-isolation']}</span></div>
                    <div>content-type: <span className="text-slate-200">{simulationResult.headers['content-type']}</span></div>
                  </div>
                )}

                {/* JSON Body */}
                <div className="relative">
                  <pre className="p-4 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto max-h-[300px] leading-relaxed">
                    {simulationResult ? JSON.stringify(simulationResult.data, null, 2) : '// Preview payloads are not live PAMHA responses'}
                  </pre>
                </div>
              </div>

              <div className="text-xs text-slate-400 font-mono">
                This panel may show local example payloads only. It does not call PAMHA, and no public API endpoint or credential lifecycle is configured by this website.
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

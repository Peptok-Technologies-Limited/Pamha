import React, { useState } from 'react';
import { 
  X, 
  BookOpen, 
  Key, 
  Layers, 
  Terminal, 
  ShieldCheck, 
  Webhook, 
  AlertCircle, 
  Copy, 
  Check, 
  Search 
} from 'lucide-react';
import { PAMHA_MODULES } from '../../data/modules';

interface DocsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DocsModal: React.FC<DocsModalProps> = ({ isOpen, onClose }) => {
  const [activeSection, setActiveSection] = useState<string>('quickstart');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const sections = [
    { id: 'quickstart', title: 'Quickstart Guide', icon: Terminal },
    { id: 'authentication', title: 'Authentication & Security', icon: Key },
    { id: 'tenancy', title: 'Tenant Isolation', icon: Layers },
    { id: 'converse-api', title: 'PAMHA-Converse API', icon: BookOpen },
    { id: 'score-api', title: 'PAMHA-Score API', icon: BookOpen },
    { id: 'insights-api', title: 'PAMHA-Insights API', icon: BookOpen },
    { id: 'safety-api', title: 'PAMHA-Safety API', icon: ShieldCheck },
    { id: 'verify-api', title: 'PAMHA-Verify API', icon: BookOpen },
    { id: 'webhooks', title: 'Webhooks & Alert Bus', icon: Webhook },
    { id: 'errors', title: 'Error Handling', icon: AlertCircle }
  ];

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const filteredSections = sections.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-150">
      <div className="bg-[#0B1120] border border-slate-800 rounded-2xl w-full max-w-5xl h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Modal Top Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between gap-4 bg-[#090E1A]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white font-display">
                PAMHA Developer Documentation
              </h2>
              <div className="text-xs font-mono text-slate-400">
                Specification v1.4 · OpenAPI 3.1
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            aria-label="Close Documentation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Sidebar + Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 flex-1 overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-800">
          
          {/* Docs Navigation Sidebar */}
          <div className="md:col-span-4 p-4 bg-[#090E1A] flex flex-col gap-3 overflow-y-auto">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search documentation..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-md bg-slate-900 border border-slate-800 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            <div className="space-y-1 mt-1">
              {filteredSections.map((sec) => {
                const Icon = sec.icon;
                const isSelected = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    onClick={() => setActiveSection(sec.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-2.5 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 text-white font-semibold'
                        : 'text-slate-400 hover:text-white hover:bg-slate-850'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{sec.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Docs Content Viewer */}
          <div className="md:col-span-8 p-6 sm:p-8 overflow-y-auto bg-[#0B1120] text-slate-300 space-y-6">
            
            {activeSection === 'quickstart' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                <div>
                  <h3 className="text-xl font-display font-bold text-white mb-2">
                    Quickstart: Integrate PAMHA in 5 Minutes
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    The core repository provides versioned HTTP contracts and WSGI composition adapters; it does not publish a hosted SDK or managed developer-key service. Use the provider-issued bearer-token contract below and validate it against the deployed service OpenAPI.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-mono font-semibold text-slate-200">
                    Step 1: Install the SDK
                  </div>
                  <div className="relative">
                    <pre className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400">
                      npm install @peptok/pamha-sdk
                    </pre>
                    <button
                      onClick={() => handleCopy('npm', 'npm install @peptok/pamha-sdk')}
                      className="absolute top-2.5 right-2.5 p-1 rounded bg-slate-800 text-slate-300 hover:text-white text-[11px] font-mono flex items-center gap-1 cursor-pointer"
                    >
                      {copiedKey === 'npm' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-mono font-semibold text-slate-200">
                    Step 2: Initialize Client & Execute Dialogue Call
                  </div>
                  <div className="relative">
                    <pre className="p-4 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed">
{`import { PamhaClient } from '@peptok/pamha-sdk';

const pamha = new PamhaClient({
  apiKey: process.env.PAMHA_API_KEY,
  tenantId: 'your_org_tenant_id'
});

// Stream or await multi-turn dialogue with continuous safety intercept
const response = await pamha.converse.create({
  sessionId: 'sess_123',
  messages: [{ role: 'user', content: 'I am overwhelmed by deadlines.' }],
  orientation: 'cbt_reflective'
});

console.log(response.content);`}
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'authentication' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                <div>
                  <h3 className="text-xl font-display font-bold text-white mb-2">
                    Authentication & API Credentials
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    PAMHA uses provider-issued OIDC bearer authentication. Tenant identity comes from the verified token principal; do not treat a body or header-supplied tenant identifier as identity.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono space-y-2">
                  <div className="text-indigo-400 font-semibold">REQUIRED HEADERS:</div>
                  <div className="text-slate-300"><span className="text-white">Authorization:</span> Bearer &lt;YOUR_API_KEY&gt;</div>
                  <div className="text-slate-300"><span className="text-white">X-PAMHA-Tenant-ID:</span> &lt;YOUR_ORGANISATION_TENANT_ID&gt;</div>
                  <div className="text-slate-300"><span className="text-white">Content-Type:</span> application/json</div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  Never commit API keys into frontend repositories. Client mobile applications should authenticate through your backend server, or utilize short-lived ephemeral session grants issued via the PAMHA Session Broker.
                </p>
              </div>
            )}

            {activeSection === 'tenancy' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                <div>
                  <h3 className="text-xl font-display font-bold text-white mb-2">
                    Tenant Architecture & Isolation
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Each organization provisioned on PAMHA receives a dedicated cryptographic partition. This guarantees that:
                  </p>
                </div>

                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">•</span>
                    <span>No conversational embeddings or qualitative reflections are shared between tenants.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">•</span>
                    <span>Each tenant can configure custom safety escalation webhooks and local emergency resources.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">•</span>
                    <span>Optional customer-managed encryption keys (CMEK) can be backed by AWS KMS, GCP KMS, or Azure Key Vault.</span>
                  </li>
                </ul>
              </div>
            )}

            {activeSection === 'converse-api' && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <h3 className="text-xl font-display font-bold text-white">PAMHA-Converse API</h3>
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs font-mono text-emerald-400">
                  POST /v1/converse/messages
                </div>
                <p className="text-xs text-slate-300">
                  Conversation is an integration boundary. Generation, safety assessment, consent verification, and escalation routing require separately configured host services.
                </p>
                <pre className="p-3 bg-slate-950 rounded border border-slate-800 text-[11px] font-mono text-slate-300">
{JSON.stringify(PAMHA_MODULES.find(m => m.id === 'converse')?.sampleResponse, null, 2)}
                </pre>
              </div>
            )}

            {activeSection === 'score-api' && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <h3 className="text-xl font-display font-bold text-white">PAMHA-Score API</h3>
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs font-mono text-emerald-400">
                  POST /v1/score/calculate
                </div>
                <p className="text-xs text-slate-300">
                  Calculates longitudinal mental-wellbeing scores across 4 key dimensions: Resilience, Affective Balance, Energy, and Cognitive Clarity.
                </p>
                <pre className="p-3 bg-slate-950 rounded border border-slate-800 text-[11px] font-mono text-slate-300">
{JSON.stringify(PAMHA_MODULES.find(m => m.id === 'score')?.sampleResponse, null, 2)}
                </pre>
              </div>
            )}

            {activeSection === 'safety-api' && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <h3 className="text-xl font-display font-bold text-white">PAMHA-Safety API</h3>
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs font-mono text-emerald-400">
                  POST /v1/safety/evaluate
                </div>
                <p className="text-xs text-slate-300">
                  External safety decisions gate risk routes. PAMHA does not ship a standalone crisis detector or infer emergency outcomes.
                </p>
                <pre className="p-3 bg-slate-950 rounded border border-slate-800 text-[11px] font-mono text-slate-300">
{JSON.stringify(PAMHA_MODULES.find(m => m.id === 'safety')?.sampleResponse, null, 2)}
                </pre>
              </div>
            )}

            {activeSection === 'verify-api' && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <h3 className="text-xl font-display font-bold text-white">PAMHA-Verify API</h3>
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs font-mono text-emerald-400">
                  POST /v1/verify/credential
                </div>
                <p className="text-xs text-slate-300">
                  Queries national statutory medical and counseling registries (GMC, HCPC, BACP, state boards) to verify license validity and good standing.
                </p>
                <pre className="p-3 bg-slate-950 rounded border border-slate-800 text-[11px] font-mono text-slate-300">
{JSON.stringify(PAMHA_MODULES.find(m => m.id === 'verify')?.sampleResponse, null, 2)}
                </pre>
              </div>
            )}

            {activeSection === 'errors' && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <h3 className="text-xl font-display font-bold text-white">Standardized Error Handling</h3>
                <p className="text-xs text-slate-300">
                  All PAMHA API endpoints return RFC-7807 compliant Problem Details JSON objects.
                </p>
                <div className="p-3 rounded bg-slate-950 border border-slate-800 text-[11px] font-mono space-y-1">
                  <div>400: <span className="text-slate-200">Bad Request (Invalid payload schema)</span></div>
                  <div>401: <span className="text-slate-200">Unauthorized (Invalid API key or expired token)</span></div>
                  <div>403: <span className="text-slate-200">Forbidden (Tenant scope mismatch or consent missing)</span></div>
                  <div>429: <span className="text-slate-200">Too Many Requests (Rate limit exceeded)</span></div>
                  <div>503: <span className="text-slate-200">Service Unavailable (Enclave failover active)</span></div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};

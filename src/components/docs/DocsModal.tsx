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
    { id: 'core-status', title: 'Core Status & Availability', icon: AlertCircle },
    { id: 'foundation-model', title: 'Foundation Model R&D', icon: Layers },
    { id: 'quickstart', title: 'Quickstart Guide', icon: Terminal },
    { id: 'authentication', title: 'Authentication & Security', icon: Key },
    { id: 'tenancy', title: 'Tenant Isolation', icon: Layers },
    { id: 'converse-api', title: 'Conversation Boundary', icon: BookOpen },
    { id: 'score-api', title: 'PAMHA-Score API', icon: BookOpen },
    { id: 'insights-api', title: 'PAMHA-Insights API', icon: BookOpen },
    { id: 'recommendations-api', title: 'Recommendations & Adapt', icon: BookOpen },
    { id: 'safety-api', title: 'Risk and Safety Boundary', icon: ShieldCheck },
    { id: 'verify-api', title: 'PAMHA-Verify API', icon: BookOpen },
    { id: 'webhooks', title: 'Escalation & Webhooks', icon: Webhook },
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
                API design preview · Local reference services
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
            {activeSection === 'core-status' && (
              <div className="space-y-5 animate-in fade-in duration-150">
                <div>
                  <h3 className="text-xl font-display font-bold text-white mb-2">
                    PAMHA-Core Status & Service Availability
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Core contains development infrastructure, local reference APIs, and provider integration boundaries. A route, SDK, catalog entry, or passing test does not mean a hosted service is available, production-ready, or clinically validated.
                  </p>
                </div>

                <div className="grid gap-3">
                  <div className="p-4 rounded-lg bg-slate-900 border border-slate-800">
                    <h4 className="text-sm font-semibold text-white mb-1">Existing technical foundations</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      From-scratch Transformer architecture and training tooling, governed corpus-preparation workflows, model-registry and inference contracts, and versioned service APIs exist in the repository. No approved training corpus or trained PAMHA model release is established.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-900 border border-slate-800">
                    <h4 className="text-sm font-semibold text-white mb-1">Implemented but provisional</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Recommendations, including a tested local four-pillar PAMHA-Adapt coordinator, plus deterministic Score and Insights prototypes are development references. They are not hosted services or validated clinical capabilities.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-900 border border-slate-800">
                    <h4 className="text-sm font-semibold text-white mb-1">Integration boundaries and unimplemented products</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Risk Intelligence consumes a current external assessment; it does not detect crises. The guarded Knowledge conversation route depends on host-provided generation, safety, consent, and routing. PAMHA-Memory, PAMHA-Safety, the broader platform-wide PAMHA-Adapt product, and PAMHA-Converse are not implemented as standalone products.
                    </p>
                  </div>
                </div>

                <p className="text-xs text-amber-300 leading-relaxed">
                  PAMHA has no generally available hosted API, public credentials, or runnable hosted sandbox. Integration examples describe contracts for a separately configured deployment.
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Core also contains draft commercial, subscription, usage, invoicing, and payment-event interfaces. No live pricing offer or payment service is established; provider configuration, tenant onboarding, and credential lifecycle remain outstanding.
                </p>
              </div>
            )}

            {activeSection === 'foundation-model' && (
              <div className="space-y-5 animate-in fade-in duration-150">
                <div>
                  <h3 className="text-xl font-display font-bold text-white mb-2">
                    From-Scratch Foundation-Model R&amp;D
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    PAMHA is developing its own foundation model from random initialization rather than presenting a fine-tuned third-party model as PAMHA. Conversation is one intended downstream capability, not the definition of the platform.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 space-y-2">
                  <h4 className="text-sm font-semibold text-white">What exists</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Core includes a decoder-only causal Transformer, tokenizer and corpus-governance tooling, generic training and evaluation mechanics, checkpoint management, and a synchronous inference reference API.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-amber-950/30 border border-amber-800/60 space-y-2">
                  <h4 className="text-sm font-semibold text-amber-200">What is not established</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    The repository does not establish an approved prepared training corpus, an approved trained tokenizer, trained PAMHA weights, or an independently evaluated model release. The <code>/v1/generations</code> route is an inference integration surface, not evidence that a PAMHA model has been trained or deployed.
                  </p>
                </div>
              </div>
            )}

            {activeSection === 'quickstart' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                <div>
                  <h3 className="text-xl font-display font-bold text-white mb-2">
                    Integration Preview: Calling a Configured Deployment
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Core provides versioned HTTP contracts and WSGI composition adapters, not a hosted quickstart service. The example below applies only after an operator deploys and configures the gateway, identity provider, and required services.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-mono font-semibold text-slate-200">
                    Step 1: Obtain a provider-issued access token
                  </div>
                  <div className="relative">
                    <pre className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400">
                      Use a token issued by the deployment's trusted OIDC provider.
                    </pre>
                    <button
                      onClick={() => handleCopy('oidc', 'Use a provider-issued bearer access token')}
                      className="absolute top-2.5 right-2.5 p-1 rounded bg-slate-800 text-slate-300 hover:text-white text-[11px] font-mono flex items-center gap-1 cursor-pointer"
                    >
                      {copiedKey === 'oidc' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-mono font-semibold text-slate-200">
                    Step 2: Call a deployed discovery or service route
                  </div>
                  <div className="relative">
                    <pre className="p-4 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed">
{`# Illustrative only: replace with an independently deployed PAMHA gateway.
curl https://YOUR_DEPLOYMENT_HOST/v1/capabilities \\
  -H "Authorization: Bearer <deployment-issued-token>" \\
  -H "X-PAMHA-API-Version: v1"`}
                    </pre>
                  </div>
                  <p className="text-[11px] text-amber-300">
PAMHA does not currently provide a hosted public endpoint or issue API credentials.
                  </p>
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
                    Protected Core services use an operator-configured authenticator and derive tenant identity from its verified principal. Core includes an AWS Cognito adapter and an extension boundary for other trusted providers; PAMHA does not issue public API credentials.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono space-y-2">
                  <div className="text-indigo-400 font-semibold">REQUIRED HEADERS:</div>
                  <div className="text-slate-300"><span className="text-white">Authorization:</span> Bearer &lt;deployment-issued token&gt;</div>
                  <div className="text-slate-300"><span className="text-white">Content-Type:</span> application/json</div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  Authentication describes an integration boundary, not a currently available PAMHA credential service. A deployment operator must configure trusted identity and authorization; never commit access tokens into frontend repositories.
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
                    Tenant-scoped operations are designed to derive identity from a verified principal. A production deployment must implement and verify controls such as:
                  </p>
                </div>

                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">•</span>
                    <span>Tenant-scoped queries, storage, consent, and deletion policies.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">•</span>
                    <span>Custom safety webhooks and local emergency-resource routing are future integration work, not available PAMHA services.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">•</span>
                    <span>Encryption key management, including any customer-managed key option, must be designed and implemented for a future deployment.</span>
                  </li>
                </ul>
              </div>
            )}

            {activeSection === 'converse-api' && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <h3 className="text-xl font-display font-bold text-white">Conversation Boundary</h3>
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs font-mono text-emerald-400">
                  POST /v1/knowledge/conversations
                </div>
                <p className="text-xs text-slate-300">
                  This is a guarded, stateless text integration route in Knowledge, not a deployed PAMHA-Converse product. It requires caller-provided history plus configured host consent verification, an external generator and safety assessor, and a host-owned escalation route. It does not process audio or detect crises.
                </p>
                <p className="text-xs text-amber-300">
                  No generated-response example is shown because the response depends on separately configured providers; this route does not demonstrate a trained PAMHA model.
                </p>
              </div>
            )}

            {activeSection === 'score-api' && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <h3 className="text-xl font-display font-bold text-white">PAMHA-Score API</h3>
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs font-mono text-emerald-400">
                  POST /v1/scores/calculate
                </div>
                <p className="text-xs text-slate-300">
                  Calculates provisional deterministic scores from explicitly authorized direct-report indicators. The result is not clinically validated.
                </p>
                <p className="text-xs text-slate-400">
                  This API does not infer self-report values from raw text. Do not use prototype scores for diagnosis, eligibility, or other consequential decisions.
                </p>
              </div>
            )}

            {activeSection === 'insights-api' && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <h3 className="text-xl font-display font-bold text-white">PAMHA-Insights API</h3>
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs font-mono text-emerald-400">
                  POST /v1/insights/generate
                </div>
                <p className="text-xs text-slate-300">
                  The provisional reference engine creates descriptive reports from authorized structured observations and caller-supplied topic tags. It does not establish clinical conclusions or interpret raw journal text through the base route.
                </p>
                <p className="text-xs text-slate-300">
                  Optional journal analysis requires separate consent and a configured, pinned external model provider. Reports are returned to the caller rather than persisted by Insights.
                </p>
              </div>
            )}

            {activeSection === 'recommendations-api' && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <h3 className="text-xl font-display font-bold text-white">Recommendations &amp; PAMHA-Adapt Reference</h3>
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs font-mono text-emerald-400">
                  POST /v1/recommendations/generate
                </div>
                <p className="text-xs text-slate-300">
                  Core contains a tested local reference coordinator spanning four independent pillars: Content, Coping Tools, Professional Help, and Support Groups. It aggregates authorized context, applies eligibility and Safety restrictions, ranks candidates heuristically, and supports preferences and feedback.
                </p>
                <p className="text-xs text-slate-300">
                  Generation requires purpose-specific recommendation consent and a current affirmative decision from an injected Safety provider. Ranking is not a calibrated probability or evidence of clinical effectiveness; missing providers fail closed.
                </p>
                <p className="text-xs text-amber-300">
                  This coordinator is a development reference, not a hosted or generally available service. The broader platform-wide PAMHA-Adapt product remains unimplemented; local SQLite, catalogs, and provider interfaces require deployment work and do not imply live integrations.
                </p>
              </div>
            )}

            {activeSection === 'safety-api' && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <h3 className="text-xl font-display font-bold text-white">Risk and Safety Boundary</h3>
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs font-mono text-emerald-400">
                  POST /v1/engines/risk_intelligence/assessments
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
                  POST /v1/verifications
                </div>
                <p className="text-xs text-slate-300">
                  The reference API routes claims to configured verification providers and returns reviewable outcomes. A provider may be unavailable or unable to verify; no provider is bundled, and verification does not guarantee suitability or final professional approval.
                </p>
              </div>
            )}

            {activeSection === 'webhooks' && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <h3 className="text-xl font-display font-bold text-white">Escalation &amp; Event Delivery</h3>
                <p className="text-xs text-slate-300">
                  PAMHA-Core does not provide a hosted webhook bus or general alert-delivery service. Risk and recommendation integrations can call an injected host-owned escalation router when an external assessor directs escalation.
                </p>
                <p className="text-xs text-slate-300">
                  A routing receipt is not confirmation that a person acknowledged or acted on an alert. The host organization remains responsible for jurisdiction-appropriate workflows, staffing, retries, monitoring, and incident response.
                </p>
              </div>
            )}

            {activeSection === 'errors' && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <h3 className="text-xl font-display font-bold text-white">Standardized Error Handling</h3>
                <p className="text-xs text-slate-300">
                  Discovery routes use the gateway error envelope. Legacy and downstream routes preserve their own contracts; use the configured per-service OpenAPI and test deployed errors.
                </p>
                <div className="p-3 rounded bg-slate-950 border border-slate-800 text-[11px] font-mono space-y-1">
                  <div>400: <span className="text-slate-200">Invalid contract or request fields</span></div>
                  <div>401: <span className="text-slate-200">Invalid or unavailable bearer authentication</span></div>
                  <div>403: <span className="text-slate-200">Tenant, scope, consent, or role denied</span></div>
                  <div>404: <span className="text-slate-200">Route or resource not found</span></div>
                  <div>503: <span className="text-slate-200">Required provider, model, or consent service unavailable</span></div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};

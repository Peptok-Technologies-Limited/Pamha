import React, { useState } from 'react';
import { PageId, EnterpriseEnquiryData } from '../../types/pamha';
import { validateEnterpriseEnquiry } from '../../utils/validation';
import { 
  Building2, 
  ShieldCheck, 
  Server, 
  Scale, 
  Cpu, 
  Key, 
  Lock, 
  CheckCircle2, 
  ArrowRight,
  Send,
  AlertCircle
} from 'lucide-react';

interface EnterpriseViewProps {
  onNavigate: (page: PageId) => void;
}

export const EnterpriseView: React.FC<EnterpriseViewProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState<EnterpriseEnquiryData>({
    organizationName: '',
    contactPerson: '',
    workEmail: '',
    organizationType: '',
    country: '',
    intendedUseCase: '',
    expectedIntegrationRequirements: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const organizationTypes = [
    'Digital Mental-Health Platform',
    'Healthcare System / Hospital Network',
    'Therapy Marketplace / Clinic Network',
    'Employee Wellbeing / EAP Provider',
    'Health Insurer / Insurtech',
    'Academic / Clinical Research Institution',
    'Enterprise Technology Integrator'
  ];

  const useCases = [
    'Conversational infrastructure with external safety and consent providers',
    'Longitudinal Wellbeing Scoring (PAMHA-Score + Insights)',
    'Therapist Statutory Verification (PAMHA-Verify)',
    'Full-Stack Modular Infrastructure Deployment',
    'Dedicated VPC / Private Cloud Enclave',
    'Custom Foundation Model Collaboration (PAMHA-Core)'
  ];

  const integrationRequirements = [
    'Standard Multi-Tenant Cloud API',
    'Dedicated Private VPC (AWS / GCP / Azure)',
    'On-Premise Isolated Healthcare Enclave',
    'Contractual privacy and deployment review'
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const result = validateEnterpriseEnquiry(formData);

    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/enterprise-enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          website: honeypot
        })
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok || !payload.ok) {
        if (payload.errors && Object.keys(payload.errors).length > 0) {
          setErrors(payload.errors);
        }
        setSubmitError(
          payload.error || 'Unable to send your enterprise enquiry right now. Please try again.'
        );
        return;
      }

      setSubmittedRef(payload.referenceId || 'PAMHA-ENT-SENT');
    } catch {
      setSubmitError('Network error while sending your enterprise enquiry. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-12 bg-[#070B14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs font-mono font-medium text-indigo-400 mb-2">
            Future Integration & Development Partnerships
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight text-balance">
            Discuss PAMHA's future enterprise integration
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed text-balance">
            PAMHA is under development. We welcome healthcare organisations, NHS teams, NGOs, research institutions, and technology partners to discuss potential integrations and help shape development and validation.
          </p>
        </div>

        {/* 4 Enterprise Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          <div className="p-6 rounded-xl bg-[#0B1120] border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-950/60 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Server className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-white">Deployment Models</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Our architecture is being designed for flexible deployment. Dedicated environments and managed hosting are future options, not currently available services.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#0B1120] border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-950/60 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-white">Governance &amp; Validation</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Discuss privacy, security, and validation needs with the team. No certification, BAA programme, or customer-managed key service is represented as currently established.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#0B1120] border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-950/60 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Scale className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-white">Proposed Commercial Model</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Indicative pricing is available for discussion only. Commercial plans and usage-based licensing remain subject to confirmation before launch.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#0B1120] border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-950/60 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Key className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-white">Platform-Neutral Design</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              PAMHA is being designed as infrastructure that can integrate with existing products rather than replace their user experience.
            </p>
          </div>
        </div>

        {/* Enterprise Enquiry Form Section */}
        <div className="p-8 sm:p-12 rounded-2xl bg-[#0B1120] border border-slate-800 shadow-2xl mb-16">
          
          <div className="max-w-2xl mb-8">
            <div className="text-xs font-mono text-indigo-400 uppercase font-semibold mb-1">
              DEVELOPMENT &amp; INTEGRATION CONVERSATION
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
              Discuss a future integration
            </h2>
            <p className="text-sm text-slate-300 mt-2">
              Tell us about your organisation, users, and technical or research goals. An enquiry is an exploratory conversation, not an order for a live PAMHA service.
            </p>
          </div>

          {submittedRef ? (
            <div className="p-8 rounded-xl bg-slate-900/90 border border-emerald-500/40 text-center space-y-4 animate-in fade-in duration-200">
              <div className="w-14 h-14 rounded-full bg-emerald-950 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-display font-bold text-white">
                Enterprise Enquiry Sent
              </h3>
              <p className="text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
                Thank you for your interest in PAMHA. Your enterprise enquiry has been sent to our solutions architecture team for review.
              </p>
              <div className="inline-block p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-indigo-300">
                Tracking Reference: <span className="font-bold text-white">{submittedRef}</span>
              </div>
              <div className="pt-4">
                <button
                  onClick={() => {
                    setSubmittedRef(null);
                    setSubmitError(null);
                    setFormData({
                      organizationName: '',
                      contactPerson: '',
                      workEmail: '',
                      organizationType: '',
                      country: '',
                      intendedUseCase: '',
                      expectedIntegrationRequirements: '',
                      message: ''
                    });
                  }}
                  className="px-5 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-md transition-colors cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Hidden honeypot field for spam mitigation */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="enterprise-website">Website</label>
                <input
                  type="text"
                  id="enterprise-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="p-4 rounded-lg bg-rose-950/50 border border-rose-500/40 flex items-start gap-3 text-xs sm:text-sm text-rose-200"
                >
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Organization Name */}
                <div>
                  <label htmlFor="organizationName" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                    Organisation Name *
                  </label>
                  <input
                    type="text"
                    id="organizationName"
                    name="organizationName"
                    value={formData.organizationName}
                    onChange={handleChange}
                    placeholder="e.g. Apex Health Technologies"
                    className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                      errors.organizationName ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                    }`}
                  />
                  {errors.organizationName && (
                    <p className="text-xs text-rose-400 mt-1 font-mono">{errors.organizationName}</p>
                  )}
                </div>

                {/* Contact Person */}
                <div>
                  <label htmlFor="contactPerson" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                    Contact Person Name *
                  </label>
                  <input
                    type="text"
                    id="contactPerson"
                    name="contactPerson"
                    value={formData.contactPerson}
                    onChange={handleChange}
                    placeholder="e.g. Dr. Eleanor Vance"
                    className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                      errors.contactPerson ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                    }`}
                  />
                  {errors.contactPerson && (
                    <p className="text-xs text-rose-400 mt-1 font-mono">{errors.contactPerson}</p>
                  )}
                </div>

                {/* Work Email */}
                <div>
                  <label htmlFor="workEmail" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                    Corporate Work Email *
                  </label>
                  <input
                    type="email"
                    id="workEmail"
                    name="workEmail"
                    value={formData.workEmail}
                    onChange={handleChange}
                    placeholder="e.g. e.vance@apexhealth.com"
                    className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                      errors.workEmail ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                    }`}
                  />
                  {errors.workEmail && (
                    <p className="text-xs text-rose-400 mt-1 font-mono">{errors.workEmail}</p>
                  )}
                </div>

                {/* Country */}
                <div>
                  <label htmlFor="country" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                    Country / Primary Jurisdiction *
                  </label>
                  <input
                    type="text"
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    placeholder="e.g. United Kingdom, Germany, United States"
                    className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                      errors.country ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                    }`}
                  />
                  {errors.country && (
                    <p className="text-xs text-rose-400 mt-1 font-mono">{errors.country}</p>
                  )}
                </div>

                {/* Organisation Type */}
                <div>
                  <label htmlFor="organizationType" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                    Organisation Type *
                  </label>
                  <select
                    id="organizationType"
                    name="organizationType"
                    value={formData.organizationType}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white focus:outline-none transition-colors ${
                      errors.organizationType ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                    }`}
                  >
                    <option value="">Select organisation category...</option>
                    {organizationTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  {errors.organizationType && (
                    <p className="text-xs text-rose-400 mt-1 font-mono">{errors.organizationType}</p>
                  )}
                </div>

                {/* Intended Use Case */}
                <div>
                  <label htmlFor="intendedUseCase" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                    Primary Intended Use Case *
                  </label>
                  <select
                    id="intendedUseCase"
                    name="intendedUseCase"
                    value={formData.intendedUseCase}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white focus:outline-none transition-colors ${
                      errors.intendedUseCase ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                    }`}
                  >
                    <option value="">Select intended focus...</option>
                    {useCases.map((u) => (
                      <option key={u} value={u}>{u}</option>
                    ))}
                  </select>
                  {errors.intendedUseCase && (
                    <p className="text-xs text-rose-400 mt-1 font-mono">{errors.intendedUseCase}</p>
                  )}
                </div>

              </div>

              {/* Expected Integration Requirements */}
              <div>
                <label htmlFor="expectedIntegrationRequirements" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                  Expected Deployment Environment *
                </label>
                <select
                  id="expectedIntegrationRequirements"
                  name="expectedIntegrationRequirements"
                  value={formData.expectedIntegrationRequirements}
                  onChange={handleChange}
                  className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white focus:outline-none transition-colors ${
                    errors.expectedIntegrationRequirements ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                  }`}
                >
                  <option value="">Select target infrastructure...</option>
                  {integrationRequirements.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
                {errors.expectedIntegrationRequirements && (
                  <p className="text-xs text-rose-400 mt-1 font-mono">{errors.expectedIntegrationRequirements}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                  Project Scope & Technical Details *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your current application architecture, estimated user concurrency, compliance constraints, and target timeline..."
                  className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                    errors.message ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                  }`}
                />
                {errors.message && (
                  <p className="text-xs text-rose-400 mt-1 font-mono">{errors.message}</p>
                )}
              </div>

              {/* Privacy Notice & Submit */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-slate-400 max-w-md leading-relaxed">
                  By submitting this form, you acknowledge that confidential enterprise enquiries are handled under strict NDA protocols by Peptok Technologies Limited.
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm disabled:opacity-50 shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Transmitting...' : 'Submit Enterprise Enquiry'}</span>
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};

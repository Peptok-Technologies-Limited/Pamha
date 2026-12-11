import React, { useState } from 'react';
import { PageId, ContactFormData } from '../../types/pamha';
import { validateContactForm } from '../../utils/validation';
import { 
  Mail, 
  Send, 
  CheckCircle2, 
  Building2, 
  Clock, 
  ShieldCheck, 
  MessageSquare,
  HelpCircle,
  FileCheck2,
  AlertCircle
} from 'lucide-react';

interface ContactViewProps {
  onNavigate: (page: PageId) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    workEmail: '',
    organization: '',
    inquiryType: 'early_access',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const inquiryTypes = [
    { id: 'general', label: 'General Corporate Enquiry' },
    { id: 'enterprise', label: 'Future Enterprise Integration' },
    { id: 'developers', label: 'Developer Architecture & Early Integration' },
    { id: 'licensing', label: 'Proposed Licensing Discussion' },
    { id: 'early_access', label: 'Early Access Waitlist' },
    { id: 'partnership', label: 'Development Partnership' },
    { id: 'research', label: 'Research & Validation Partnership' },
    { id: 'media', label: 'Media, Press & Analyst Relations' }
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
    const result = validateContactForm(formData);

    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact-enquiry', {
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
          payload.error || 'Unable to send your message right now. Please try again.'
        );
        return;
      }

      setSubmittedRef(payload.referenceId || 'PAMHA-MSG-SENT');
    } catch {
      setSubmitError('Network error while sending your message. Please check your connection and try again.');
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
            Direct Communications & Support
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight text-balance">
            Contact the PAMHA Team
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed text-balance">
            Join the early-access waitlist, explore a development or research partnership, or contact the team about future integration opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7 bg-[#0B1120] border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            
            <h2 className="text-xl font-display font-bold text-white mb-2">
              Send a Direct Message
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Share your interests and intended use. The team will review your enquiry and follow up when appropriate.
            </p>

            {submittedRef ? (
              <div className="p-8 rounded-xl bg-slate-900 border border-emerald-500/40 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-950 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-bold text-white">
                  Message Sent
                </h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                  Thank you for contacting Peptok Technologies Limited. Your message has been sent and will be reviewed by our designated department team.
                </p>
                <div className="inline-block p-2.5 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-indigo-300">
                  Reference: <span className="text-white font-bold">{submittedRef}</span>
                </div>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setSubmittedRef(null);
                      setSubmitError(null);
                      setFormData({
                        fullName: '',
                        workEmail: '',
                        organization: '',
                        inquiryType: 'general',
                        subject: '',
                        message: ''
                      });
                    }}
                    className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 rounded-md transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Hidden honeypot field for spam mitigation */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    type="text"
                    id="contact-website"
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
                
                {/* Full Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Marcus Vance"
                      className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                        errors.fullName ? 'border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                      }`}
                    />
                    {errors.fullName && <p className="text-xs text-rose-400 mt-1 font-mono">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label htmlFor="workEmail" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                      Corporate Email *
                    </label>
                    <input
                      type="email"
                      id="workEmail"
                      name="workEmail"
                      value={formData.workEmail}
                      onChange={handleChange}
                      placeholder="e.g. marcus@organization.com"
                      className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                        errors.workEmail ? 'border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                      }`}
                    />
                    {errors.workEmail && <p className="text-xs text-rose-400 mt-1 font-mono">{errors.workEmail}</p>}
                  </div>
                </div>

                {/* Organization & Inquiry Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="organization" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                      Organisation *
                    </label>
                    <input
                      type="text"
                      id="organization"
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                      placeholder="e.g. MindBridge Health"
                      className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                        errors.organization ? 'border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                      }`}
                    />
                    {errors.organization && <p className="text-xs text-rose-400 mt-1 font-mono">{errors.organization}</p>}
                  </div>

                  <div>
                    <label htmlFor="inquiryType" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                      Inquiry Department *
                    </label>
                    <select
                      id="inquiryType"
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-800 text-sm text-white focus:border-indigo-500 focus:outline-none transition-colors"
                    >
                      {inquiryTypes.map(t => (
                        <option key={t.id} value={t.id}>{t.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                    Subject Line *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Brief summary of your inquiry..."
                    className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                      errors.subject ? 'border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                    }`}
                  />
                  {errors.subject && <p className="text-xs text-rose-400 mt-1 font-mono">{errors.subject}</p>}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                    Message Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Provide relevant context regarding your timeline, current software environment, or specific research objectives..."
                    className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                      errors.message ? 'border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                    }`}
                  />
                  {errors.message && <p className="text-xs text-rose-400 mt-1 font-mono">{errors.message}</p>}
                </div>

                {/* Submit Button */}
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-mono">
                    Encrypted submission under TLS 1.3
                  </span>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 rounded-md transition-colors flex items-center gap-2 cursor-pointer shadow-sm disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </div>

              </form>
            )}

          </div>

          {/* Right Column: Routing & Corporate Provenance */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 rounded-2xl bg-[#0B1120] border border-slate-800 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 uppercase font-semibold">
                <Building2 className="w-4 h-4" />
                <span>CORPORATE ENTITY</span>
              </div>
              <h3 className="text-base font-semibold text-white">
                Peptok Technologies Limited
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                PAMHA is developed, maintained, and commercially licensed by Peptok Technologies Limited. All intellectual property, model weights, and infrastructure patents are proprietary assets of Peptok Technologies Limited.
              </p>
              <div className="pt-2 border-t border-slate-800 text-xs font-mono text-slate-400 space-y-1">
                <div>Jurisdiction: United Kingdom & International</div>
                <div>Entity Type: Private Limited Company</div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#0B1120] border border-slate-800 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase font-semibold">
                <Clock className="w-4 h-4" />
                <span>RESPONSE SLA</span>
              </div>
              <h3 className="text-base font-semibold text-white">
                Technical & Commercial Turnaround
              </h3>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-mono">•</span>
                  <span><strong>Enterprise & Licensing:</strong> 1 business day priority response</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-mono">•</span>
                  <span><strong>Developer Integration:</strong> 24–48 hours developer support</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-mono">•</span>
                  <span><strong>Research & Clinical Review:</strong> Weekly review committee</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-[#0B1120] border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400 uppercase font-semibold">
                <ShieldCheck className="w-4 h-4 text-indigo-400" />
                <span>EMERGENCY NOTICE</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                If you or someone you know is experiencing an immediate psychological crisis or emergency, please contact your local emergency services (e.g. 999/111 in the UK, 988 in the US) or a certified crisis hotline. PAMHA does not provide emergency crisis intervention.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

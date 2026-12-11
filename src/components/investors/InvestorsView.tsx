import React, { useState, useRef } from 'react';
import { PageId, InvestorEnquiryData } from '../../types/pamha';
import { validateInvestorEnquiry } from '../../utils/validation';
import {
  ArrowRight,
  Building2,
  Cpu,
  Users,
  ShieldCheck,
  Rocket,
  CheckCircle2,
  Send,
  Layers,
  Scale,
  AlertCircle
} from 'lucide-react';

interface InvestorsViewProps {
  onNavigate: (page: PageId) => void;
}

export const InvestorsView: React.FC<InvestorsViewProps> = ({ onNavigate }) => {
  const formSectionRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<InvestorEnquiryData>({
    investorName: '',
    workEmail: '',
    firmOrOrganization: '',
    investorType: '',
    jurisdiction: '',
    indicativeInterest: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const investorTypes = [
    'Angel Investor / Syndicate',
    'Venture Capital / Pre-Seed Fund',
    'Family Office',
    'Corporate / Strategic Healthcare Investor',
    'Impact & Mental-Health Focus Fund',
    'Institutional Investor'
  ];

  const ticketRanges = [
    '£10,000 – £25,000',
    '£25,000 – £50,000',
    '£50,000 – £150,000',
    '£150,000 – £300,000',
    '£300,000 – £500,000 (Lead / Co-Lead)',
    'Exploratory / Undisclosed'
  ];

  const scrollToEnquiryForm = () => {
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 350);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const result = validateInvestorEnquiry(formData);

    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/investor-enquiry', {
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
          payload.error || 'Unable to send your investor enquiry right now. Please try again.'
        );
        return;
      }

      setSubmittedRef(payload.referenceId || 'PAMHA-INV-LOGGED');
    } catch {
      setSubmitError('Network error while sending your enquiry. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const useOfFunds = [
    {
      index: '01',
      icon: Cpu,
      title: 'Development',
      subtitle: 'Platform & Foundational Model Engineering',
      description:
        'Advance engineering of Peptok’s mental-health social networking platform alongside continued R&D on PAMHA-Core—our domain-specific foundational AI model—and consent-governed memory modules.'
    },
    {
      index: '02',
      icon: ShieldCheck,
      title: 'Validation',
      subtitle: 'Safety Guardrails & Benchmark Evaluation',
      description:
        'Conduct structured safety boundary benchmarking, affective alignment testing, ethical oversight review, and statutory practitioner verification readiness across target jurisdictions.'
    },
    {
      index: '03',
      icon: Rocket,
      title: 'Initial Market Deployment',
      subtitle: 'Reference Rollout & Ecosystem Onboarding',
      description:
        'Execute the initial market launch of Peptok as our reference implementation and onboard early third-party digital wellbeing platforms onto PAMHA’s multi-tenant API infrastructure.'
    }
  ];

  return (
    <div className="py-12 bg-[#070B14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero / Fundraising Ambition Anchor */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

            {/* Left Column: Primary Thesis & CTA */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="inline-flex items-center flex-wrap gap-2 text-xs font-mono font-medium text-indigo-400">
                  <span>Investor Relations</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span>Peptok Technologies Limited</span>
                </div>

                <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-[1.1] text-balance">
                  Invest in Peptok
                </h1>

                <p className="text-xl sm:text-2xl font-display font-semibold text-indigo-300 leading-snug text-balance">
                  Building the future of connected mental well-being.
                </p>

                <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                  Peptok is seeking to raise £500,000 in pre-seed funding to accelerate the development, validation and initial market deployment of its mental-health social networking platform and proprietary intelligence technology, PAMHA (Peptok Adaptive Mental Health AI)—a domain-specific foundational AI model for mental wellbeing.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <button
                  onClick={scrollToEnquiryForm}
                  className="w-full sm:w-auto px-6 py-3.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 rounded-md transition-all shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 cursor-pointer group"
                >
                  <span>Connect with Our Team</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>

                <button
                  onClick={() => onNavigate('technology')}
                  className="w-full sm:w-auto px-6 py-3.5 text-sm font-semibold text-slate-200 bg-slate-900/80 hover:bg-slate-800/90 border border-slate-700/80 rounded-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Review PAMHA Technology</span>
                </button>
              </div>
            </div>

            {/* Right Column: Pre-Seed Raise Summary Card */}
            <div className="lg:col-span-5 p-8 rounded-2xl bg-[#0B1120] border border-indigo-500/30 flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <div
                className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <span className="text-xs font-mono text-indigo-400 uppercase tracking-wider font-semibold">
                    Our Fundraising Ambition
                  </span>
                  <span className="text-xs font-mono text-emerald-400">
                    Open for Discussions
                  </span>
                </div>

                <div>
                  <div className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight tabular-nums">
                    £500,000
                  </div>
                  <div className="text-sm font-mono text-indigo-300 mt-1.5">
                    Pre-Seed Funding
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-800/80 text-xs text-slate-300">
                  <div className="flex items-center justify-between py-1">
                    <span className="text-slate-400 font-mono">Issuing Entity</span>
                    <span className="text-white font-semibold">Peptok Technologies Limited</span>
                  </div>
                  <div className="flex items-center justify-between py-1 border-t border-slate-800/60">
                    <span className="text-slate-400 font-mono">Core Assets</span>
                    <span className="text-white font-semibold">Peptok Platform &amp; PAMHA AI</span>
                  </div>
                  <div className="flex items-center justify-between py-1 border-t border-slate-800/60">
                    <span className="text-slate-400 font-mono">Primary Focus</span>
                    <span className="text-white font-semibold">Development, Validation &amp; Launch</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-6 mt-6 border-t border-slate-800 text-[11px] text-slate-400 leading-relaxed">
                This page outlines Peptok’s current fundraising ambition for informational purposes and does not constitute a public prospectus or regulated financial solicitation.
              </div>
            </div>

          </div>
        </section>

        {/* Dual-Engine Architecture Thesis */}
        <section className="mb-20">
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-medium text-indigo-400 mb-2">
              Dual-Layer Value Proposition
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight text-balance">
              Connected mental-wellbeing platform backed by proprietary AI infrastructure
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              The pre-seed raise supports two reinforcing pillars owned by Peptok Technologies Limited: a dedicated mental-health social networking application and the platform-agnostic AI infrastructure designed to power the wider ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-7 rounded-2xl bg-[#0B1120] border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-indigo-950/70 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <Users className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-slate-400">Pillar 01 · Application Layer</span>
              </div>
              <h3 className="text-xl font-display font-bold text-white">
                Mental-Health Social Networking Platform
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Peptok’s connected mental-wellbeing platform creates safe, supportive spaces for individuals alongside verified professional pathways—serving as PAMHA’s live reference implementation and validating real-world engagement workflows.
              </p>
              <div className="pt-3 border-t border-slate-800/80 text-xs font-mono text-indigo-300">
                Direct Consumer &amp; Community Reach · Reference Implementation
              </div>
            </div>

            <div className="p-7 rounded-2xl bg-[#0B1120] border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-indigo-950/70 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-slate-400">Pillar 02 · Intelligence Infrastructure</span>
              </div>
              <h3 className="text-xl font-display font-bold text-white">
                PAMHA Foundational AI &amp; Backend Layer
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                An independent, commercially licensable Mental Health Backend Intelligence Layer—combining a domain-specific foundational AI model (PAMHA-Core) with operational APIs for conversational intelligence, scoring, insights, safety, and practitioner verification.
              </p>
              <div className="pt-3 border-t border-slate-800/80 text-xs font-mono text-indigo-300">
                B2B &amp; Enterprise API Licensing · Platform-Agnostic Architecture
              </div>
            </div>
          </div>
        </section>

        {/* Capital Allocation & Strategic Priorities */}
        <section className="mb-20">
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-medium text-indigo-400 mb-2">
              Strategic Deployment of Capital
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
              Three core priorities for the £500,000 pre-seed round
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {useOfFunds.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.index}
                  className="p-6 rounded-xl bg-[#0B1120] border border-slate-800 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-lg bg-indigo-950/60 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono text-slate-400">{item.index}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-display font-bold text-white">
                        {item.title}
                      </h3>
                      <div className="text-xs font-mono text-indigo-400 mt-0.5">
                        {item.subtitle}
                      </div>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Governance & Factual Integrity Note */}
        <section className="mb-20 p-6 sm:p-8 rounded-2xl bg-[#0B1120] border border-slate-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 uppercase font-semibold">
                <Scale className="w-4 h-4" />
                <span>Corporate Governance &amp; Responsible AI Posture</span>
              </div>
              <h3 className="text-lg font-display font-bold text-white">
                Built with strict clinical boundaries and transparent engineering milestones
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Peptok Technologies Limited maintains strict boundaries between operational intelligence services and active foundational model research. Neither Peptok nor PAMHA markets automated tools as a replacement for licensed mental-health professionals or emergency crisis care.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <button
                onClick={() => onNavigate('about')}
                className="px-4 py-2.5 text-xs font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-md transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <Building2 className="w-3.5 h-3.5 text-indigo-400" />
                <span>About Peptok Technologies</span>
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="px-4 py-2.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer inline-flex items-center justify-center gap-1"
              >
                <span>General Corporate Contact</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* Investor Relations Enquiry Form */}
        <section
          ref={formSectionRef}
          id="investor-enquiry"
          className="p-8 sm:p-12 rounded-2xl bg-[#0B1120] border border-slate-800 shadow-2xl"
        >
          <div className="max-w-2xl mb-8">
            <div className="text-xs font-mono text-indigo-400 uppercase font-semibold mb-1">
              Pre-Seed Investor Discussions
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
              Connect with Our Team
            </h2>
            <p className="text-sm text-slate-300 mt-2">
              Register your interest to request briefing materials, review technical architecture progress, and schedule an introductory conversation with the Peptok Technologies Limited leadership team.
            </p>
          </div>

          {submittedRef ? (
            <div className="p-8 rounded-xl bg-slate-900/90 border border-emerald-500/40 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-950 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-display font-bold text-white">
                Investor Inquiry Sent
              </h3>
              <p className="text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
                Thank you for connecting with Peptok Technologies Limited. Your pre-seed investor inquiry has been sent and will be reviewed directly by our executive team.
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
                      investorName: '',
                      workEmail: '',
                      firmOrOrganization: '',
                      investorType: '',
                      jurisdiction: '',
                      indicativeInterest: '',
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
                <label htmlFor="website">Website</label>
                <input
                  type="text"
                  id="website"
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
                <div>
                  <label htmlFor="investorName" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                    Full Name *
                  </label>
                  <input
                    ref={nameInputRef}
                    type="text"
                    id="investorName"
                    name="investorName"
                    value={formData.investorName}
                    onChange={handleChange}
                    placeholder="e.g. Clara Thorne"
                    className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                      errors.investorName ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                    }`}
                  />
                  {errors.investorName && (
                    <p className="text-xs text-rose-400 mt-1 font-mono">{errors.investorName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="workEmail" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    id="workEmail"
                    name="workEmail"
                    value={formData.workEmail}
                    onChange={handleChange}
                    placeholder="e.g. clara@fund.com"
                    className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                      errors.workEmail ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                    }`}
                  />
                  {errors.workEmail && (
                    <p className="text-xs text-rose-400 mt-1 font-mono">{errors.workEmail}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="firmOrOrganization" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                    Firm / Fund / Entity *
                  </label>
                  <input
                    type="text"
                    id="firmOrOrganization"
                    name="firmOrOrganization"
                    value={formData.firmOrOrganization}
                    onChange={handleChange}
                    placeholder="e.g. Northbridge Ventures or Individual Angel"
                    className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                      errors.firmOrOrganization ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                    }`}
                  />
                  {errors.firmOrOrganization && (
                    <p className="text-xs text-rose-400 mt-1 font-mono">{errors.firmOrOrganization}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="jurisdiction" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                    Country / Jurisdiction *
                  </label>
                  <input
                    type="text"
                    id="jurisdiction"
                    name="jurisdiction"
                    value={formData.jurisdiction}
                    onChange={handleChange}
                    placeholder="e.g. United Kingdom"
                    className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                      errors.jurisdiction ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                    }`}
                  />
                  {errors.jurisdiction && (
                    <p className="text-xs text-rose-400 mt-1 font-mono">{errors.jurisdiction}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="investorType" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                    Investor Profile *
                  </label>
                  <select
                    id="investorType"
                    name="investorType"
                    value={formData.investorType}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white focus:outline-none transition-colors ${
                      errors.investorType ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                    }`}
                  >
                    <option value="">Select investor profile...</option>
                    {investorTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  {errors.investorType && (
                    <p className="text-xs text-rose-400 mt-1 font-mono">{errors.investorType}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="indicativeInterest" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                    Indicative Allocation Range *
                  </label>
                  <select
                    id="indicativeInterest"
                    name="indicativeInterest"
                    value={formData.indicativeInterest}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white focus:outline-none transition-colors ${
                      errors.indicativeInterest ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                    }`}
                  >
                    <option value="">Select indicative range...</option>
                    {ticketRanges.map((range) => (
                      <option key={range} value={range}>{range}</option>
                    ))}
                  </select>
                  {errors.indicativeInterest && (
                    <p className="text-xs text-rose-400 mt-1 font-mono">{errors.indicativeInterest}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                  Investment Focus &amp; Discussion Notes *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share your investment mandate, relevant mental-health or AI infrastructure focus, and preferred scheduling details..."
                  className={`w-full px-4 py-2.5 rounded-lg bg-slate-900 border text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                    errors.message ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
                  }`}
                />
                {errors.message && (
                  <p className="text-xs text-rose-400 mt-1 font-mono">{errors.message}</p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-slate-400 max-w-md leading-relaxed">
                  Enquiries are handled confidentially by Peptok Technologies Limited. Subject to eligibility verification for private pre-seed investment materials.
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm disabled:opacity-50 shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Submitting...' : 'Connect with Our Team'}</span>
                </button>
              </div>
            </form>
          )}
        </section>

      </div>
    </div>
  );
};

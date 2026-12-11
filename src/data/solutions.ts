import { SolutionItem, UseCaseItem } from '../types/pamha';

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: 'mental-health-apps',
    customerType: 'Mental-Health Applications',
    headline: 'Add governed intelligence boundaries to host applications',
    problem: 'Mental-health applications need domain-specific context, consent checks, structured observations, and safety delegation without outsourcing clinical authority or user relationships.',
    pamhaCapability: 'PAMHA offers reference contracts for knowledge, structured observations, scoring, recommendations, and provider-gated engine operations. Converse and Safety are not standalone implemented products.',
    integrationApproach: 'Integrate the versioned WSGI or HTTP contracts behind a trusted identity provider. Keep the host responsible for consent, UI, escalation, and data lifecycle.',
    potentialBenefits: [
      'Purpose-specific consent and scoped API operations',
      'Provider-gated safety and escalation boundaries',
      'Structured, non-diagnostic wellbeing observations',
      'Tenant-derived subject and correlation identities'
    ],
    recommendedModules: ['PAMHA-Converse', 'PAMHA-Safety', 'PAMHA-Score', 'PAMHA-Insights']
  },
  {
    id: 'digital-wellness',
    customerType: 'Digital Wellness Platforms',
    headline: 'Transform authorized check-ins into structured observations',
    problem: 'Wellness platforms collect structured and qualitative entries but need bounded trend logic, provenance, consent, and clear limitations before presenting progress.',
    pamhaCapability: 'PAMHA-Insights compares authorized structured histories and topic tags. PAMHA-Score calculates deterministic provisional scores from bounded direct reports and explicit consent.',
    integrationApproach: 'Submit direct-report indicators through authenticated APIs and preserve returned status, methodology, coverage, and limitations.',
    potentialBenefits: [
      'Evidence-bounded descriptive trend reports',
      'Deterministic score calculations without model override',
      'Explicit insufficient-data and non-clinical statuses',
      'Consent and tenant boundaries defined by the host'
    ],
    recommendedModules: ['PAMHA-Insights', 'PAMHA-Score', 'PAMHA-Memory', 'PAMHA-Adapt']
  },
  {
    id: 'therapy-marketplaces',
    customerType: 'Therapy Marketplaces',
    headline: 'Organize provider-backed professional verification',
    problem: 'Directories and matching marketplaces need structured credential evidence, jurisdiction-aware category policies, monitoring, and human review rather than automatic professional approval.',
    pamhaCapability: 'PAMHA-Verify resolves category and jurisdiction, routes checks to authorized providers, and returns reviewable statuses. It never independently certifies authenticity or professional qualification.',
    integrationApproach: 'Use opaque subject and evidence references, configure a trusted category registry and verification provider, and keep the final decision with the integrating organization.',
    potentialBenefits: [
      'Structured, jurisdiction-aware verification records',
      'Unable-to-verify outcomes for missing providers',
      'Human-review flags for mismatches and evidence gaps',
      'Provider-backed monitoring initiated by the host'
    ],
    recommendedModules: ['PAMHA-Verify', 'PAMHA-Insights', 'PAMHA-Safety']
  },
  {
    id: 'healthcare-organisations',
    customerType: 'Healthcare Organisations',
    headline: 'Support governed pre-intake and professional workflows',
    problem: 'Healthcare networks face severe capacity bottlenecks in mental-health triage, requiring secure, audited systems that complement human clinical teams without making unlicensed diagnostic claims.',
    pamhaCapability: 'PAMHA provides non-diagnostic engine contracts, structured assessment and knowledge interfaces, and host-configured clinical review boundaries. It does not provide validated triage or emergency escalation.',
    integrationApproach:     'Deployment-specific private or multi-tenant integration with approved key management, audit controls, consent verification, and jurisdictional privacy review.',
    potentialBenefits: [
      'Evidence and limitation metadata for human review',
      'Explicit non-diagnostic boundaries',
      'Deployment-specific consent and audit controls',
      'Jurisdiction and privacy review by the operator'
    ],
    recommendedModules: ['PAMHA-Core', 'PAMHA-Safety', 'PAMHA-Insights', 'PAMHA-Verify']
  },
  {
    id: 'enterprise-wellbeing',
    customerType: 'Enterprise Wellbeing & EAPs',
    headline: 'Support privacy-preserving enterprise wellbeing integrations',
    problem: 'Corporate Employee Assistance Programs (EAPs) suffer from single-digit employee adoption due to privacy fears and rigid, non-adaptive support interfaces.',
    pamhaCapability: 'PAMHA enterprise contracts support privileged tenant-scoped aggregate insights and longitudinal reference services. The enterprise aggregate provider, disclosure controls, and anonymization review remain deployment work.',
    integrationApproach: 'Configure the host identity and aggregate provider, define approved metric scope, and enforce cohort suppression and purpose restrictions.',
    potentialBenefits: [
      'No individual mental-health monitoring through the aggregate route',
      'Cohort suppression and privacy review requirements',
      'Tenant-derived identity and privileged role scopes',
      'Host-controlled deployment and escalation arrangements'
    ],
    recommendedModules: ['PAMHA-Score', 'PAMHA-Converse', 'PAMHA-Safety', 'PAMHA-Adapt']
  }
];

export const USE_CASES_DATA: UseCaseItem[] = [
  {
    id: 'uc-1',
    title: 'Mental-Health AI Assistants',
    targetAudience: 'Consumer Mental Health Apps',
    description: 'Prepare a host application for consent-gated generation and external safety providers through PAMHA integration boundaries.',
    valueDelivered: 'Keeps the host in control of identity, consent, dialogue, and escalation while using scoped backend contracts.',
    keyModules: ['PAMHA-Converse', 'PAMHA-Safety']
  },
  {
    id: 'uc-2',
    title: 'Digital Mental-Wellness Platforms',
    targetAudience: 'Mindfulness & Meditation Apps',
    description: 'Generate descriptive structured trend reports from explicitly authorized indicators and recurring topic codes.',
    valueDelivered: 'Shows coverage, provenance, uncertainty, and methodology rather than clinical conclusions.',
    keyModules: ['PAMHA-Insights', 'PAMHA-Score']
  },
  {
    id: 'uc-3',
    title: 'Therapy Marketplaces',
    targetAudience: 'Practitioner Directories',
    description: 'Organize jurisdiction-aware category resolution and provider-backed credential checks with human review.',
    valueDelivered: 'Separates verified provider evidence from automatic approval and unsupported claims.',
    keyModules: ['PAMHA-Verify']
  },
  {
    id: 'uc-4',
    title: 'Healthcare Organisations',
    targetAudience: 'Hospitals & Care Networks',
    description: 'Provide governed knowledge and reviewable structured evidence to licensed host teams.',
    valueDelivered: 'Preserves professional judgment and explicit non-diagnostic boundaries.',
    keyModules: ['PAMHA-Core', 'PAMHA-Insights', 'PAMHA-Safety']
  },
  {
    id: 'uc-5',
    title: 'Employee Wellbeing Platforms',
    targetAudience: 'Enterprise HR & EAP Providers',
    description: 'Use tenant-scoped aggregate contracts and longitudinal references with approved privacy controls.',
    valueDelivered: 'Requires cohort and disclosure review; it does not monitor individuals automatically.',
    keyModules: ['PAMHA-Score', 'PAMHA-Adapt']
  },
  {
    id: 'uc-6',
    title: 'Mental-Health Support Applications',
    targetAudience: 'Non-profit & Community Support Services',
    description: 'Integrate host-owned risk assessors and escalation workflows through fail-closed PAMHA boundaries.',
    valueDelivered: 'PAMHA does not detect crisis or confirm human acknowledgement.',
    keyModules: ['PAMHA-Safety', 'PAMHA-Converse']
  },
  {
    id: 'uc-7',
    title: 'Therapist Verification Systems',
    targetAudience: 'Regulatory Tech & Insurtech',
    description: 'Power background verification checks for mental-health insurance networks and digital clinics.',
    valueDelivered: 'Provider-backed checks require host coverage, consent, and human review.',
    keyModules: ['PAMHA-Verify']
  },
  {
    id: 'uc-8',
    title: 'Personalised Wellbeing Experiences',
    targetAudience: 'Adaptive Fitness & Health Ecosystems',
    description: 'Dynamically calibrate app interfaces, exercise pacing, and notification schedules based on mental fatigue indicators.',
    valueDelivered: 'Harmonizes physical health tracking with affective state and cognitive bandwidth.',
    keyModules: ['PAMHA-Adapt', 'PAMHA-Memory']
  }
];

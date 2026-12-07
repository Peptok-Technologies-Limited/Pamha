import { SolutionItem, UseCaseItem } from '../types/pamha';

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: 'mental-health-apps',
    customerType: 'Mental-Health Applications',
    headline: 'Embed Deep Emotional Intelligence & Resilient Guardrails',
    problem: 'Consumer mental-health apps often rely on generic LLMs that lack mental-health-specific domain tuning, conversational boundaries, or structured progress scoring, risking user trust and platform liability.',
    pamhaCapability: 'PAMHA delivers modular conversational intelligence (PAMHA-Converse), real-time safety guardrails (PAMHA-Safety), and longitudinal progress tracking (PAMHA-Score) directly through authenticated REST and WebSocket APIs.',
    integrationApproach: 'Connect via client SDK or backend proxy. Maintain full ownership of your application UI, user identities, and data residency while delegating intelligence processing to PAMHA.',
    potentialBenefits: [
      'Empathetic conversational tone grounded in validated wellbeing paradigms',
      'Instant sub-50ms safety interception for crisis detection',
      'Explainable wellbeing metrics to demonstrate tangible user progress',
      'Zero user identity leakage via pseudonymized tenant IDs'
    ],
    recommendedModules: ['PAMHA-Converse', 'PAMHA-Safety', 'PAMHA-Score', 'PAMHA-Insights']
  },
  {
    id: 'digital-wellness',
    customerType: 'Digital Wellness Platforms',
    headline: 'Transform Daily Reflections into Structured Longitudinal Scoring',
    problem: 'Mindfulness, sleep, and habit tracking platforms collect rich qualitative entries but struggle to synthesize them into scientifically grounded, continuous wellbeing trajectories.',
    pamhaCapability: 'PAMHA-Insights extracts qualitative themes and behavioral correlations from journal entries, while PAMHA-Score calculates a multidimensional composite index showing resilience and balance over time.',
    integrationApproach: 'Dispatch asynchronous batch payloads or webhook-triggered reflections. PAMHA processes signals and returns structured JSON observations and dimensional delta scores.',
    potentialBenefits: [
      'Turn raw check-ins into actionable, evidence-informed user summaries',
      'Track 4 core wellbeing dimensions: Resilience, Affective Balance, Energy, Clarity',
      'Increase 30-day retention with meaningful progress milestones',
      'Consent-governed memory that respects user privacy'
    ],
    recommendedModules: ['PAMHA-Insights', 'PAMHA-Score', 'PAMHA-Memory', 'PAMHA-Adapt']
  },
  {
    id: 'therapy-marketplaces',
    customerType: 'Therapy Marketplaces',
    headline: 'Automate Professional Verification & Enhance Continuity of Care',
    problem: 'Directories and matching marketplaces face manual, labor-intensive credential verification backlogs and risk listing suspended or unverified practitioners.',
    pamhaCapability: 'PAMHA-Verify continuously audits practitioner credentials against national statutory boards (e.g. GMC, HCPC, BACP, state licensing boards) with automated re-verification and sanctions alerts.',
    integrationApproach: 'Embed the PAMHA-Verify API into your practitioner onboarding flow. Receive automated status webhooks whenever a therapist\'s registration status or disciplinary record changes.',
    potentialBenefits: [
      'Reduce practitioner onboarding turnaround from weeks to seconds',
      'Automated continuous license monitoring with instant suspension alerts',
      'Verified practitioner trust badges rendered in directory search results',
      'Optional clinical prep summaries generated for approved therapist review'
    ],
    recommendedModules: ['PAMHA-Verify', 'PAMHA-Insights', 'PAMHA-Safety']
  },
  {
    id: 'healthcare-organisations',
    customerType: 'Healthcare Organisations',
    headline: 'Deploy Authorised Wellbeing Triage & Monitored Support Pathways',
    problem: 'Healthcare networks face severe capacity bottlenecks in mental-health triage, requiring secure, audited systems that complement human clinical teams without making unlicensed diagnostic claims.',
    pamhaCapability: 'PAMHA provides strict non-diagnostic conversational support, validated risk triage escalation, and structured pre-intake summaries formatted for electronic health record (EHR) review.',
    integrationApproach: 'Enterprise private cloud VPC or on-premise container deployment with dedicated cryptographic key management and comprehensive audit trails compliant with HIPAA and regional healthcare directives.',
    potentialBenefits: [
      'Structured pre-consultation summaries reducing intake assessment time',
      'Strict clinical boundary enforcement with zero diagnostic claims',
      'Immediate referral pathways for acute escalations',
      'Full cryptographic audit logging for healthcare compliance officers'
    ],
    recommendedModules: ['PAMHA-Core', 'PAMHA-Safety', 'PAMHA-Insights', 'PAMHA-Verify']
  },
  {
    id: 'enterprise-wellbeing',
    customerType: 'Enterprise Wellbeing & EAPs',
    headline: 'Provide Configurable, Confidential Wellbeing Infrastructure for Employees',
    problem: 'Corporate Employee Assistance Programs (EAPs) suffer from single-digit employee adoption due to privacy fears and rigid, non-adaptive support interfaces.',
    pamhaCapability: 'PAMHA powers confidential, white-label wellbeing tools with complete tenant-level anonymization, zero employer data visibility, and adaptive burnout prevention insights.',
    integrationApproach: 'Integrate into internal corporate intranets, Slack/Teams bots, or dedicated employee wellness mobile applications via PAMHA Enterprise Gateway.',
    potentialBenefits: [
      'Absolute confidentiality: zero personally identifiable employee data visible to employers',
      'Aggregated, anonymized cohort wellbeing scoring to identify systemic burnout trends',
      '24/7 adaptive stress de-escalation and reflective coping exercises',
      'Immediate escalation to enterprise-sponsored healthcare lines when consented'
    ],
    recommendedModules: ['PAMHA-Score', 'PAMHA-Converse', 'PAMHA-Safety', 'PAMHA-Adapt']
  }
];

export const USE_CASES_DATA: UseCaseItem[] = [
  {
    id: 'uc-1',
    title: 'Mental-Health AI Assistants',
    targetAudience: 'Consumer Mental Health Apps',
    description: 'Empower companion applications with conversational intelligence tuned specifically for emotional support, reflective listening, and cognitive grounding.',
    valueDelivered: 'Ensures safe, therapeutic-aligned dialogue without risking harmful hallucinations or unlicensed medical claims.',
    keyModules: ['PAMHA-Converse', 'PAMHA-Safety']
  },
  {
    id: 'uc-2',
    title: 'Digital Mental-Wellness Platforms',
    targetAudience: 'Mindfulness & Meditation Apps',
    description: 'Provide users with continuous qualitative reflection synthesis, identifying subtle emotional patterns across weeks of practice.',
    valueDelivered: 'Converts subjective daily check-ins into clear, motivational progress visualisations.',
    keyModules: ['PAMHA-Insights', 'PAMHA-Score']
  },
  {
    id: 'uc-3',
    title: 'Therapy Marketplaces',
    targetAudience: 'Practitioner Directories',
    description: 'Automate therapist identity, license validation, and ongoing good-standing monitoring across statutory registries.',
    valueDelivered: 'Protects patients from fraudulent practitioners while streamlining clinician onboarding.',
    keyModules: ['PAMHA-Verify']
  },
  {
    id: 'uc-4',
    title: 'Healthcare Organisations',
    targetAudience: 'Hospitals & Care Networks',
    description: 'Standardize pre-appointment patient reflections and triage data into structured summaries for care teams.',
    valueDelivered: 'Improves clinical consultation efficiency while maintaining rigorous governance.',
    keyModules: ['PAMHA-Core', 'PAMHA-Insights', 'PAMHA-Safety']
  },
  {
    id: 'uc-5',
    title: 'Employee Wellbeing Platforms',
    targetAudience: 'Enterprise HR & EAP Providers',
    description: 'Deliver private, proactive stress-management tools that respect employee anonymity while providing macro-level cohort trends.',
    valueDelivered: 'Elevates EAP engagement from 4% industry average to continuous proactive support.',
    keyModules: ['PAMHA-Score', 'PAMHA-Adapt']
  },
  {
    id: 'uc-6',
    title: 'Mental-Health Support Applications',
    targetAudience: 'Non-profit & Community Support Services',
    description: 'Support volunteer helplines with real-time risk markers, grounding prompts, and immediate escalation dispatch.',
    valueDelivered: 'Provides frontline responders with safety nets during high-volume crisis surges.',
    keyModules: ['PAMHA-Safety', 'PAMHA-Converse']
  },
  {
    id: 'uc-7',
    title: 'Therapist Verification Systems',
    targetAudience: 'Regulatory Tech & Insurtech',
    description: 'Power background verification checks for mental-health insurance networks and digital clinics.',
    valueDelivered: 'Real-time registry checks eliminate manual fraud vectors and compliance gaps.',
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

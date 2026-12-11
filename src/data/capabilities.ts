export type ReadinessStatus =
  | 'Existing technical foundation'
  | 'Implemented but provisional'
  | 'Under active development'
  | 'Planned future capability';

export interface CapabilityReadiness {
  id: string;
  name: string;
  status: ReadinessStatus;
  publicNote: string;
  evidence: string;
}

export const CAPABILITY_READINESS: CapabilityReadiness[] = [
  {
    id: 'platform-discovery',
    name: 'Capability discovery',
    status: 'Existing technical foundation',
    publicNote: 'A versioned WSGI composition gateway and discovery catalogs exist locally. They are not a hosted public gateway.',
    evidence: 'pamha-core /v1/capabilities and /v1/engines'
  },
  {
    id: 'knowledge',
    name: 'Knowledge Intelligence',
    status: 'Implemented but provisional',
    publicNote: 'Local repository, retrieval, and guarded-answer adapters exist; no clinically reviewed production knowledge release is established.',
    evidence: 'pamha-core knowledge service'
  },
  {
    id: 'assessment',
    name: 'Assessment Intelligence',
    status: 'Implemented but provisional',
    publicNote: 'Structured assessment contracts and reference services exist; processors and approved instruments are not bundled.',
    evidence: 'pamha-core assessment and score adapters'
  },
  {
    id: 'score',
    name: 'Wellbeing and longitudinal scoring',
    status: 'Implemented but provisional',
    publicNote: 'Deterministic self-report scoring and descriptive insights have local reference APIs. They are not validated clinical instruments.',
    evidence: 'pamha-core /v1/scores/*'
  },
  {
    id: 'recommendations',
    name: 'PAMHA Recommendations',
    status: 'Implemented but provisional',
    publicNote: 'A development-only reference subsystem provides Content, Coping Tools, Professional Help, and Support Groups. Generation requires purpose-specific consent, a current Safety decision, and configured services; it is not deployed.',
    evidence: 'pamha-core recommendations package; /v1/recommendations/*'
  },
  {
    id: 'adapt',
    name: 'PAMHA-Adapt reference coordinator',
    status: 'Implemented but provisional',
    publicNote: 'A local coordinator aggregates context, applies eligibility and Safety restrictions, ranks four-pillar candidates, and supports preferences and feedback. It is a development reference, not a deployed platform-wide product.',
    evidence: 'pamha-core recommendations/intelligence/engine.py; POST /v1/recommendations/generate'
  },
  {
    id: 'reasoning',
    name: 'Contextual reasoning',
    status: 'Under active development',
    publicNote: 'Provider-gated reasoning contracts exist; a pinned model, consent verifier, and independent validation are still required.',
    evidence: 'pamha-core mental_health_reasoning engine'
  },
  {
    id: 'emotion',
    name: 'Emotional interpretation',
    status: 'Under active development',
    publicNote: 'Emotion-engine contracts exist but require a configured provider, consent, and evaluation before product use.',
    evidence: 'pamha-core emotional_intelligence engine'
  },
  {
    id: 'risk',
    name: 'Safety and risk gating',
    status: 'Implemented but provisional',
    publicNote: 'A tested, fail-closed engine consumes a current external risk decision and can route through a host-owned escalation adapter. It is not a PAMHA crisis detector or emergency service.',
    evidence: 'pamha-core risk intelligence and injected host router'
  },
  {
    id: 'converse',
    name: 'Conversational Intelligence',
    status: 'Planned future capability',
    publicNote: 'PAMHA-Converse is not implemented. A guarded Knowledge conversation route is a reference integration requiring generation, safety, consent, and host routing.',
    evidence: 'pamha-core knowledge conversation adapter'
  },
  {
    id: 'memory',
    name: 'Contextual memory',
    status: 'Planned future capability',
    publicNote: 'PAMHA-Memory is not implemented. Separate longitudinal state and history interfaces remain experimental or reference implementations.',
    evidence: 'pamha-core longitudinal state model'
  },
  {
    id: 'professional-verification',
    name: 'Professional verification',
    status: 'Implemented but provisional',
    publicNote: 'Verification and monitoring route contracts exist; outcomes require a trusted registry provider and human review.',
    evidence: 'pamha-core /v1/verifications'
  },
  {
    id: 'foundation-model',
    name: 'PAMHA foundation model',
    status: 'Under active development',
    publicNote: 'A from-scratch model architecture and training/evaluation toolchain exist. No approved training corpus or trained PAMHA weights are established.',
    evidence: 'pamha-core model/runtime and registry packages'
  },
  {
    id: 'longitudinal-state',
    name: 'Longitudinal State Model',
    status: 'Implemented but provisional',
    publicNote: 'Tenant- and consent-scoped state foundations exist, including local and PostgreSQL paths. They are not a validated psychometric model or production deployment.',
    evidence: 'pamha-core state package and state migrations'
  }
];

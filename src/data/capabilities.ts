export type ReadinessStatus =
  | 'Reference available'
  | 'Partially implemented'
  | 'Architectural boundary'
  | 'In development'
  | 'Not implemented'
  | 'Planned';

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
    status: 'Reference available',
    publicNote: 'A versioned composition gateway can report mounted capabilities and engine routes.',
    evidence: 'pamha-core /v1/capabilities and /v1/engines'
  },
  {
    id: 'knowledge',
    name: 'Knowledge Intelligence',
    status: 'Reference available',
    publicNote: 'Governed repository, retrieval, and grounded-answer adapters exist; deployment providers must be configured.',
    evidence: 'pamha-core knowledge service'
  },
  {
    id: 'assessment',
    name: 'Assessment Intelligence',
    status: 'Reference available',
    publicNote: 'Structured assessment contracts and reference services exist; approved instruments are not implied.',
    evidence: 'pamha-core assessment and score adapters'
  },
  {
    id: 'score',
    name: 'Wellbeing and longitudinal scoring',
    status: 'Reference available',
    publicNote: 'Reference APIs exist for scoring and history. Clinical validity and production data infrastructure remain deployment work.',
    evidence: 'pamha-core /v1/scores/*'
  },
  {
    id: 'recommendations',
    name: 'Recommendation Intelligence',
    status: 'Reference available',
    publicNote: 'Scoped recommendation contracts exist with provider/catalog configuration.',
    evidence: 'pamha-core /v1/recommendations/*'
  },
  {
    id: 'reasoning',
    name: 'Contextual reasoning',
    status: 'Architectural boundary',
    publicNote: 'Provider-gated engine contracts are present; no clinically evaluated model binding is configured by default.',
    evidence: 'pamha-core mental_health_reasoning engine'
  },
  {
    id: 'emotion',
    name: 'Emotional interpretation',
    status: 'Architectural boundary',
    publicNote: 'The interface distinguishes authorized reports from model inference and requires a trusted provider.',
    evidence: 'pamha-core emotional_intelligence engine'
  },
  {
    id: 'risk',
    name: 'Safety and risk gating',
    status: 'Architectural boundary',
    publicNote: 'The risk engine validates external decisions and escalations; PAMHA is not a standalone crisis detector.',
    evidence: 'pamha-core risk intelligence and injected host router'
  },
  {
    id: 'converse',
    name: 'Conversational Intelligence',
    status: 'Not implemented',
    publicNote: 'PAMHA-Converse is not implemented. The Knowledge conversation route is a guarded integration reference requiring generation, safety, consent, and host routing.',
    evidence: 'pamha-core knowledge conversation adapter'
  },
  {
    id: 'memory',
    name: 'Contextual memory',
    status: 'Not implemented',
    publicNote: 'PAMHA-Memory is not implemented. Separate longitudinal state and history interfaces remain experimental or reference implementations.',
    evidence: 'pamha-core longitudinal state model'
  },
  {
    id: 'professional-verification',
    name: 'Professional verification',
    status: 'Reference available',
    publicNote: 'Provider-backed verification and monitoring routes exist; outcomes require a trusted registry provider.',
    evidence: 'pamha-core /v1/verifications'
  },
  {
    id: 'foundation-model',
    name: 'PAMHA foundation model',
    status: 'In development',
    publicNote: 'Core model development is in progress. No public model binding or production foundation-model claim is implied.',
    evidence: 'pamha-core model/runtime and registry packages'
  }
];

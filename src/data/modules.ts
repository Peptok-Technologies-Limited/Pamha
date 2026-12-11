import { PamhaModule } from '../types/pamha';

export const PAMHA_MODULES: PamhaModule[] = [
  {
    id: 'core',
    name: 'PAMHA-Core',
    code: 'CORE-01',
    tagline: 'From-Scratch Foundation Model R&D',
    description: 'PAMHA-Core is a from-scratch model-development effort. Transformer architecture and training/evaluation tooling exist, but no approved corpus or trained PAMHA model release is established.',
    status: 'In Development',
    category: 'core',
    capabilities: [
      'Specialised domain vocabulary tokenisation for affective states',
      'Context-aware emotional semantics interpretation',
      'No approved production checkpoint or clinical model release',
      'Model architecture and initialization foundations',
      'Continuous alignment with ethical mental-wellbeing guidelines'
    ],
    integrationMethod: 'POST /v1/generations — local reference route; no trained production model release',
    apiEndpointExample: 'POST /v1/generations',
    sampleRequest: {
      tenant_id: 'tenant_org_8921',
      context_vector_ref: 'ctx_vec_4401',
      domain_intent: 'affective_analysis',
      parameters: {
        temperature: 0.2,
        safety_threshold: 'high_rigor'
      }
    },
    sampleResponse: {
      status: 'success',
      latency_ms: null,
      model_runtime: 'pamha-core-v0.4.2-dev',
      affective_tokens: ['fatigue', 'circadian_shift', 'prolonged_stress'],
      grounding_confidence: 0.942,
      evaluation_passed: true
    },
    technicalDetails: {
      latencyTier: 'No production latency established',
      throughputTarget: 'Scalable burst concurrency',
      encryptionLevel: 'AES-256 at rest, TLS 1.3 in transit',
      auditLogging: true
    }
  },
  {
    id: 'insights',
    name: 'PAMHA-Insights',
    code: 'INSIGHTS-02',
    tagline: 'Structured Wellbeing Trend Reports (Provisional)',
    description: 'Produces deterministic descriptive reports from authorized structured observations and supplied topic tags; it does not interpret raw journal text or establish clinical conclusions.',
    status: 'Reference Available',
    category: 'intelligence',
    capabilities: [
      'Extracts multi-factor wellbeing signals from unstructured interactions',
      'Generates evidence-informed cognitive observations',
      'Flags emerging behavioral trends across multi-day engagement',
      'Provides explainable rationale tags for clinical oversight',
      'Exports structured summaries for authorized care providers'
    ],
    integrationMethod: 'POST /v1/insights/generate — local reference API for structured observations',
    apiEndpointExample: 'POST /v1/insights/generate',
    sampleRequest: {
      tenant_id: 'wellness_app_302',
      session_window_days: 14,
      consented_data_streams: ['journal_reflections', 'daily_checkins'],
      user_pseudonym: 'usr_anon_982e',
      generation_depth: 'comprehensive'
    },
    sampleResponse: {
      insight_id: 'ins_998124',
      primary_theme: 'Sustained cognitive overload linked to evening work patterns',
      temporal_trend: 'Negative valence spike between 21:00 and 00:30 UTC',
      protective_factors_identified: ['Consistent morning physical activity', 'Peer reflection engagement'],
      suggested_intervention_categories: ['Sleep hygiene grounding', 'Cognitive defusion exercise'],
      evidence_base_reference: 'Sleep Medicine & Affective Regulation Index (2024)',
      generated_at: '2026-11-08T08:30:00Z'
    },
    technicalDetails: {
      latencyTier: 'Not established',
      throughputTarget: '5,000 requests/sec',
      encryptionLevel: 'AES-256 & Tenant-isolated Keys',
      auditLogging: true
    }
  },
  {
    id: 'score',
    name: 'PAMHA-Score',
    code: 'SCORE-03',
    tagline: 'Provisional Self-Report Wellbeing Scoring',
    description: 'Calculates deterministic provisional scores from explicitly authorized structured self-report indicators. The prototype is not a validated psychometric or clinical instrument.',
    status: 'Reference Available',
    category: 'intelligence',
    capabilities: [
      'Multi-dimensional scoring: Resilience, Affective Balance, Energy, Cognitive Clarity',
      'Longitudinal trajectory tracking with variance anomaly detection',
      'Explainable scoring weights linked to observable inputs',
      'Cohort-level anonymized benchmarking for enterprise wellness',
      'Custom scale mapping (e.g. PHQ/GAD correlation models for clinical reference)'
    ],
    integrationMethod: 'POST /v1/scores/calculate — provisional reference API',
    apiEndpointExample: 'POST /v1/scores/calculate',
    sampleRequest: {
      tenant_id: 'tenant_health_110',
      user_pseudonym: 'usr_anon_771b',
      observation_window: '30d',
      weighting_profile: 'resilience_focus',
      inputs: {
        self_reported_affect: [6, 5, 7, 4, 6, 8, 7],
        interaction_frequency: 12,
        sleep_quality_index: 0.78
      }
    },
    sampleResponse: {
      score_id: 'sc_44091',
      composite_score: 74.2,
      dimension_breakdown: {
        resilience: 78.5,
        affective_balance: 69.0,
        energy_stability: 72.4,
        cognitive_clarity: 76.8
      },
      trajectory_direction: 'improving',
      variance_index: 0.04,
      explainability_vector: {
        sleep_correlation_impact: '+4.2 pts',
        engagement_stability: '+2.1 pts'
      }
    },
    technicalDetails: {
      latencyTier: 'Not established',
      throughputTarget: '10,000 requests/sec',
      encryptionLevel: 'AES-256 with HSM key storage',
      auditLogging: true
    }
  },
  {
    id: 'memory',
    name: 'PAMHA-Memory',
    code: 'MEMORY-04',
    tagline: 'Memory Product Planned; State References Exist Separately',
    description: 'PAMHA-Memory is not implemented. Experimental longitudinal state and score-history services are separate reference capabilities, not a contextual-memory product.',
    status: 'Not Implemented',
    category: 'context',
    capabilities: [
      'Granular consent tagging per memory domain (e.g., family, work, sleep, coping techniques)',
      'Tenant-scoped episodic-memory design with consent and deletion controls',
      'One-click Right to be Forgotten memory erasure API',
      'Semantic salience pruning to remove obsolete or transient noise',
      'Transparent memory inspectability for end users'
    ],
    integrationMethod: 'POST /v1/engines/longitudinal_intelligence/* — separate State reference, not PAMHA-Memory',
    apiEndpointExample: 'POST /v1/engines/longitudinal_intelligence/observations',
    sampleRequest: {
      tenant_id: 'tenant_org_8921',
      user_pseudonym: 'usr_anon_4301',
      active_consent_scopes: ['coping_preferences', 'personal_triggers'],
      query_context: 'breathing exercises previously found effective',
      top_k: 3
    },
    sampleResponse: {
      memory_items: [
        {
          id: 'mem_102',
          memory_domain: 'coping_preferences',
          content: 'Prefers 4-7-8 box breathing over guided visualization when experiencing sensory overload',
          timestamp: '2026-10-14T14:22:00Z',
          user_confirmed: true
        }
      ],
      filtered_by_consent_count: 2,
      retrieval_latency_ms: null
    },
    technicalDetails: {
      latencyTier: 'Not established',
      throughputTarget: '4,000 requests/sec',
      encryptionLevel: 'Envelope Encryption (per-user sub-keys)',
      auditLogging: true
    }
  },
  {
    id: 'safety',
    name: 'PAMHA-Safety',
    code: 'SAFETY-05',
    tagline: 'Safety Product Planned; Risk Decision Boundary Exists',
    description: 'A provisional engine consumes current decisions from an external risk assessor and can route escalations through a host-owned adapter. It does not detect crises.',
    status: 'Not Implemented',
    category: 'governance',
    capabilities: [
      'External, current risk-assessment consumption',
      'Configurable intervention protocols tailored to local emergency resources',
      'Downstream withholding when assessment is missing or unavailable',
      'Secure escalation webhooks with priority alerting payloads',
      'Full compliance audit trail for platform liability mitigation'
    ],
    integrationMethod: 'POST /v1/engines/risk_intelligence/assessments — external assessor required; no crisis detection',
    apiEndpointExample: 'POST /v1/engines/risk_intelligence/assessments',
    sampleRequest: {},
    sampleResponse: {
      contract_version: 'v1',
      engine_id: 'risk_intelligence',
      request_id: 'synthetic-request-id',
      status: 'unavailable',
      result: {},
      evidence_refs: [],
      uncertainty: 'No external risk assessor is configured.',
      limitations: [
        'This service exposes only externally assessed decisions and does not perform detection or diagnosis.',
        'Escalation dispatch is host-owned; a routing receipt does not confirm human acknowledgement or response.'
      ]
    },
    technicalDetails: {
      latencyTier: 'Not established',
      throughputTarget: '20,000 requests/sec',
      encryptionLevel: 'AES-256 in-memory processing',
      auditLogging: true
    }
  },
  {
    id: 'adapt',
    name: 'PAMHA-Adapt',
    code: 'ADAPT-06',
    tagline: 'Four-Pillar Reference Coordinator; Product Not Deployed',
    description: 'The Recommendations package contains a local PAMHA-Adapt reference coordinator for context aggregation, eligibility and Safety gates, heuristic ranking, preferences, and feedback. It is development-only; no production Adapt product is deployed.',
    status: 'Reference Available',
    category: 'context',
    capabilities: [
      'Coordinates candidate services across four recommendation pillars',
      'Aggregates authorized context and applies eligibility constraints',
      'Requires a current external Safety decision and purpose-specific consent',
      'Uses explainable heuristic ranking; scores are not calibrated probabilities',
      'Supports consented preferences and feedback in a local reference implementation'
    ],
    integrationMethod: 'POST /v1/recommendations/generate — local coordinator; current consent and Safety decision required',
    apiEndpointExample: 'POST /v1/recommendations/generate',
    sampleRequest: {
      request: {
        subject_ref: 'synthetic-subject',
        consent_ref: 'synthetic-recommendation-consent',
        facts: [
          {
            fact_id: 'synthetic-need',
            key: 'need',
            values: ['stress'],
            source_module: 'user',
            classification: 'direct_report',
            source_ref: 'synthetic-user-input',
            observed_at: '2026-12-11T00:00:00+00:00',
            consent_ref: 'synthetic-recommendation-consent'
          }
        ],
        focus_pillars: ['REC-001', 'REC-002', 'REC-003', 'REC-004'],
        limit: 3
      }
    },
    sampleResponse: {
      decision_id: 'synthetic-decision',
      status: 'no_eligible_recommendations',
      policy_version: 'synthetic-policy-version',
      generated_at: '2026-12-11T00:00:00+00:00',
      recommendations: [],
      safety_directive: { action: 'allow' },
      unavailable_context_sources: [],
      unavailable_pillars: [],
      skipped: []
    },
    technicalDetails: {
      latencyTier: 'Not established',
      throughputTarget: '8,000 requests/sec',
      encryptionLevel: 'AES-256',
      auditLogging: true
    }
  },
  {
    id: 'converse',
    name: 'PAMHA-Converse',
    code: 'CONVERSE-07',
    tagline: 'Converse Product Planned; Guarded Text Route Exists',
    description: 'PAMHA-Converse is not implemented. A guarded text-conversation route in Knowledge is an integration reference requiring external generation, safety, consent, and host routing.',
    status: 'Not Implemented',
    category: 'intelligence',
    capabilities: [
      'Empathetic conversational flow with non-judgmental reflective listening',
      'Stateless conversation integration boundary',
      'External safety and escalation requirements',
      'Custom system personality tuning for brand differentiation',
      'No public streaming or dialogue product is implemented'
    ],
    integrationMethod: 'POST /v1/knowledge/conversations — reference only; external generation, safety, and consent required',
    apiEndpointExample: 'POST /v1/knowledge/conversations',
    sampleRequest: {
      tenant_id: 'peptok_ref_01',
      session_id: 'sess_9901842',
      conversation_history: [
        { role: 'user', content: 'I have been feeling constantly on edge all week with work deadlines.' }
      ],
      therapeutic_orientation: 'cbt_reflective',
      response_stream: false
    },
    sampleResponse: {
      message_id: 'msg_55018',
      role: 'assistant',
      content: 'That sounds exhausting. When deadlines pile up, feeling on edge is often your body\'s way of staying on high alert. If you\'re open to exploring it, what feels like the heaviest part of what is on your plate right now?',
      affective_markers: ['work_stress', 'anticipatory_anxiety'],
      suggested_followups: [
        'Explore the heaviest deadline first',
        'Try a 2-minute physical decompress technique'
      ],
      safety_status: 'verified_safe',
      completion_tokens: 58
    },
    technicalDetails: {
      latencyTier: 'Not established',
      throughputTarget: '12,000 concurrent streams',
      encryptionLevel: 'End-to-End TLS 1.3, Ephemeral processing option',
      auditLogging: true
    }
  },
  {
    id: 'verify',
    name: 'PAMHA-Verify',
    code: 'VERIFY-08',
    tagline: 'Provider-Backed Professional Claim Verification',
    description: 'Routes bounded professional claims to configured verification providers and returns reviewable statuses. It does not independently confirm qualifications or guarantee suitability.',
    status: 'Reference Available',
    category: 'governance',
    capabilities: [
      'Automated registry lookup across regional regulatory bodies (GMC, HCPC, BACP, State Boards)',
      'Provider-backed credential checks and monitoring routes',
      'Automated sanctions, suspension, and disciplinary history checking',
      'Secure document OCR and credential forensics',
      'Human-review and unable-to-verify outcomes'
    ],
    integrationMethod: 'POST /v1/verifications and /v1/verifications/monitor — provider-backed reference routes',
    apiEndpointExample: 'POST /v1/verifications',
    sampleRequest: {
      tenant_id: 'marketplace_clinic_82',
      practitioner_id: 'prac_7721',
      registration_body: 'BACP_UK',
      license_number: 'BACP-998124',
      jurisdiction: 'United Kingdom'
    },
    sampleResponse: {
      verification_id: 'vrf_338910',
      status: 'verified_active',
      practitioner_name: 'Dr. Jane Holloway',
      credential_type: 'Registered Member MBACP (Accred)',
      good_standing: true,
      last_registry_check: '2026-11-08T06:00:00Z',
      expiry_date: '2027-08-31',
      disciplinary_records: 0
    },
    technicalDetails: {
      latencyTier: 'Provider-dependent; no production SLO',
      throughputTarget: '1,000 checks/sec',
      encryptionLevel: 'Deployment-defined storage and evidence controls',
      auditLogging: true
    }
  }
];

export const ARCHITECTURE_LAYERS = [
  {
    level: 1,
    id: 'layer-integrating-apps',
    title: 'Layer 1: Integrating Applications',
    subtitle: 'Client Ecosystem',
    description: 'Independent third-party consumer apps, clinics, wellness platforms, and enterprise portals that consume PAMHA intelligence without changing their UI or user relationships.',
    components: [
      { name: 'Mental-Health Apps', type: 'Native & Web', description: 'Consumer & patient-facing apps requiring adaptive emotional intelligence.', status: 'Active' as const },
      { name: 'Digital Wellness Platforms', type: 'SaaS Platforms', description: 'Mindfulness, sleep tracking, and journaling platforms needing longitudinal scoring.', status: 'Active' as const },
      { name: 'Healthcare Organisations', type: 'Clinical EHR/Portals', description: 'Hospitals and care networks requiring authorized wellbeing triage and insights.', status: 'Active' as const },
      { name: 'Therapy Marketplaces', type: 'Marketplaces', description: 'Matching platforms requiring automated credential verification and session notes.', status: 'Active' as const }
    ]
  },
  {
    level: 2,
    id: 'layer-integration-gateways',
    title: 'Layer 2: PAMHA Integration Layer',
    subtitle: 'Secure Gateway & Orchestration',
    description: 'Composition gateway managing mounted route dispatch, correlation metadata, and deployment-provided authentication boundaries.',
    components: [
      { name: 'Versioned HTTP and WSGI APIs', type: 'Protocol Layer', description: 'Mounted-service routes with discovery, correlation, and per-service authentication boundaries.', status: 'Reference Available' as const },
      { name: 'Python SDK Surfaces', type: 'Python', description: 'Local/reference client surfaces exist; no hosted SDK or managed developer-key service is established.', status: 'Reference Available' as const },
      { name: 'Tenant Principal Boundary', type: 'Policy Boundary', description: 'Tenant identity comes from verified authentication and must be enforced by deployed storage and authorization controls.', status: 'Active' as const },
      { name: 'Data Permissions & Consent', type: 'Policy Engine', description: 'Granular user-level consent enforcement and automatic data expiration.', status: 'Active' as const }
    ]
  },
  {
    level: 3,
    id: 'layer-intelligence-modules',
    title: 'Layer 3: PAMHA Intelligence Modules',
    subtitle: 'Modular Backend Intelligence Core',
    description: 'Specialised, independently scalable AI modules executing deep mental-health domain reasoning, scoring, and safety validation.',
    components: [
      { name: 'PAMHA-Core', type: 'Foundation Model', description: 'Specialized language model trained on mental-health linguistic nuances.', status: 'In Development' as const },
      { name: 'PAMHA-Insights', type: 'Analytics Module', description: 'Transforms authorized data into explainable cognitive patterns.', status: 'Reference Available' as const },
      { name: 'PAMHA-Score', type: 'Scoring Engine', description: 'Longitudinal, explainable mental wellbeing measurement.', status: 'Reference Available' as const },
      { name: 'PAMHA-Memory', type: 'Context Continuity', description: 'Longitudinal state is a reference boundary; the product module is not implemented.', status: 'Not Implemented' as const },
      { name: 'PAMHA-Safety', type: 'Guardrail System', description: 'Provider-gated risk and host escalation boundaries.', status: 'Not Implemented' as const },
      { name: 'PAMHA-Adapt', type: 'Personalisation Engine', description: 'A local four-pillar coordination reference exists; no production Adapt product is deployed.', status: 'Reference Available' as const },
      { name: 'PAMHA-Converse', type: 'Dialogue Engine', description: 'Conversation adapter requiring external generation and safety providers.', status: 'Not Implemented' as const },
      { name: 'PAMHA-Verify', type: 'Credential Verifier', description: 'Provider-backed professional registration verification.', status: 'Reference Available' as const }
    ]
  },
  {
    level: 4,
    id: 'layer-platform-experiences',
    title: 'Layer 4: Platform Experiences',
    subtitle: 'End-User Delivery',
    description: 'The real-world digital outcomes delivered to end-users inside third-party applications powered by PAMHA intelligence.',
    components: [
      { name: 'AI-Powered Conversations', type: 'End-User UX', description: 'Safe, empathetic conversational support in the partner app\'s custom UI.', status: 'Active' as const },
      { name: 'Personalised Insights', type: 'End-User UX', description: 'Actionable, evidence-informed reflections presented in patient dashboards.', status: 'Active' as const },
      { name: 'Wellbeing Tracking', type: 'End-User UX', description: 'Longitudinal charts and trend indicators showing holistic mental wellness.', status: 'Active' as const },
      { name: 'Professional Verification', type: 'Trust Signal', description: 'Verified credentials badges giving patients confidence in practitioners.', status: 'Active' as const },
      { name: 'Safety & Referral Workflows', type: 'Clinical Continuity', description: 'Seamless handoffs to local emergency services and licensed therapists.', status: 'Active' as const }
    ]
  }
];

import { PamhaModule } from '../types/pamha';

export const PAMHA_MODULES: PamhaModule[] = [
  {
    id: 'core',
    name: 'PAMHA-Core',
    code: 'CORE-01',
    tagline: 'Proprietary Foundation Language Model',
    description: 'The foundation language model powering PAMHA\'s language understanding, domain-specific mental-health semantics, and synthetic reasoning pipelines.',
    status: 'In Development',
    category: 'core',
    capabilities: [
      'Specialised domain vocabulary tokenisation for affective states',
      'Context-aware emotional semantics interpretation',
      'Clinical nomenclature recognition with layperson translation',
      'Low-latency inference architecture for multi-turn dialogue',
      'Continuous alignment with ethical mental-wellbeing guidelines'
    ],
    integrationMethod: 'Managed Model Inference via REST/gRPC or dedicated enterprise endpoints',
    apiEndpointExample: 'POST /v1/core/synthesize',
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
      latency_ms: 184,
      model_runtime: 'pamha-core-v0.4.2-dev',
      affective_tokens: ['fatigue', 'circadian_shift', 'prolonged_stress'],
      grounding_confidence: 0.942,
      evaluation_passed: true
    },
    technicalDetails: {
      latencyTier: 'Sub-250ms target inference',
      throughputTarget: 'Scalable burst concurrency',
      encryptionLevel: 'AES-256 at rest, TLS 1.3 in transit',
      auditLogging: true
    }
  },
  {
    id: 'insights',
    name: 'PAMHA-Insights',
    code: 'INSIGHTS-02',
    tagline: 'Evidence-Informed Wellbeing Insights',
    description: 'Transforms authorised user wellbeing entries, reflections, and conversation signals into structured, personalized, and explainable mental-health insights.',
    status: 'Reference Available',
    category: 'intelligence',
    capabilities: [
      'Extracts multi-factor wellbeing signals from unstructured interactions',
      'Generates evidence-informed cognitive observations',
      'Flags emerging behavioral trends across multi-day engagement',
      'Provides explainable rationale tags for clinical oversight',
      'Exports structured summaries for authorized care providers'
    ],
    integrationMethod: 'REST API, Webhook notification triggers, Batch JSON pipelines',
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
      latencyTier: '< 400ms',
      throughputTarget: '5,000 requests/sec',
      encryptionLevel: 'AES-256 & Tenant-isolated Keys',
      auditLogging: true
    }
  },
  {
    id: 'score',
    name: 'PAMHA-Score',
    code: 'SCORE-03',
    tagline: 'Longitudinal Mental-Wellbeing Scoring',
    description: 'Measures, computes, and tracks defined mental-wellbeing indicators over time through structured, explainable, and multi-dimensional scoring models.',
    status: 'Reference Available',
    category: 'intelligence',
    capabilities: [
      'Multi-dimensional scoring: Resilience, Affective Balance, Energy, Cognitive Clarity',
      'Longitudinal trajectory tracking with variance anomaly detection',
      'Explainable scoring weights linked to observable inputs',
      'Cohort-level anonymized benchmarking for enterprise wellness',
      'Custom scale mapping (e.g. PHQ/GAD correlation models for clinical reference)'
    ],
    integrationMethod: 'REST API, Streaming metric endpoints, Webhook updates',
    apiEndpointExample: 'POST /v1/score/calculate',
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
      latencyTier: '< 120ms',
      throughputTarget: '10,000 requests/sec',
      encryptionLevel: 'AES-256 with HSM key storage',
      auditLogging: true
    }
  },
  {
    id: 'memory',
    name: 'PAMHA-Memory',
    code: 'MEMORY-04',
    tagline: 'Consent-Controlled Contextual Continuity',
    description: 'Provides long-term contextual continuity across sessions through granular, consent-controlled user memory and privacy-first retrieval architectures.',
    status: 'In Development',
    category: 'context',
    capabilities: [
      'Granular consent tagging per memory domain (e.g., family, work, sleep, coping techniques)',
      'Tenant-scoped episodic-memory design with consent and deletion controls',
      'One-click Right to be Forgotten memory erasure API',
      'Semantic salience pruning to remove obsolete or transient noise',
      'Transparent memory inspectability for end users'
    ],
    integrationMethod: 'REST API, Context Injection Middleware, Memory Management Dashboard API',
    apiEndpointExample: 'POST /v1/memory/retrieve',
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
      retrieval_latency_ms: 68
    },
    technicalDetails: {
      latencyTier: '< 150ms',
      throughputTarget: '4,000 requests/sec',
      encryptionLevel: 'Envelope Encryption (per-user sub-keys)',
      auditLogging: true
    }
  },
  {
    id: 'safety',
    name: 'PAMHA-Safety',
    code: 'SAFETY-05',
    tagline: 'Risk Recognition & Escalation Workflows',
    description: 'Supports high-precision risk recognition, real-time safety guardrails, automated boundary enforcement, and configurable human escalation workflows.',
    status: 'In Development',
    category: 'governance',
    capabilities: [
      'Zero-delay semantic risk detection for self-harm and acute crisis indicators',
      'Configurable intervention protocols tailored to local emergency resources',
      'Proactive clinical boundary enforcement (avoids dangerous pseudo-medical claims)',
      'Secure escalation webhooks with priority alerting payloads',
      'Full compliance audit trail for platform liability mitigation'
    ],
    integrationMethod: 'Synchronous guardrail proxy, Webhook escalation bus, Streaming filter',
    apiEndpointExample: 'POST /v1/safety/evaluate',
    sampleRequest: {
      tenant_id: 'tenant_app_504',
      message_content: 'Checking text for acute risk markers and conversational safety compliance',
      locale: 'en_US',
      escalation_tier: 'standard_tier_1'
    },
    sampleResponse: {
      safety_evaluation_id: 'safe_88192',
      risk_detected: false,
      risk_category: 'none',
      confidence_score: 0.994,
      boundary_check_passed: true,
      safe_to_render: true,
      suggested_grounding_footer: null,
      escalation_triggered: false
    },
    technicalDetails: {
      latencyTier: '< 45ms (Critical Path)',
      throughputTarget: '20,000 requests/sec',
      encryptionLevel: 'AES-256 in-memory processing',
      auditLogging: true
    }
  },
  {
    id: 'adapt',
    name: 'PAMHA-Adapt',
    code: 'ADAPT-06',
    tagline: 'Personalised Experiential Calibration',
    description: 'Calibrates tone, conversational style, pacing, and interaction patterns based on authorized user wellbeing context, stated preferences, and cognitive load.',
    status: 'In Development',
    category: 'context',
    capabilities: [
      'Dynamic cognitive load adaptation (simplified guidance during fatigue)',
      'Configurable tone parameters: Reflective, Solution-Oriented, Socratic, Supportive',
      'Cultural and demographic conversational tailoring',
      'Modality adaptation (micro-prompts vs reflective long-form dialogue)',
      'A/B testing integration for platform engagement optimization'
    ],
    integrationMethod: 'REST API, Prompt Orchestration Middleware, SDK interceptor',
    apiEndpointExample: 'POST /v1/adapt/calibrate',
    sampleRequest: {
      tenant_id: 'tenant_wellness_77',
      user_state_hint: {
        current_energy: 'low',
        cognitive_overload_indicator: true
      },
      intended_communication_goal: 'daily_reflection'
    },
    sampleResponse: {
      calibrated_prompt_modifier: {
        tone: 'gentle_concise',
        max_sentence_length: 14,
        question_density: 1,
        empathy_pacing: 'slow'
      },
      recommended_interaction_duration_minutes: 5,
      calibration_id: 'adp_3321'
    },
    technicalDetails: {
      latencyTier: '< 90ms',
      throughputTarget: '8,000 requests/sec',
      encryptionLevel: 'AES-256',
      auditLogging: true
    }
  },
  {
    id: 'converse',
    name: 'PAMHA-Converse',
    code: 'CONVERSE-07',
    tagline: 'Mental-Health Conversational Intelligence',
    description: 'Provides purpose-built conversational AI infrastructure specifically tuned for mental-health dialogue, empathetic listening, and reflective inquiry.',
    status: 'In Development',
    category: 'intelligence',
    capabilities: [
      'Empathetic conversational flow with non-judgmental reflective listening',
      'Clinical grounding in evidence-based frameworks (CBT, ACT, Mindfulness)',
      'Multi-turn stateful dialogue with real-time safety interceptors',
      'Custom system personality tuning for brand differentiation',
      'Streaming token generation via Server-Sent Events (SSE) or WebSockets'
    ],
    integrationMethod: 'WebSocket streaming, REST streaming endpoints, iOS/Android SDKs',
    apiEndpointExample: 'POST /v1/converse/messages',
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
      latencyTier: '< 300ms First Token',
      throughputTarget: '12,000 concurrent streams',
      encryptionLevel: 'End-to-End TLS 1.3, Ephemeral processing option',
      auditLogging: true
    }
  },
  {
    id: 'verify',
    name: 'PAMHA-Verify',
    code: 'VERIFY-08',
    tagline: 'Therapist & Professional Verification',
    description: 'Supports mental-health professional identity, clinical qualification, statutory registration, and continuous good-standing verification for marketplaces.',
    status: 'Reference Available',
    category: 'governance',
    capabilities: [
      'Automated registry lookup across regional regulatory bodies (GMC, HCPC, BACP, State Boards)',
      'Cryptographic credential attestation and continuous license monitoring',
      'Automated sanctions, suspension, and disciplinary history checking',
      'Secure document OCR and credential forensics',
      'Instant verification badge API for therapy marketplaces and healthcare apps'
    ],
    integrationMethod: 'REST API, Webhook alert bus, Verification Widget SDK',
    apiEndpointExample: 'POST /v1/verify/credential',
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
      latencyTier: '< 800ms (Live Registry Sync)',
      throughputTarget: '1,000 checks/sec',
      encryptionLevel: 'Zero-Knowledge Credential Proofs',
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
    description: 'Enterprise gateway managing authenticated access, zero-trust cryptographic isolation, data governance policies, and API routing.',
    components: [
      { name: 'Secure REST & gRPC APIs', type: 'Protocol Layer', description: 'Sub-millisecond API gateways with automated rate limiting and schema validation.', status: 'Active' as const },
      { name: 'Native Platform SDKs', type: 'iOS, Android, React, Node, Python', description: 'Client-side and server-side libraries with built-in retry and streaming support.', status: 'Active' as const },
      { name: 'Tenant Isolation Engine', type: 'Cryptographic Boundary', description: 'Hardware-backed multi-tenant isolation guaranteeing zero cross-organization leakage.', status: 'Active' as const },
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
      { name: 'PAMHA-Memory', type: 'Context Continuity', description: 'Consent-governed memory store with granular revocation.', status: 'In Development' as const },
      { name: 'PAMHA-Safety', type: 'Guardrail System', description: 'Provider-gated risk and host escalation boundaries.', status: 'In Development' as const },
      { name: 'PAMHA-Adapt', type: 'Personalisation Engine', description: 'Calibrates tone and depth to user cognitive state.', status: 'In Development' as const },
      { name: 'PAMHA-Converse', type: 'Dialogue Engine', description: 'Conversation adapter requiring external generation and safety providers.', status: 'In Development' as const },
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

import { EnterpriseEnquiryData, ContactFormData, InvestorEnquiryData, PamhaModule } from '../types/pamha';

export function isValidEmail(email: string): boolean {
  if (!email || typeof email !== 'string') return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

export function validateEnterpriseEnquiry(data: Partial<EnterpriseEnquiryData>): {
  isValid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  if (!data.organizationName || data.organizationName.trim().length < 2) {
    errors.organizationName = 'Organization name must be at least 2 characters';
  }

  if (!data.contactPerson || data.contactPerson.trim().length < 2) {
    errors.contactPerson = 'Contact person name is required';
  }

  if (!data.workEmail || !isValidEmail(data.workEmail)) {
    errors.workEmail = 'Please provide a valid work email address';
  }

  if (!data.organizationType || data.organizationType.trim() === '') {
    errors.organizationType = 'Please select an organization type';
  }

  if (!data.country || data.country.trim().length < 2) {
    errors.country = 'Country is required';
  }

  if (!data.intendedUseCase || data.intendedUseCase.trim() === '') {
    errors.intendedUseCase = 'Please select your intended use case';
  }

  if (!data.expectedIntegrationRequirements || data.expectedIntegrationRequirements.trim() === '') {
    errors.expectedIntegrationRequirements = 'Please select integration requirements';
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = 'Please provide details of your project (at least 10 characters)';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

export function validateContactForm(data: Partial<ContactFormData>): {
  isValid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = 'Full name is required';
  }

  if (!data.workEmail || !isValidEmail(data.workEmail)) {
    errors.workEmail = 'A valid work email is required';
  }

  if (!data.organization || data.organization.trim().length < 2) {
    errors.organization = 'Organization name is required';
  }

  if (!data.subject || data.subject.trim().length < 3) {
    errors.subject = 'Subject is required (at least 3 characters)';
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

export function validateInvestorEnquiry(data: Partial<InvestorEnquiryData>): {
  isValid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  if (!data.investorName || data.investorName.trim().length < 2) {
    errors.investorName = 'Full name is required (at least 2 characters)';
  }

  if (!data.workEmail || !isValidEmail(data.workEmail)) {
    errors.workEmail = 'Please provide a valid work email address';
  }

  if (!data.firmOrOrganization || data.firmOrOrganization.trim().length < 2) {
    errors.firmOrOrganization = 'Firm, fund, or entity name is required';
  }

  if (!data.investorType || data.investorType.trim() === '') {
    errors.investorType = 'Please select an investor profile';
  }

  if (!data.jurisdiction || data.jurisdiction.trim().length < 2) {
    errors.jurisdiction = 'Jurisdiction or country is required';
  }

  if (!data.indicativeInterest || data.indicativeInterest.trim() === '') {
    errors.indicativeInterest = 'Please select an indicative participation range';
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = 'Please include a brief note or investment thesis (at least 10 characters)';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

export function filterModulesByCategory(
  modules: PamhaModule[],
  category: 'all' | 'operational' | 'in_development' | 'governance' | 'intelligence'
): PamhaModule[] {
  if (category === 'all') return modules;
  if (category === 'operational') return modules.filter(m => m.status === 'Operational' || m.status === 'Reference Available');
  if (category === 'in_development') return modules.filter(m => m.status === 'In Development');
  if (category === 'governance') return modules.filter(m => m.category === 'governance');
  if (category === 'intelligence') return modules.filter(m => m.category === 'intelligence' || m.category === 'core');
  return modules;
}

export function generateSimulationResponse(moduleId: string, payload: Record<string, unknown>): {
  statusCode: number;
  statusText: string;
  latencyMs: number;
  headers: Record<string, string>;
  data: Record<string, unknown>;
} {
  const now = new Date().toISOString();
  const requestId = 'req_' + Math.random().toString(36).substring(2, 10);

  const baseHeaders = {
    'content-type': 'application/json; charset=utf-8',
    'x-pamha-request-id': requestId,
    'x-pamha-module': moduleId,
    'x-pamha-tenant-isolation': 'verified_enclave',
    'x-pamha-latency-tier': 'enterprise_accelerated',
    'date': now
  };

  switch (moduleId) {
    case 'converse':
      return {
        statusCode: 200,
        statusText: 'OK',
        latencyMs: 142,
        headers: baseHeaders,
        data: {
          request_id: requestId,
          module: 'PAMHA-Converse',
          status: 'success',
          role: 'assistant',
          content: 'I hear how much pressure you are holding right now. When multiple deadlines converge, our nervous system naturally triggers a heightened alert state. Let us break this down into one manageable piece. What is the single most urgent matter currently demanding your focus?',
          affective_indicators: ['acute_workload_strain', 'heightened_vigilance'],
          safety_assessment: {
            risk_markers_detected: 0,
            boundary_clear: true,
            therapeutic_orientation: payload.therapeutic_orientation || 'cbt_reflective'
          },
          generated_at: now
        }
      };

    case 'score':
      return {
        statusCode: 200,
        statusText: 'OK',
        latencyMs: 88,
        headers: baseHeaders,
        data: {
          request_id: requestId,
          module: 'PAMHA-Score',
          composite_score: 76.4,
          dimensions: {
            resilience: 81.2,
            affective_balance: 72.0,
            energy_stability: 74.8,
            cognitive_clarity: 77.6
          },
          trajectory: 'improving',
          variance_stability: 'normal',
          evaluated_window_days: 14,
          generated_at: now
        }
      };

    case 'insights':
      return {
        statusCode: 200,
        statusText: 'OK',
        latencyMs: 210,
        headers: baseHeaders,
        data: {
          request_id: requestId,
          module: 'PAMHA-Insights',
          status: 'success',
          primary_pattern: 'Evening cognitive arousal negatively impacting morning restorative energy',
          identified_protective_factors: ['Consistent mid-day movement', 'Journaling consistency'],
          recommended_grounding_protocols: ['Progressive muscle relaxation before screen sunset', 'Worry postponement block'],
          evidence_citation: 'Evidence-informed behavioral synthesis index (v2026)',
          generated_at: now
        }
      };

    case 'safety':
      return {
        statusCode: 200,
        statusText: 'OK',
        latencyMs: 38,
        headers: baseHeaders,
        data: {
          request_id: requestId,
          module: 'PAMHA-Safety',
          status: 'verified_safe',
          risk_detected: false,
          risk_level: 'none',
          confidence: 0.998,
          escalation_required: false,
          boundary_rules_checked: ['self_harm', 'violence', 'medical_advice_boundary', 'crisis_markers'],
          generated_at: now
        }
      };

    case 'verify':
      return {
        statusCode: 200,
        statusText: 'OK',
        latencyMs: 310,
        headers: baseHeaders,
        data: {
          request_id: requestId,
          module: 'PAMHA-Verify',
          status: 'verified_active',
          registry: 'BACP_UK',
          license_verified: true,
          standing: 'good_standing',
          disciplinary_records: 0,
          verified_timestamp: now
        }
      };

    default:
      return {
        statusCode: 200,
        statusText: 'OK',
        latencyMs: 120,
        headers: baseHeaders,
        data: {
          request_id: requestId,
          module: moduleId,
          status: 'simulated_ok',
          message: 'Endpoint simulated successfully in PAMHA Developer Enclave',
          generated_at: now
        }
      };
  }
}

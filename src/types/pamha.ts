export type PageId = 
  | 'home' 
  | 'platform' 
  | 'technology' 
  | 'solutions' 
  | 'developers' 
  | 'pricing'
  | 'trust'
  | 'resources'
  | 'enterprise' 
  | 'investors'
  | 'about' 
  | 'contact'
  | 'docs';

export type ModuleStatus = 'Reference Available' | 'Partially Implemented' | 'Architectural Boundary' | 'Not Implemented' | 'In Development' | 'Planned';

export interface PamhaModule {
  id: string;
  name: string;
  code: string;
  tagline: string;
  description: string;
  status: ModuleStatus;
  category: 'core' | 'intelligence' | 'context' | 'governance';
  capabilities: string[];
  integrationMethod: string;
  apiEndpointExample: string;
  sampleRequest: Record<string, unknown>;
  sampleResponse: Record<string, unknown>;
  technicalDetails: {
    latencyTier: string;
    throughputTarget: string;
    encryptionLevel: string;
    auditLogging: boolean;
  };
}

export interface ArchitectureLayer {
  level: number;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  components: {
    name: string;
    type: string;
    description: string;
    status: ModuleStatus | 'Active';
  }[];
}

export interface SolutionItem {
  id: string;
  customerType: string;
  headline: string;
  problem: string;
  pamhaCapability: string;
  integrationApproach: string;
  potentialBenefits: string[];
  recommendedModules: string[];
}

export interface UseCaseItem {
  id: string;
  title: string;
  targetAudience: string;
  description: string;
  valueDelivered: string;
  keyModules: string[];
}

export interface EnterpriseEnquiryData {
  organizationName: string;
  contactPerson: string;
  workEmail: string;
  organizationType: string;
  country: string;
  intendedUseCase: string;
  expectedIntegrationRequirements: string;
  message: string;
}

export interface ContactFormData {
  fullName: string;
  workEmail: string;
  organization: string;
  inquiryType: 'general' | 'enterprise' | 'developers' | 'licensing' | 'research' | 'early_access' | 'partnership' | 'media';
  subject: string;
  message: string;
}

export interface InvestorEnquiryData {
  investorName: string;
  workEmail: string;
  firmOrOrganization: string;
  investorType: string;
  jurisdiction: string;
  indicativeInterest: string;
  message: string;
}

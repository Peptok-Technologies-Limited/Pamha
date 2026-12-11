import type { ContactFormData, EnterpriseEnquiryData } from '../types/pamha.ts';
import {
  INVESTOR_RECIPIENT_EMAIL,
  escapeHtml,
  sanitizeHeaderLine
} from './investorEmail.ts';

const VALID_INQUIRY_TYPES: Record<ContactFormData['inquiryType'], string> = {
  general: 'General Corporate Enquiry',
  enterprise: 'Future Enterprise Integration',
  developers: 'Developer Architecture & Early Integration',
  licensing: 'Proposed Licensing Discussion',
  research: 'Research & Validation Partnership',
  early_access: 'Early Access Waitlist',
  partnership: 'Development Partnership',
  media: 'Media, Press & Analyst Relations'
};

function isValidEmailFormat(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

export function validateContactPayloadServer(body: unknown): {
  isValid: boolean;
  errors: Record<string, string>;
  sanitized?: ContactFormData;
} {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {
      isValid: false,
      errors: { form: 'Invalid request payload' }
    };
  }

  const record = body as Record<string, unknown>;
  const getString = (key: string): string =>
    typeof record[key] === 'string' ? (record[key] as string).trim() : '';

  const fullName = getString('fullName');
  const workEmail = getString('workEmail');
  const organization = getString('organization');
  const inquiryTypeRaw = getString('inquiryType');
  const subject = getString('subject');
  const message = getString('message');

  const errors: Record<string, string> = {};

  if (fullName.length < 2 || fullName.length > 120) {
    errors.fullName = 'Full name must be between 2 and 120 characters';
  }
  if (!isValidEmailFormat(workEmail) || workEmail.length > 254) {
    errors.workEmail = 'Please provide a valid corporate email address';
  }
  if (organization.length < 2 || organization.length > 160) {
    errors.organization = 'Organisation name must be between 2 and 160 characters';
  }
  if (!Object.prototype.hasOwnProperty.call(VALID_INQUIRY_TYPES, inquiryTypeRaw)) {
    errors.inquiryType = 'Please select a valid inquiry department';
  }
  if (subject.length < 3 || subject.length > 200) {
    errors.subject = 'Subject must be between 3 and 200 characters';
  }
  if (message.length < 10 || message.length > 4000) {
    errors.message = 'Message must be between 10 and 4000 characters';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    errors: {},
    sanitized: {
      fullName,
      workEmail,
      organization,
      inquiryType: inquiryTypeRaw as ContactFormData['inquiryType'],
      subject,
      message
    }
  };
}

export function buildContactEmailPayload(
  data: ContactFormData,
  referenceId: string,
  fromEmail: string = 'PAMHA Communications <onboarding@resend.dev>'
) {
  const departmentLabel = VALID_INQUIRY_TYPES[data.inquiryType] || data.inquiryType;
  const safeSubject = sanitizeHeaderLine(data.subject);
  const safeOrg = sanitizeHeaderLine(data.organization);
  const safeReplyTo = sanitizeHeaderLine(data.workEmail);
  const subject = `[PAMHA Contact · ${departmentLabel}] ${safeSubject} — ${safeOrg} (${referenceId})`;

  const html = `
<!doctype html>
<html>
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #070B14; color: #E2E8F0; padding: 24px; margin: 0;">
    <div style="max-width: 640px; margin: 0 auto; background-color: #0B1120; border: 1px solid #1E293B; border-radius: 12px; padding: 28px;">
      <div style="font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #818CF8; font-weight: 600; margin-bottom: 6px;">
        Peptok Technologies Limited · Direct Contact
      </div>
      <h1 style="font-size: 20px; color: #FFFFFF; margin: 0 0 16px 0;">
        New Contact Message (${escapeHtml(referenceId)})
      </h1>
      <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 20px;">
        <tr>
          <td style="padding: 8px 0; color: #94A3B8; width: 170px; border-bottom: 1px solid #1E293B;">Full Name</td>
          <td style="padding: 8px 0; color: #FFFFFF; font-weight: 600; border-bottom: 1px solid #1E293B;">${escapeHtml(data.fullName)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Corporate Email</td>
          <td style="padding: 8px 0; color: #818CF8; border-bottom: 1px solid #1E293B;">${escapeHtml(data.workEmail)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Organisation</td>
          <td style="padding: 8px 0; color: #FFFFFF; border-bottom: 1px solid #1E293B;">${escapeHtml(data.organization)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Department</td>
          <td style="padding: 8px 0; color: #34D399; font-weight: 600; border-bottom: 1px solid #1E293B;">${escapeHtml(departmentLabel)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Subject</td>
          <td style="padding: 8px 0; color: #FFFFFF; border-bottom: 1px solid #1E293B;">${escapeHtml(data.subject)}</td>
        </tr>
      </table>
      <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: #94A3B8; margin-bottom: 8px;">
        Message Details
      </div>
      <div style="background-color: #070B14; border: 1px solid #1E293B; border-radius: 8px; padding: 14px; font-size: 13px; line-height: 1.6; color: #E2E8F0; white-space: pre-wrap;">${escapeHtml(data.message)}</div>
    </div>
  </body>
</html>`.trim();

  const text = [
    `New Contact Message (${referenceId})`,
    `------------------------------------------------`,
    `Full Name: ${data.fullName}`,
    `Corporate Email: ${data.workEmail}`,
    `Organisation: ${data.organization}`,
    `Department: ${departmentLabel}`,
    `Subject: ${data.subject}`,
    ``,
    `Message Details:`,
    data.message
  ].join('\n');

  return {
    from: fromEmail,
    to: [INVESTOR_RECIPIENT_EMAIL],
    reply_to: safeReplyTo,
    subject,
    html,
    text
  };
}

export function validateEnterprisePayloadServer(body: unknown): {
  isValid: boolean;
  errors: Record<string, string>;
  sanitized?: EnterpriseEnquiryData;
} {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {
      isValid: false,
      errors: { form: 'Invalid request payload' }
    };
  }

  const record = body as Record<string, unknown>;
  const getString = (key: string): string =>
    typeof record[key] === 'string' ? (record[key] as string).trim() : '';

  const organizationName = getString('organizationName');
  const contactPerson = getString('contactPerson');
  const workEmail = getString('workEmail');
  const organizationType = getString('organizationType');
  const country = getString('country');
  const intendedUseCase = getString('intendedUseCase');
  const expectedIntegrationRequirements = getString('expectedIntegrationRequirements');
  const message = getString('message');

  const errors: Record<string, string> = {};

  if (organizationName.length < 2 || organizationName.length > 160) {
    errors.organizationName = 'Organisation name must be between 2 and 160 characters';
  }
  if (contactPerson.length < 2 || contactPerson.length > 120) {
    errors.contactPerson = 'Contact person name must be between 2 and 120 characters';
  }
  if (!isValidEmailFormat(workEmail) || workEmail.length > 254) {
    errors.workEmail = 'Please provide a valid work email address';
  }
  if (organizationType.length === 0 || organizationType.length > 160) {
    errors.organizationType = 'Please select an organisation type';
  }
  if (country.length < 2 || country.length > 120) {
    errors.country = 'Country / jurisdiction must be between 2 and 120 characters';
  }
  if (intendedUseCase.length === 0 || intendedUseCase.length > 200) {
    errors.intendedUseCase = 'Please select your intended use case';
  }
  if (expectedIntegrationRequirements.length === 0 || expectedIntegrationRequirements.length > 200) {
    errors.expectedIntegrationRequirements = 'Please select deployment environment';
  }
  if (message.length < 10 || message.length > 4000) {
    errors.message = 'Please provide project scope details between 10 and 4000 characters';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    errors: {},
    sanitized: {
      organizationName,
      contactPerson,
      workEmail,
      organizationType,
      country,
      intendedUseCase,
      expectedIntegrationRequirements,
      message
    }
  };
}

export function buildEnterpriseEmailPayload(
  data: EnterpriseEnquiryData,
  referenceId: string,
  fromEmail: string = 'PAMHA Enterprise Solutions <onboarding@resend.dev>'
) {
  const safeOrg = sanitizeHeaderLine(data.organizationName);
  const safeContact = sanitizeHeaderLine(data.contactPerson);
  const safeReplyTo = sanitizeHeaderLine(data.workEmail);
  const subject = `[Enterprise Licensing Enquiry] ${safeOrg} — ${safeContact} (${referenceId})`;

  const html = `
<!doctype html>
<html>
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #070B14; color: #E2E8F0; padding: 24px; margin: 0;">
    <div style="max-width: 640px; margin: 0 auto; background-color: #0B1120; border: 1px solid #1E293B; border-radius: 12px; padding: 28px;">
      <div style="font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #818CF8; font-weight: 600; margin-bottom: 6px;">
        Peptok Technologies Limited · Enterprise Solutions
      </div>
      <h1 style="font-size: 20px; color: #FFFFFF; margin: 0 0 16px 0;">
        New Enterprise Integration Enquiry (${escapeHtml(referenceId)})
      </h1>
      <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 20px;">
        <tr>
          <td style="padding: 8px 0; color: #94A3B8; width: 190px; border-bottom: 1px solid #1E293B;">Organisation Name</td>
          <td style="padding: 8px 0; color: #FFFFFF; font-weight: 600; border-bottom: 1px solid #1E293B;">${escapeHtml(data.organizationName)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Contact Person</td>
          <td style="padding: 8px 0; color: #FFFFFF; border-bottom: 1px solid #1E293B;">${escapeHtml(data.contactPerson)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Corporate Work Email</td>
          <td style="padding: 8px 0; color: #818CF8; border-bottom: 1px solid #1E293B;">${escapeHtml(data.workEmail)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Organisation Type</td>
          <td style="padding: 8px 0; color: #FFFFFF; border-bottom: 1px solid #1E293B;">${escapeHtml(data.organizationType)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Jurisdiction</td>
          <td style="padding: 8px 0; color: #FFFFFF; border-bottom: 1px solid #1E293B;">${escapeHtml(data.country)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Intended Use Case</td>
          <td style="padding: 8px 0; color: #34D399; font-weight: 600; border-bottom: 1px solid #1E293B;">${escapeHtml(data.intendedUseCase)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Deployment Environment</td>
          <td style="padding: 8px 0; color: #FFFFFF; border-bottom: 1px solid #1E293B;">${escapeHtml(data.expectedIntegrationRequirements)}</td>
        </tr>
      </table>
      <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: #94A3B8; margin-bottom: 8px;">
        Project Scope &amp; Technical Details
      </div>
      <div style="background-color: #070B14; border: 1px solid #1E293B; border-radius: 8px; padding: 14px; font-size: 13px; line-height: 1.6; color: #E2E8F0; white-space: pre-wrap;">${escapeHtml(data.message)}</div>
    </div>
  </body>
</html>`.trim();

  const text = [
    `New Enterprise Integration Enquiry (${referenceId})`,
    `------------------------------------------------`,
    `Organisation Name: ${data.organizationName}`,
    `Contact Person: ${data.contactPerson}`,
    `Corporate Work Email: ${data.workEmail}`,
    `Organisation Type: ${data.organizationType}`,
    `Jurisdiction: ${data.country}`,
    `Intended Use Case: ${data.intendedUseCase}`,
    `Deployment Environment: ${data.expectedIntegrationRequirements}`,
    ``,
    `Project Scope & Technical Details:`,
    data.message
  ].join('\n');

  return {
    from: fromEmail,
    to: [INVESTOR_RECIPIENT_EMAIL],
    reply_to: safeReplyTo,
    subject,
    html,
    text
  };
}

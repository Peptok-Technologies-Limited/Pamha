import type { InvestorEnquiryData } from '../types/pamha.ts';

export const INVESTOR_RECIPIENT_EMAIL = 'support@mypeptok.com';

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeHeaderLine(input: string): string {
  return input.replace(/[\r\n]+/g, ' ').trim();
}

function isValidEmailFormat(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

export function validateInvestorPayloadServer(body: unknown): {
  isValid: boolean;
  errors: Record<string, string>;
  sanitized?: InvestorEnquiryData;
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

  const investorName = getString('investorName');
  const workEmail = getString('workEmail');
  const firmOrOrganization = getString('firmOrOrganization');
  const investorType = getString('investorType');
  const jurisdiction = getString('jurisdiction');
  const indicativeInterest = getString('indicativeInterest');
  const message = getString('message');

  const errors: Record<string, string> = {};

  if (investorName.length < 2 || investorName.length > 120) {
    errors.investorName = 'Full name must be between 2 and 120 characters';
  }
  if (!isValidEmailFormat(workEmail) || workEmail.length > 254) {
    errors.workEmail = 'Please provide a valid work email address';
  }
  if (firmOrOrganization.length < 2 || firmOrOrganization.length > 160) {
    errors.firmOrOrganization = 'Firm, fund, or entity name must be between 2 and 160 characters';
  }
  if (investorType.length === 0 || investorType.length > 120) {
    errors.investorType = 'Please select an investor profile';
  }
  if (jurisdiction.length < 2 || jurisdiction.length > 120) {
    errors.jurisdiction = 'Jurisdiction or country must be between 2 and 120 characters';
  }
  if (indicativeInterest.length === 0 || indicativeInterest.length > 120) {
    errors.indicativeInterest = 'Please select an indicative participation range';
  }
  if (message.length < 10 || message.length > 4000) {
    errors.message = 'Please include discussion notes between 10 and 4000 characters';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    errors: {},
    sanitized: {
      investorName,
      workEmail,
      firmOrOrganization,
      investorType,
      jurisdiction,
      indicativeInterest,
      message
    }
  };
}

export function buildInvestorEmailPayload(
  data: InvestorEnquiryData,
  referenceId: string,
  fromEmail: string = 'PAMHA Investor Relations <onboarding@resend.dev>'
) {
  const safeFirm = sanitizeHeaderLine(data.firmOrOrganization);
  const safeName = sanitizeHeaderLine(data.investorName);
  const safeReplyTo = sanitizeHeaderLine(data.workEmail);
  const subject = `[Pre-Seed Investor Enquiry] ${safeFirm} — ${safeName} (${referenceId})`;

  const html = `
<!doctype html>
<html>
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #070B14; color: #E2E8F0; padding: 24px; margin: 0;">
    <div style="max-width: 640px; margin: 0 auto; background-color: #0B1120; border: 1px solid #1E293B; border-radius: 12px; padding: 28px;">
      <div style="font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #818CF8; font-weight: 600; margin-bottom: 6px;">
        Peptok Pre-Seed Fundraising · Investor Relations
      </div>
      <h1 style="font-size: 20px; color: #FFFFFF; margin: 0 0 16px 0;">
        New Pre-Seed Investor Enquiry (${escapeHtml(referenceId)})
      </h1>
      <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 20px;">
        <tr>
          <td style="padding: 8px 0; color: #94A3B8; width: 170px; border-bottom: 1px solid #1E293B;">Full Name</td>
          <td style="padding: 8px 0; color: #FFFFFF; font-weight: 600; border-bottom: 1px solid #1E293B;">${escapeHtml(data.investorName)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Work Email</td>
          <td style="padding: 8px 0; color: #818CF8; border-bottom: 1px solid #1E293B;">${escapeHtml(data.workEmail)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Firm / Entity</td>
          <td style="padding: 8px 0; color: #FFFFFF; border-bottom: 1px solid #1E293B;">${escapeHtml(data.firmOrOrganization)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Investor Profile</td>
          <td style="padding: 8px 0; color: #FFFFFF; border-bottom: 1px solid #1E293B;">${escapeHtml(data.investorType)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Jurisdiction</td>
          <td style="padding: 8px 0; color: #FFFFFF; border-bottom: 1px solid #1E293B;">${escapeHtml(data.jurisdiction)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Indicative Range</td>
          <td style="padding: 8px 0; color: #34D399; font-weight: 600; border-bottom: 1px solid #1E293B;">${escapeHtml(data.indicativeInterest)}</td>
        </tr>
      </table>
      <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: #94A3B8; margin-bottom: 8px;">
        Investment Focus &amp; Discussion Notes
      </div>
      <div style="background-color: #070B14; border: 1px solid #1E293B; border-radius: 8px; padding: 14px; font-size: 13px; line-height: 1.6; color: #E2E8F0; white-space: pre-wrap;">${escapeHtml(data.message)}</div>
    </div>
  </body>
</html>`.trim();

  const text = [
    `New Pre-Seed Investor Enquiry (${referenceId})`,
    `------------------------------------------------`,
    `Full Name: ${data.investorName}`,
    `Work Email: ${data.workEmail}`,
    `Firm / Entity: ${data.firmOrOrganization}`,
    `Investor Profile: ${data.investorType}`,
    `Jurisdiction: ${data.jurisdiction}`,
    `Indicative Allocation Range: ${data.indicativeInterest}`,
    ``,
    `Investment Focus & Discussion Notes:`,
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

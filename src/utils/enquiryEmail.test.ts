import test from 'node:test';
import assert from 'node:assert/strict';
import { INVESTOR_RECIPIENT_EMAIL } from './investorEmail';
import {
  validateContactPayloadServer,
  buildContactEmailPayload,
  validateEnterprisePayloadServer,
  buildEnterpriseEmailPayload
} from './enquiryEmail';

test('validateContactPayloadServer validates required fields and inquiry department', () => {
  const bad = validateContactPayloadServer({
    fullName: 'A',
    workEmail: 'invalid',
    inquiryType: 'unknown_dept'
  });
  assert.equal(bad.isValid, false);
  assert.ok(bad.errors.fullName);
  assert.ok(bad.errors.workEmail);
  assert.ok(bad.errors.inquiryType);

  const nonObject = validateContactPayloadServer([]);
  assert.equal(nonObject.isValid, false);

  const valid = validateContactPayloadServer({
    fullName: '  Marcus Vance ',
    workEmail: 'marcus@mindbridge.org',
    organization: 'MindBridge Health',
    inquiryType: 'licensing',
    subject: 'Commercial SDK Licensing',
    message: 'We would like to evaluate PAMHA conversational intelligence.'
  });
  assert.equal(valid.isValid, true);
  assert.equal(valid.sanitized?.fullName, 'Marcus Vance');
  assert.equal(valid.sanitized?.inquiryType, 'licensing');
});

test('contact inquiries route waitlist and development partnerships to their matching email labels', () => {
  for (const [inquiryType, expectedLabel] of [
    ['early_access', 'Early Access Waitlist'],
    ['partnership', 'Development Partnership'],
    ['research', 'Research & Validation Partnership']
  ] as const) {
    const payload = {
      fullName: 'Alex Morgan',
      workEmail: 'alex@example.org',
      organization: 'Example Research Group',
      inquiryType,
      subject: 'PAMHA collaboration',
      message: 'We would like to discuss development opportunities.'
    };
    const validated = validateContactPayloadServer(payload);
    assert.equal(validated.isValid, true, `${inquiryType} should be accepted`);
    const email = buildContactEmailPayload(payload, 'PAMHA-MSG-123456');
    assert.ok(email.subject.includes(expectedLabel));
  }
});

test('buildContactEmailPayload targets support@mypeptok.com and escapes HTML', () => {
  const payload = buildContactEmailPayload(
    {
      fullName: 'Marcus <script>',
      workEmail: 'marcus@mindbridge.org\r\nBcc: evil@example.com',
      organization: 'MindBridge\nHealth',
      inquiryType: 'enterprise',
      subject: 'VPC\r\nEvaluation',
      message: 'Testing <img src=x onerror=alert(1)> payload.'
    },
    'PAMHA-MSG-654321'
  );

  assert.deepEqual(payload.to, [INVESTOR_RECIPIENT_EMAIL]);
  assert.equal(payload.reply_to.includes('\n'), false);
  assert.equal(payload.subject.includes('\r'), false);
  assert.ok(payload.subject.includes('Future Enterprise Integration'));
  assert.ok(payload.subject.includes('PAMHA-MSG-654321'));
  assert.equal(payload.html.includes('<img'), false);
  assert.ok(payload.html.includes('&lt;img src=x onerror=alert(1)&gt;'));
});

test('validateEnterprisePayloadServer enforces required enterprise fields', () => {
  const bad = validateEnterprisePayloadServer({ organizationName: 'X', workEmail: 'bad' });
  assert.equal(bad.isValid, false);
  assert.ok(bad.errors.organizationName);
  assert.ok(bad.errors.workEmail);
  assert.ok(bad.errors.expectedIntegrationRequirements);

  const valid = validateEnterprisePayloadServer({
    organizationName: '  Apex Health Technologies ',
    contactPerson: 'Dr. Eleanor Vance',
    workEmail: 'e.vance@apexhealth.com',
    organizationType: 'Digital Mental-Health Platform',
    country: 'United Kingdom',
    intendedUseCase: 'Full-Stack Modular Infrastructure Deployment',
    expectedIntegrationRequirements: 'Dedicated Private VPC (AWS / GCP / Azure)',
    message: 'Looking for a dedicated AWS VPC enclave deployment in Q3.'
  });
  assert.equal(valid.isValid, true);
  assert.equal(valid.sanitized?.organizationName, 'Apex Health Technologies');
});

test('buildEnterpriseEmailPayload targets support@mypeptok.com and escapes HTML', () => {
  const payload = buildEnterpriseEmailPayload(
    {
      organizationName: 'Apex <Health>',
      contactPerson: 'Dr. Vance',
      workEmail: 'e.vance@apexhealth.com',
      organizationType: 'Digital Mental-Health Platform',
      country: 'United Kingdom',
      intendedUseCase: 'Dedicated VPC / Private Cloud Enclave',
      expectedIntegrationRequirements: 'HIPAA / GDPR Business Associate Agreement (BAA)',
      message: 'Scope includes <svg onload=alert(1)> integration.'
    },
    'PAMHA-ENT-987654'
  );

  assert.deepEqual(payload.to, [INVESTOR_RECIPIENT_EMAIL]);
  assert.equal(payload.reply_to, 'e.vance@apexhealth.com');
  assert.ok(payload.subject.includes('PAMHA-ENT-987654'));
  assert.equal(payload.html.includes('<svg'), false);
  assert.ok(payload.html.includes('&lt;svg onload=alert(1)&gt;'));
});

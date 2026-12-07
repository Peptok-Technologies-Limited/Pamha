import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidEmail,
  validateEnterpriseEnquiry,
  validateContactForm,
  filterModulesByCategory,
  generateSimulationResponse
} from './validation';
import { PAMHA_MODULES } from '../data/modules';

test('isValidEmail validates standard and invalid email addresses', () => {
  assert.equal(isValidEmail('cto@healthcorp.com'), true);
  assert.equal(isValidEmail('developer.lead@mindwell.org'), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidEmail(''), false);
  assert.equal(isValidEmail('missing@domain'), false);
});

test('validateEnterpriseEnquiry rejects incomplete data and passes valid submissions', () => {
  const invalid = validateEnterpriseEnquiry({
    organizationName: '',
    contactPerson: 'Alex',
    workEmail: 'bad-email'
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.organizationName);
  assert.ok(invalid.errors.workEmail);
  assert.ok(invalid.errors.organizationType);

  const valid = validateEnterpriseEnquiry({
    organizationName: 'Global Wellness Labs',
    contactPerson: 'Dr. Sarah Chen',
    workEmail: 'sarah.chen@globalwellness.io',
    organizationType: 'Digital Health Platform',
    country: 'United Kingdom',
    intendedUseCase: 'Mental-health AI Assistant integration',
    expectedIntegrationRequirements: 'REST APIs & SDKs',
    message: 'We want to integrate PAMHA-Converse and PAMHA-Safety into our patient wellbeing portal.'
  });
  assert.equal(valid.isValid, true);
  assert.equal(Object.keys(valid.errors).length, 0);
});

test('validateContactForm checks required fields properly', () => {
  const invalid = validateContactForm({ fullName: 'A' });
  assert.equal(invalid.isValid, false);

  const valid = validateContactForm({
    fullName: 'Marcus Vance',
    workEmail: 'marcus@peptok.tech',
    organization: 'Peptok Technologies',
    subject: 'Partnership Inquiry',
    message: 'We are inquiring about enterprise licensing for our upcoming digital wellness deployment.'
  });
  assert.equal(valid.isValid, true);
});

test('filterModulesByCategory correctly filters operational and development modules', () => {
  const operational = filterModulesByCategory(PAMHA_MODULES, 'operational');
  assert.ok(operational.length > 0);
  assert.ok(operational.every(m => m.status === 'Operational'));

  const inDev = filterModulesByCategory(PAMHA_MODULES, 'in_development');
  assert.ok(inDev.length > 0);
  assert.ok(inDev.every(m => m.status === 'In Development'));

  const all = filterModulesByCategory(PAMHA_MODULES, 'all');
  assert.equal(all.length, PAMHA_MODULES.length);
});

test('generateSimulationResponse outputs realistic structured headers and payload', () => {
  const converseSim = generateSimulationResponse('converse', { therapeutic_orientation: 'cbt_reflective' });
  assert.equal(converseSim.statusCode, 200);
  assert.equal(converseSim.data.module, 'PAMHA-Converse');
  assert.ok(converseSim.latencyMs > 0);
  assert.ok(converseSim.headers['x-pamha-request-id']);

  const safetySim = generateSimulationResponse('safety', {});
  assert.equal(safetySim.data.module, 'PAMHA-Safety');
  assert.equal(safetySim.data.status, 'verified_safe');
});

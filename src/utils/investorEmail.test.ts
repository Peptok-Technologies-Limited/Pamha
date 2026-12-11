import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INVESTOR_RECIPIENT_EMAIL,
  escapeHtml,
  sanitizeHeaderLine,
  validateInvestorPayloadServer,
  buildInvestorEmailPayload
} from './investorEmail';

test('escapeHtml neutralizes HTML injection characters', () => {
  const dirty = `<script>alert("xss")</script> & 'quote'`;
  const clean = escapeHtml(dirty);
  assert.equal(clean.includes('<script>'), false);
  assert.equal(clean, '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#39;quote&#39;');
});

test('sanitizeHeaderLine strips CR and LF characters to prevent header injection', () => {
  assert.equal(sanitizeHeaderLine("Name\r\nBcc: attacker@evil.com"), 'Name Bcc: attacker@evil.com');
});

test('validateInvestorPayloadServer enforces types, lengths, and required fields', () => {
  const bad = validateInvestorPayloadServer({ investorName: 'X', workEmail: 'bad' });
  assert.equal(bad.isValid, false);
  assert.ok(bad.errors.investorName);
  assert.ok(bad.errors.workEmail);

  const nonObject = validateInvestorPayloadServer(null);
  assert.equal(nonObject.isValid, false);

  const valid = validateInvestorPayloadServer({
    investorName: '  Clara Thorne  ',
    workEmail: 'clara@northbridge.vc',
    firmOrOrganization: 'Northbridge Ventures',
    investorType: 'Venture Capital / Pre-Seed Fund',
    jurisdiction: 'United Kingdom',
    indicativeInterest: '£50,000 – £150,000',
    message: 'Interested in reviewing the pre-seed briefing materials.'
  });
  assert.equal(valid.isValid, true);
  assert.equal(valid.sanitized?.investorName, 'Clara Thorne');
});

test('buildInvestorEmailPayload targets support@mypeptok.com and escapes HTML', () => {
  const payload = buildInvestorEmailPayload(
    {
      investorName: 'Clara <Admin>',
      workEmail: 'clara@northbridge.vc',
      firmOrOrganization: 'Northbridge Ventures',
      investorType: 'Venture Capital / Pre-Seed Fund',
      jurisdiction: 'United Kingdom',
      indicativeInterest: '£50,000 – £150,000',
      message: 'Line 1\n<img src=x onerror=alert(1)>'
    },
    'PAMHA-INV-123456'
  );

  assert.deepEqual(payload.to, [INVESTOR_RECIPIENT_EMAIL]);
  assert.equal(INVESTOR_RECIPIENT_EMAIL, 'support@mypeptok.com');
  assert.equal(payload.reply_to, 'clara@northbridge.vc');
  assert.ok(payload.subject.includes('PAMHA-INV-123456'));
  assert.equal(payload.html.includes('<img'), false);
  assert.ok(payload.html.includes('&lt;img src=x onerror=alert(1)&gt;'));
  assert.ok(payload.text.includes('Clara <Admin>'));
});

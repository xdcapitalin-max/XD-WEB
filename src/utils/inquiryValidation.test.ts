import assert from 'node:assert/strict';
import test from 'node:test';
import { validateInquiryDraft } from './inquiryValidation';

test('accepts a complete valid 5-field inquiry', () => {
  const result = validateInquiryDraft({
    fullName: '  Aarav   Mehta  ',
    email: 'AARAV@Example.COM ',
    countryCode: '+91',
    phoneNumber: '98200 12345',
    interest: 'Asset Management',
    message: 'Interested in learning more about XD Capital philosophy and areas of expertise.',
    website: '',
  });

  assert.equal(result.valid, true);
  assert.equal(result.isSpam, false);
  assert.equal(result.payload.fullName, 'Aarav Mehta');
  assert.equal(result.payload.email, 'aarav@example.com');
  assert.equal(result.payload.phone, '+91 98200 12345');
  assert.equal(result.payload.country, 'Unspecified');
});

test('flags honeypot spam submissions silently', () => {
  const result = validateInquiryDraft({
    fullName: 'Bot User',
    email: 'bot@example.com',
    countryCode: '+1',
    phoneNumber: '555 123 4567',
    interest: 'General Inquiries',
    message: 'Spam message longer than ten characters.',
    website: 'https://spam.example',
  });

  assert.equal(result.valid, false);
  assert.equal(result.isSpam, true);
});

test('rejects invalid email, short message, and unknown interest', () => {
  const result = validateInquiryDraft({
    fullName: 'R',
    email: 'not-an-email',
    countryCode: '+91',
    phoneNumber: '12',
    interest: 'Retail Signals',
    message: 'Hi',
    website: '',
  });

  assert.equal(result.valid, false);
  assert.equal(result.isSpam, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phoneNumber);
  assert.ok(result.errors.interest);
  assert.ok(result.errors.message);
});

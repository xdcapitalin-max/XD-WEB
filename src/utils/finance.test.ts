import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUSINESS_DISCIPLINES,
  filterDisciplines,
  generateWaitlistReference,
  validateWaitlistForm,
} from './finance';
import { getHashForPage, resolvePageFromHash } from './navigation';

test('resolvePageFromHash and getHashForPage map all five primary routes deterministically', () => {
  assert.equal(resolvePageFromHash(''), 'home');
  assert.equal(resolvePageFromHash('#home'), 'home');
  assert.equal(resolvePageFromHash('#philosophy'), 'philosophy');
  assert.equal(resolvePageFromHash('#our-philosophy'), 'philosophy');
  assert.equal(resolvePageFromHash('#what-we-do'), 'what-we-do');
  assert.equal(resolvePageFromHash('#about'), 'about');
  assert.equal(resolvePageFromHash('#about-xd-capital'), 'about');
  assert.equal(resolvePageFromHash('#private-access'), 'private-access');
  assert.equal(getHashForPage('what-we-do'), '#what-we-do');
});

test('filterDisciplines returns all four or filtered institutional categories', () => {
  assert.equal(filterDisciplines(BUSINESS_DISCIPLINES, 'All').length, 4);
  const banking = filterDisciplines(BUSINESS_DISCIPLINES, 'Investment Banking');
  assert.equal(banking.length, 1);
  assert.equal(banking[0].title, 'Investment Banking');
});

test('validateWaitlistForm rejects invalid or unacknowledged submissions and passes valid ones', () => {
  const invalid = validateWaitlistForm({
    fullName: 'A',
    email: 'invalid-email',
    applicantCategory: 'Individual',
    organization: '',
    jurisdiction: '',
    interestArea: 'Asset Management',
    message: 'Too short',
    acknowledgedNotice: false,
  });

  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.jurisdiction);
  assert.ok(invalid.errors.message);
  assert.ok(invalid.errors.acknowledgedNotice);

  const valid = validateWaitlistForm({
    fullName: 'Rohan Kulkarni',
    email: 'rohan@institutional-office.in',
    applicantCategory: 'Institution',
    organization: 'Kulkarni Family Office',
    jurisdiction: 'India',
    interestArea: 'Asset Management',
    message: 'Interested in learning more about XD CAPITAL and long-term governance.',
    acknowledgedNotice: true,
  });

  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('generateWaitlistReference outputs deterministic XDC-PA reference code', () => {
  assert.equal(generateWaitlistReference(17600012345), 'XDC-PA-12345');
});

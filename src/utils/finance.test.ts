import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUSINESS_DISCIPLINES,
  CONTACT_DIALOGUE_TOPICS,
  CONTACT_EMAIL,
  buildContactMailto,
  filterDisciplines,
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
  assert.equal(resolvePageFromHash('#contact'), 'contact');
  assert.equal(resolvePageFromHash('#private-access'), 'contact');
  assert.equal(getHashForPage('what-we-do'), '#what-we-do');
  assert.equal(getHashForPage('contact'), '#contact');
});

test('filterDisciplines returns all four or filtered institutional categories', () => {
  assert.equal(filterDisciplines(BUSINESS_DISCIPLINES, 'All').length, 4);
  const banking = filterDisciplines(BUSINESS_DISCIPLINES, 'Investment Banking');
  assert.equal(banking.length, 1);
  assert.equal(banking[0].title, 'Investment Banking');
});

test('buildContactMailto produces valid mailto links for xdcapital.in@gmail.com', () => {
  assert.equal(CONTACT_EMAIL, 'xdcapital.in@gmail.com');
  assert.equal(buildContactMailto(), 'mailto:xdcapital.in@gmail.com');
  assert.equal(
    buildContactMailto(CONTACT_DIALOGUE_TOPICS[0].subject),
    'mailto:xdcapital.in@gmail.com?subject=XD%20CAPITAL%20%E2%80%94%20Institutional%20Enquiry'
  );
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ABOUT_PARAGRAPHS,
  BRAND_IDENTITY,
  CAPABILITIES_DATA,
  CONTACT_DIALOGUE_TOPICS,
  CONTACT_EMAIL,
  INVESTMENT_APPROACH_STAGES,
  PHILOSOPHY_FUNDAMENTALS,
  buildContactMailto,
  filterCapabilities,
} from './finance';
import { getHashForPage, resolvePageFromHash } from './navigation';

test('resolvePageFromHash and getHashForPage map all XD Capital sections cleanly', () => {
  assert.equal(resolvePageFromHash(''), 'home');
  assert.equal(resolvePageFromHash('#home'), 'home');
  assert.equal(resolvePageFromHash('#philosophy'), 'philosophy');
  assert.equal(resolvePageFromHash('#our-philosophy'), 'philosophy');
  assert.equal(resolvePageFromHash('#capabilities'), 'capabilities');
  assert.equal(resolvePageFromHash('#what-we-do'), 'capabilities');
  assert.equal(resolvePageFromHash('#approach'), 'approach');
  assert.equal(resolvePageFromHash('#intelligence'), 'intelligence');
  assert.equal(resolvePageFromHash('#about'), 'about');
  assert.equal(resolvePageFromHash('#contact'), 'contact');
  assert.equal(getHashForPage('capabilities'), '#capabilities');
  assert.equal(getHashForPage('intelligence'), '#intelligence');
});

test('content arrays preserve exact required XD Capital divisions, principles, and stages', () => {
  assert.equal(BRAND_IDENTITY.status, 'Planning to Launch');
  assert.equal(PHILOSOPHY_FUNDAMENTALS.length, 3);
  assert.equal(CAPABILITIES_DATA.length, 3);
  assert.equal(INVESTMENT_APPROACH_STAGES.length, 4);
  assert.equal(ABOUT_PARAGRAPHS.length, 6);
  assert.equal(filterCapabilities(CAPABILITIES_DATA, 'All').length, 3);
  const prop = filterCapabilities(CAPABILITIES_DATA, 'Proprietary Trading');
  assert.equal(prop.length, 1);
  assert.equal(prop[0].focusAreas.length, 6);
});

test('buildContactMailto produces valid mailto links for xdcapital.in@gmail.com', () => {
  assert.equal(CONTACT_EMAIL, 'xdcapital.in@gmail.com');
  assert.equal(buildContactMailto(), 'mailto:xdcapital.in@gmail.com');
  assert.equal(
    buildContactMailto(CONTACT_DIALOGUE_TOPICS[0].subject),
    'mailto:xdcapital.in@gmail.com?subject=XD%20CAPITAL%20%E2%80%94%20General%20Enquiry'
  );
});

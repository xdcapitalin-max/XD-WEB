import test from 'node:test';
import assert from 'node:assert/strict';
import { getHashForPage, PRIMARY_NAV_ITEMS, resolvePageFromHash } from './navigation';
import { BRAND_PRINCIPLES, buildContactMailto, BUSINESS_DIVISIONS } from './finance';

test('navigation defines exact order: Home, What We Do, Calculator, Contact', () => {
  assert.equal(PRIMARY_NAV_ITEMS.length, 4);
  assert.deepEqual(
    PRIMARY_NAV_ITEMS.map((i) => i.id),
    ['home', 'what-we-do', 'calculator', 'contact']
  );
  assert.equal(resolvePageFromHash(''), 'home');
  assert.equal(resolvePageFromHash('#home'), 'home');
  assert.equal(resolvePageFromHash('#what-we-do'), 'what-we-do');
  assert.equal(resolvePageFromHash('#about'), 'what-we-do');
  assert.equal(resolvePageFromHash('#calculator'), 'calculator');
  assert.equal(resolvePageFromHash('#contact'), 'contact');
  assert.equal(getHashForPage('what-we-do'), '#what-we-do');
});

test('brand principles and divisions match XD Capital requirements', () => {
  assert.deepEqual(
    BRAND_PRINCIPLES.map((p) => p.label),
    ['Vision', 'Philosophy', 'Mission']
  );
  assert.deepEqual(
    BUSINESS_DIVISIONS.map((d) => d.title),
    ['Proprietary Trading', 'Investment Management']
  );
  const mailto = buildContactMailto('Investment Enquiry');
  assert.ok(mailto.startsWith('mailto:xdcapital.in@gmail.com?subject='));
});

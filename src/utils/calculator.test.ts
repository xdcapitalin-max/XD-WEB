import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateInvestmentGrowth,
  DEFAULT_CALCULATOR_INPUT,
  formatINR,
  formatINRCompact,
} from './calculator';

test('default annual compounding matches P * (1 + r)^n exactly', () => {
  const res = calculateInvestmentGrowth(DEFAULT_CALCULATOR_INPUT);
  const expected = 1000000 * Math.pow(1.1, 10);
  assert.ok(Math.abs(res.estimatedFinalValue - expected) < 0.01);
  assert.equal(res.totalAdditionalContributions, 0);
  assert.equal(res.totalContributedCapital, 1000000);
  assert.ok(Math.abs(res.totalEstimatedProfit - (expected - 1000000)) < 0.01);
  assert.equal(res.years.length, 10);
  assert.equal(Math.round(res.years[9].closingBalance), Math.round(expected));
});

test('semi-annual, quarterly, and monthly compounding increase final value monotonically', () => {
  const base = {
    initialInvestment: 1000000,
    annualRatePercent: 10,
    durationYears: 10,
    additionalYearlyInvestment: 0,
    contributionTiming: 'end' as const,
  };
  const ann = calculateInvestmentGrowth({ ...base, compoundingFrequency: 'annually' });
  const semi = calculateInvestmentGrowth({ ...base, compoundingFrequency: 'semi-annually' });
  const qtr = calculateInvestmentGrowth({ ...base, compoundingFrequency: 'quarterly' });
  const mon = calculateInvestmentGrowth({ ...base, compoundingFrequency: 'monthly' });

  assert.ok(semi.estimatedFinalValue > ann.estimatedFinalValue);
  assert.ok(qtr.estimatedFinalValue > semi.estimatedFinalValue);
  assert.ok(mon.estimatedFinalValue > qtr.estimatedFinalValue);

  const expectedMonthly = 1000000 * Math.pow(1 + 0.1 / 12, 120);
  assert.ok(Math.abs(mon.estimatedFinalValue - expectedMonthly) < 0.01);
});

test('beginning-of-year additional contributions compound one extra year over end-of-year', () => {
  const common = {
    initialInvestment: 1000000,
    annualRatePercent: 10,
    durationYears: 5,
    additionalYearlyInvestment: 100000,
    compoundingFrequency: 'annually' as const,
  };
  const beg = calculateInvestmentGrowth({ ...common, contributionTiming: 'beginning' });
  const end = calculateInvestmentGrowth({ ...common, contributionTiming: 'end' });

  assert.equal(beg.totalAdditionalContributions, 500000);
  assert.equal(end.totalAdditionalContributions, 500000);
  assert.ok(beg.estimatedFinalValue > end.estimatedFinalValue);

  // Verify year 1 explicitly
  assert.ok(Math.abs(beg.years[0].closingBalance - 1210000) < 0.01);
  assert.ok(Math.abs(beg.years[0].estimatedAnnualGrowth - 110000) < 0.01);
  assert.ok(Math.abs(end.years[0].closingBalance - 1200000) < 0.01);
  assert.ok(Math.abs(end.years[0].estimatedAnnualGrowth - 100000) < 0.01);
});

test('year-wise table balances chain continuously and sum cleanly to final profit', () => {
  const res = calculateInvestmentGrowth({
    initialInvestment: 2500000,
    annualRatePercent: 12,
    durationYears: 15,
    additionalYearlyInvestment: 200000,
    compoundingFrequency: 'quarterly',
    contributionTiming: 'beginning',
  });

  let summedGrowth = 0;
  let summedAdditional = 0;
  for (let i = 0; i < res.years.length; i++) {
    const row = res.years[i];
    if (i > 0) {
      assert.ok(Math.abs(row.openingBalance - res.years[i - 1].closingBalance) < 0.001);
    }
    const check = row.openingBalance + row.additionalInvestment + row.estimatedAnnualGrowth;
    assert.ok(Math.abs(check - row.closingBalance) < 0.001);
    summedGrowth += row.estimatedAnnualGrowth;
    summedAdditional += row.additionalInvestment;
  }

  assert.ok(Math.abs(summedGrowth - res.totalEstimatedProfit) < 0.01);
  assert.ok(Math.abs(summedAdditional - res.totalAdditionalContributions) < 0.01);
});

test('handles large amounts and zero rate cleanly with Indian currency formatting', () => {
  const zeroRate = calculateInvestmentGrowth({
    initialInvestment: 10000000,
    annualRatePercent: 0,
    durationYears: 5,
    additionalYearlyInvestment: 200000,
    compoundingFrequency: 'annually',
    contributionTiming: 'end',
  });
  assert.equal(zeroRate.estimatedFinalValue, 11000000);
  assert.equal(zeroRate.totalAdditionalContributions, 1000000);
  assert.equal(zeroRate.totalEstimatedProfit, 0);

  const large = calculateInvestmentGrowth({
    initialInvestment: 100000000,
    annualRatePercent: 10,
    durationYears: 20,
    additionalYearlyInvestment: 5000000,
    compoundingFrequency: 'annually',
    contributionTiming: 'end',
  });
  assert.ok(Number.isFinite(large.estimatedFinalValue));
  assert.ok(large.estimatedFinalValue > 900000000);

  assert.equal(formatINR(1000000), '₹10,00,000');
  assert.equal(formatINR(11000000), '₹1,10,00,000');
  assert.equal(formatINR(25000000), '₹2,50,00,000');
  assert.equal(formatINRCompact(25000000), '₹2.5 Cr');
  assert.equal(formatINRCompact(1000000), '₹10 L');
});

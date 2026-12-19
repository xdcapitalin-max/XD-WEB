export type CompoundingFrequency =
  | 'annually'
  | 'semi-annually'
  | 'quarterly'
  | 'monthly';

export type ContributionTiming = 'beginning' | 'end';

export interface CalculatorInput {
  initialInvestment: number;
  annualRatePercent: number;
  durationYears: number;
  additionalYearlyInvestment: number;
  compoundingFrequency: CompoundingFrequency;
  contributionTiming: ContributionTiming;
}

export interface YearGrowthRow {
  year: number;
  openingBalance: number;
  additionalInvestment: number;
  estimatedAnnualGrowth: number;
  closingBalance: number;
  cumulativePrincipal: number;
}

export interface InvestmentGrowthResult {
  initialInvestment: number;
  totalAdditionalContributions: number;
  totalContributedCapital: number;
  estimatedFinalValue: number;
  totalEstimatedProfit: number;
  estimatedGrowthPercent: number;
  growthMultiple: number;
  years: YearGrowthRow[];
}

export const DEFAULT_CALCULATOR_INPUT: CalculatorInput = {
  initialInvestment: 1000000,
  annualRatePercent: 10,
  durationYears: 10,
  additionalYearlyInvestment: 0,
  compoundingFrequency: 'annually',
  contributionTiming: 'end',
};

export const COMPOUNDING_PERIODS: Record<CompoundingFrequency, number> = {
  annually: 1,
  'semi-annually': 2,
  quarterly: 4,
  monthly: 12,
};

export const COMPOUNDING_LABELS: Record<CompoundingFrequency, string> = {
  annually: 'Annually',
  'semi-annually': 'Semi-Annually',
  quarterly: 'Quarterly',
  monthly: 'Monthly',
};

/**
 * Formats a finite numeric value using Indian numbering system (₹10,00,000).
 * Rounds to the nearest whole rupee for clean editorial presentation.
 */
export function formatINR(value: number): string {
  if (!Number.isFinite(value)) return '₹0';
  const rounded = Math.round(value);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(rounded);
}

/**
 * Compact Indian currency label for chart axes and tight mobile badges (Cr / L / K).
 */
export function formatINRCompact(value: number): string {
  if (!Number.isFinite(value)) return '₹0';
  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';
  if (abs >= 1e7) {
    const cr = abs / 1e7;
    return `${sign}₹${cr >= 100 ? cr.toFixed(0) : cr >= 10 ? cr.toFixed(1) : cr.toFixed(2).replace(/\.?0+$/, '')} Cr`;
  }
  if (abs >= 1e5) {
    const l = abs / 1e5;
    return `${sign}₹${l >= 100 ? l.toFixed(0) : l.toFixed(1).replace(/\.0$/, '')} L`;
  }
  if (abs >= 1e3) {
    const k = abs / 1e3;
    return `${sign}₹${k.toFixed(0)}K`;
  }
  return `${sign}₹${Math.round(abs)}`;
}

/**
 * Exact year-by-year compound interest engine.
 * - Beginning of year: contribution is added before compounding occurs for that year.
 * - End of year: existing balance compounds across the year's periods, then contribution is added.
 * - Uses full IEEE-754 double precision which accurately handles balances up to ₹10^14+.
 */
export function calculateInvestmentGrowth(raw: CalculatorInput): InvestmentGrowthResult {
  const initialInvestment = Math.max(0, Number.isFinite(raw.initialInvestment) ? raw.initialInvestment : 0);
  const annualRatePercent = Number.isFinite(raw.annualRatePercent) ? Math.max(0, raw.annualRatePercent) : 0;
  const durationYears = Math.min(50, Math.max(1, Math.round(Number.isFinite(raw.durationYears) ? raw.durationYears : 1)));
  const additionalYearlyInvestment = Math.max(
    0,
    Number.isFinite(raw.additionalYearlyInvestment) ? raw.additionalYearlyInvestment : 0
  );
  const periodsPerYear = COMPOUNDING_PERIODS[raw.compoundingFrequency] ?? 1;
  const r = annualRatePercent / 100;
  const yearlyFactor = Math.pow(1 + r / periodsPerYear, periodsPerYear);

  let balance = initialInvestment;
  let cumulativePrincipal = initialInvestment;
  const years: YearGrowthRow[] = [];

  for (let year = 1; year <= durationYears; year++) {
    const openingBalance = balance;
    const contribution = additionalYearlyInvestment;
    let growthForYear = 0;
    let closingBalance = 0;

    if (raw.contributionTiming === 'beginning') {
      const invested = openingBalance + contribution;
      closingBalance = invested * yearlyFactor;
      growthForYear = closingBalance - invested;
    } else {
      const compounded = openingBalance * yearlyFactor;
      growthForYear = compounded - openingBalance;
      closingBalance = compounded + contribution;
    }

    cumulativePrincipal += contribution;
    balance = closingBalance;

    years.push({
      year,
      openingBalance,
      additionalInvestment: contribution,
      estimatedAnnualGrowth: growthForYear,
      closingBalance,
      cumulativePrincipal,
    });
  }

  const totalAdditionalContributions = additionalYearlyInvestment * durationYears;
  const totalContributedCapital = initialInvestment + totalAdditionalContributions;
  const estimatedFinalValue = balance;
  const totalEstimatedProfit = estimatedFinalValue - totalContributedCapital;
  const estimatedGrowthPercent =
    totalContributedCapital > 0 ? (totalEstimatedProfit / totalContributedCapital) * 100 : 0;
  const growthMultiple =
    totalContributedCapital > 0 ? estimatedFinalValue / totalContributedCapital : 1;

  return {
    initialInvestment,
    totalAdditionalContributions,
    totalContributedCapital,
    estimatedFinalValue,
    totalEstimatedProfit,
    estimatedGrowthPercent,
    growthMultiple,
    years,
  };
}

import { RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AnimatedCurrency } from '../components/AnimatedCurrency';
import { GrowthLineChart } from '../components/GrowthLineChart';
import {
  calculateInvestmentGrowth,
  COMPOUNDING_LABELS,
  DEFAULT_CALCULATOR_INPUT,
  formatINR,
  type CalculatorInput,
  type CompoundingFrequency,
  type ContributionTiming,
} from '../utils/calculator';

const FREQUENCY_OPTIONS: CompoundingFrequency[] = [
  'annually',
  'semi-annually',
  'quarterly',
  'monthly',
];

export function CalculatorPage() {
  const [input, setInput] = useState<CalculatorInput>(DEFAULT_CALCULATOR_INPUT);

  const result = useMemo(() => calculateInvestmentGrowth(input), [input]);

  const updateField = <K extends keyof CalculatorInput>(key: K, value: CalculatorInput[K]) => {
    setInput((prev) => ({ ...prev, [key]: value }));
  };

  const handleNumberInput = (
    key: 'initialInvestment' | 'annualRatePercent' | 'durationYears' | 'additionalYearlyInvestment',
    rawVal: string,
    min: number,
    max: number
  ) => {
    const cleaned = rawVal.replace(/[^0-9.]/g, '');
    const parsed = cleaned === '' ? 0 : Number(cleaned);
    if (!Number.isFinite(parsed)) return;
    updateField(key, Math.min(max, Math.max(min, parsed)));
  };

  return (
    <div className="xd-page-enter min-h-screen bg-[#050406] pt-28 pb-20 md:pt-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Headline */}
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C88A7E]">
            Investment Growth Calculator
          </p>
          <h1
            className="xd-display-sheen mt-3 text-4xl font-semibold tracking-[-0.03em] leading-[1.06] sm:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            Visualise Your Capital Growth.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#A69EAB] sm:text-base">
            Explore how an assumed annual return could shape your investment over time.
          </p>
        </header>

        {/* Main Calculator Grid: Controls Left, Hero Result + Chart Right */}
        <div className="mt-14 grid gap-7 lg:grid-cols-12 lg:items-start">
          {/* Interactive Controls Panel */}
          <aside className="xd-bento-card rounded-[28px] p-6 sm:p-8 lg:col-span-4">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <h2 className="text-base font-semibold text-[#F7F4F6]">Parameters</h2>
              <button
                type="button"
                onClick={() => setInput(DEFAULT_CALCULATOR_INPUT)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A69EAB] transition-colors hover:text-[#F7F4F6] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {/* 1. Initial Investment */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="calc-initial" className="text-xs font-medium text-[#DDD6DF]">
                    Initial Investment (₹)
                  </label>
                  <span className="font-mono text-xs text-[#C88A7E] tabular-nums">
                    {formatINR(input.initialInvestment)}
                  </span>
                </div>
                <input
                  id="calc-initial"
                  type="number"
                  min={0}
                  max={1000000000}
                  step={50000}
                  value={input.initialInvestment}
                  onChange={(e) =>
                    handleNumberInput('initialInvestment', e.target.value, 0, 1000000000)
                  }
                  className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#0B080D] px-3.5 py-2.5 font-mono text-sm text-[#F7F4F6] tabular-nums focus:border-[#C88A7E] focus:outline-none"
                />
                <input
                  type="range"
                  aria-label="Initial investment slider"
                  min={100000}
                  max={50000000}
                  step={100000}
                  value={Math.min(50000000, input.initialInvestment)}
                  onChange={(e) => updateField('initialInvestment', Number(e.target.value))}
                  className="xd-slider mt-3"
                />
              </div>

              {/* 2. Assumed Annual Return (%) */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="calc-rate" className="text-xs font-medium text-[#DDD6DF]">
                    Assumed Annual Return (%)
                  </label>
                  <span className="font-mono text-xs text-[#C88A7E] tabular-nums">
                    {input.annualRatePercent}%
                  </span>
                </div>
                <input
                  id="calc-rate"
                  type="number"
                  min={0}
                  max={40}
                  step={0.5}
                  value={input.annualRatePercent}
                  onChange={(e) =>
                    handleNumberInput('annualRatePercent', e.target.value, 0, 40)
                  }
                  className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#0B080D] px-3.5 py-2.5 font-mono text-sm text-[#F7F4F6] tabular-nums focus:border-[#C88A7E] focus:outline-none"
                />
                <input
                  type="range"
                  aria-label="Assumed annual return percentage slider"
                  min={0}
                  max={30}
                  step={0.5}
                  value={Math.min(30, input.annualRatePercent)}
                  onChange={(e) => updateField('annualRatePercent', Number(e.target.value))}
                  className="xd-slider mt-3"
                />
              </div>

              {/* 3. Investment Duration (Years) */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="calc-years" className="text-xs font-medium text-[#DDD6DF]">
                    Duration (Years)
                  </label>
                  <span className="font-mono text-xs text-[#C88A7E] tabular-nums">
                    {input.durationYears} {input.durationYears === 1 ? 'year' : 'years'}
                  </span>
                </div>
                <input
                  id="calc-years"
                  type="number"
                  min={1}
                  max={50}
                  step={1}
                  value={input.durationYears}
                  onChange={(e) =>
                    handleNumberInput('durationYears', e.target.value, 1, 50)
                  }
                  className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#0B080D] px-3.5 py-2.5 font-mono text-sm text-[#F7F4F6] tabular-nums focus:border-[#C88A7E] focus:outline-none"
                />
                <input
                  type="range"
                  aria-label="Investment duration in years slider"
                  min={1}
                  max={40}
                  step={1}
                  value={Math.min(40, input.durationYears)}
                  onChange={(e) => updateField('durationYears', Number(e.target.value))}
                  className="xd-slider mt-3"
                />
              </div>

              {/* 4. Additional Yearly Investment */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="calc-additional" className="text-xs font-medium text-[#DDD6DF]">
                    Additional Yearly Investment (₹)
                  </label>
                  <span className="font-mono text-xs text-[#C88A7E] tabular-nums">
                    {formatINR(input.additionalYearlyInvestment)}
                  </span>
                </div>
                <input
                  id="calc-additional"
                  type="number"
                  min={0}
                  max={100000000}
                  step={25000}
                  value={input.additionalYearlyInvestment}
                  onChange={(e) =>
                    handleNumberInput('additionalYearlyInvestment', e.target.value, 0, 100000000)
                  }
                  className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#0B080D] px-3.5 py-2.5 font-mono text-sm text-[#F7F4F6] tabular-nums focus:border-[#C88A7E] focus:outline-none"
                />

                {/* Contribution Timing Selector */}
                <div className="mt-3">
                  <span className="block text-[11px] text-[#7B7382]">
                    Contribution timing
                  </span>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {(['beginning', 'end'] as ContributionTiming[]).map((timing) => {
                      const active = input.contributionTiming === timing;
                      return (
                        <button
                          key={timing}
                          type="button"
                          onClick={() => updateField('contributionTiming', timing)}
                          className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'border-[#C88A7E] bg-[#C88A7E]/16 text-[#F7F4F6]'
                              : 'border-white/[0.09] bg-white/[0.02] text-[#A69EAB] hover:text-[#F7F4F6]'
                          }`}
                        >
                          {timing === 'beginning' ? 'Beginning of Year' : 'End of Year'}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 5. Compounding Frequency */}
              <div>
                <label className="block text-xs font-medium text-[#DDD6DF]">
                  Compounding Frequency
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {FREQUENCY_OPTIONS.map((freq) => {
                    const active = input.compoundingFrequency === freq;
                    return (
                      <button
                        key={freq}
                        type="button"
                        onClick={() => updateField('compoundingFrequency', freq)}
                        className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-[#A6AAC6] bg-[#A6AAC6]/16 text-[#F7F4F6]'
                            : 'border-white/[0.09] bg-white/[0.02] text-[#A69EAB] hover:text-[#F7F4F6]'
                        }`}
                      >
                        {COMPOUNDING_LABELS[freq]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>

          {/* Results Summary + Interactive Chart */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            {/* Hero Result Showcase */}
            <div className="xd-bento-card rounded-[28px] p-7 sm:p-9">
              <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-7 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C88A7E]">
                    Estimated Final Value
                  </p>
                  <div
                    className="mt-2 text-4xl font-semibold tracking-tight text-[#F7F4F6] sm:text-5xl lg:text-6xl"
                    data-testid="estimated-final-value"
                  >
                    <AnimatedCurrency value={result.estimatedFinalValue} />
                  </div>
                </div>
                <div className="font-mono text-xs text-[#A69EAB] sm:text-right">
                  <div>{COMPOUNDING_LABELS[input.compoundingFrequency]} compounding</div>
                  <div className="mt-1 text-[#E2AEA1]">
                    {result.growthMultiple.toFixed(2)}× total contributed
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#7B7382] whitespace-nowrap">
                    Initial Capital
                  </p>
                  <p className="mt-1.5 text-lg font-semibold text-[#F7F4F6] tabular-nums">
                    {formatINR(result.initialInvestment)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#7B7382] whitespace-nowrap">
                    Added Capital
                  </p>
                  <p className="mt-1.5 text-lg font-semibold text-[#F7F4F6] tabular-nums">
                    {formatINR(result.totalAdditionalContributions)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#7B7382] whitespace-nowrap">
                    Est. Growth
                  </p>
                  <p className="mt-1.5 text-lg font-semibold text-[#A6AAC6] tabular-nums">
                    +{result.estimatedGrowthPercent.toFixed(1)}%
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#7B7382] whitespace-nowrap">
                    Est. Profit
                  </p>
                  <p className="mt-1.5 text-lg font-semibold text-[#E2AEA1] tabular-nums">
                    {formatINR(result.totalEstimatedProfit)}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Growth Chart Card */}
            <div className="xd-bento-card rounded-[28px] p-6 sm:p-8">
              <GrowthLineChart
                initialInvestment={result.initialInvestment}
                years={result.years}
              />
            </div>
          </div>
        </div>

        {/* Year-Wise Growth Table */}
        <section className="xd-bento-card mt-8 overflow-hidden rounded-[28px]">
          <div className="flex flex-col justify-between gap-2 border-b border-white/[0.08] px-6 py-5 sm:flex-row sm:items-center sm:px-8">
            <h2 className="text-lg font-semibold text-[#F7F4F6]">Year-Wise Growth Schedule</h2>
            <p className="text-xs text-[#7B7382]">
              Additional yearly investments assumed at{' '}
              <span className="text-[#DDD6DF]">
                {input.contributionTiming === 'beginning'
                  ? 'beginning of each year'
                  : 'end of each year'}
              </span>
            </p>
          </div>

          {/* Desktop / Tablet Table */}
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[680px] text-left">
              <thead>
                <tr className="border-b border-white/[0.06] text-[11px] uppercase tracking-[0.14em] text-[#7B7382]">
                  <th className="px-6 py-4 font-medium sm:px-8">Year</th>
                  <th className="px-4 py-4 text-right font-medium">Opening Balance</th>
                  <th className="px-4 py-4 text-right font-medium">Additional Investment</th>
                  <th className="px-4 py-4 text-right font-medium">Est. Annual Growth</th>
                  <th className="px-6 py-4 text-right font-medium sm:px-8">Closing Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04] font-mono text-sm tabular-nums">
                {result.years.map((row) => (
                  <tr
                    key={row.year}
                    className="transition-colors hover:bg-white/[0.03]"
                  >
                    <td className="px-6 py-3.5 text-[#A6AAC6] sm:px-8">Year {row.year}</td>
                    <td className="px-4 py-3.5 text-right text-[#DDD6DF]">
                      {formatINR(row.openingBalance)}
                    </td>
                    <td className="px-4 py-3.5 text-right text-[#A69EAB]">
                      {formatINR(row.additionalInvestment)}
                    </td>
                    <td className="px-4 py-3.5 text-right text-[#E2AEA1]">
                      {formatINR(row.estimatedAnnualGrowth)}
                    </td>
                    <td className="px-6 py-3.5 text-right font-semibold text-[#F7F4F6] sm:px-8">
                      {formatINR(row.closingBalance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Adaptive Cards */}
          <div className="divide-y divide-white/[0.06] sm:hidden">
            {result.years.map((row) => (
              <div key={row.year} className="px-5 py-4 font-mono text-xs tabular-nums">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#A6AAC6]">Year {row.year}</span>
                  <span className="text-sm font-semibold text-[#F7F4F6]">
                    {formatINR(row.closingBalance)}
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2 text-[11px]">
                  <div>
                    <div className="text-[#7B7382]">Opening</div>
                    <div className="mt-0.5 text-[#DDD6DF]">{formatINR(row.openingBalance)}</div>
                  </div>
                  <div>
                    <div className="text-[#7B7382]">Added</div>
                    <div className="mt-0.5 text-[#A69EAB]">
                      {formatINR(row.additionalInvestment)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[#7B7382]">Growth</div>
                    <div className="mt-0.5 text-[#E2AEA1]">
                      {formatINR(row.estimatedAnnualGrowth)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Verbatim Calculator Disclaimer */}
        <p className="mx-auto mt-10 max-w-3xl text-center text-xs leading-relaxed text-[#7B7382]">
          Illustrative projection only. The assumed rate is not a promise or guarantee of returns.
          Actual investment outcomes may differ, including loss of capital.
        </p>
      </div>
    </div>
  );
}

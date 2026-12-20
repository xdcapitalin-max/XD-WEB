import { useMemo, useState } from 'react';
import {
  calculateInvestmentGrowth,
  COMPOUNDING_LABELS,
  DEFAULT_CALCULATOR_INPUT,
  formatINR,
  formatINRCompact,
  type CalculatorInput,
  type CompoundingFrequency,
} from '../../utils/calculator';
import { GrowthLineChart } from '../GrowthLineChart';
import { XdCapitalLogo } from '../XdCapitalLogo';

const FREQUENCIES: CompoundingFrequency[] = ['annually', 'semi-annually', 'quarterly', 'monthly'];

export function TerminalCalculator() {
  const [input, setInput] = useState<CalculatorInput>(DEFAULT_CALCULATOR_INPUT);
  const [viewMode, setViewMode] = useState<'chart' | 'schedule'>('chart');

  const result = useMemo(() => calculateInvestmentGrowth(input), [input]);

  const update = <K extends keyof CalculatorInput>(key: K, value: CalculatorInput[K]) => {
    setInput((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="xd-terminal-shell mx-auto w-full max-w-[1160px] overflow-hidden rounded-[22px]">
      {/* Terminal Top Header echoing video frame 00:20–00:22 */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#5B9BFF]/16 bg-[#050B22]/90 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-4">
          <XdCapitalLogo variant="light" size="sm" className="h-5 sm:h-6" />
          <div className="hidden h-4 w-px bg-white/10 sm:block" />
          <div className="inline-flex rounded-full border border-[#5B9BFF]/20 bg-[#071133] p-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => setViewMode('chart')}
              className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                viewMode === 'chart'
                  ? 'bg-[#225BFF] text-white'
                  : 'text-[#8EA7D1] hover:text-white'
              }`}
            >
              Growth Curve
            </button>
            <button
              type="button"
              onClick={() => setViewMode('schedule')}
              className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                viewMode === 'schedule'
                  ? 'bg-[#225BFF] text-white'
                  : 'text-[#8EA7D1] hover:text-white'
              }`}
            >
              Schedule
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <span className="font-mono uppercase tracking-[0.12em] text-[#7D98C8]">
            Compounding:
          </span>
          <div className="inline-flex flex-wrap rounded-full border border-[#5B9BFF]/20 bg-[#071133] p-0.5">
            {FREQUENCIES.map((freq) => (
              <button
                key={freq}
                type="button"
                onClick={() => update('compoundingFrequency', freq)}
                className={`rounded-full px-2.5 py-0.5 font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  input.compoundingFrequency === freq
                    ? 'bg-[#5CCBFF]/20 text-[#B8EDFF]'
                    : 'text-[#7D98C8] hover:text-white'
                }`}
              >
                {COMPOUNDING_LABELS[freq]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Strip mimicking ticker bar */}
      <div className="grid grid-cols-2 divide-x divide-y divide-[#5B9BFF]/12 border-b border-[#5B9BFF]/14 bg-[#04091D] sm:grid-cols-4 sm:divide-y-0">
        <div className="px-4 py-3 sm:px-6">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7A94C2]">
            Total Contributed
          </div>
          <div className="mt-1 font-mono text-sm font-semibold text-white tabular-nums sm:text-base">
            {formatINRCompact(result.totalContributedCapital)}
          </div>
        </div>
        <div className="px-4 py-3 sm:px-6">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7A94C2]">
            Estimated Growth
          </div>
          <div className="mt-1 font-mono text-sm font-semibold text-[#75DAFF] tabular-nums sm:text-base">
            +{formatINRCompact(result.totalEstimatedProfit)}
          </div>
        </div>
        <div className="px-4 py-3 sm:px-6">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7A94C2]">
            Projected Value
          </div>
          <div className="mt-1 font-mono text-sm font-semibold text-[#C8F1FF] tabular-nums sm:text-base">
            {formatINR(result.estimatedFinalValue)}
          </div>
        </div>
        <div className="px-4 py-3 sm:px-6">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7A94C2]">
            Growth Multiple
          </div>
          <div className="mt-1 font-mono text-sm font-semibold text-white tabular-nums sm:text-base">
            {result.growthMultiple.toFixed(2)}×
          </div>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 gap-0 lg:grid-cols-12">
        {/* Left Control Panel */}
        <div className="space-y-5 border-b border-[#5B9BFF]/14 bg-[#060D28]/70 p-5 sm:p-6 lg:col-span-4 lg:border-b-0 lg:border-r">
          {/* Initial Investment */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="xd-initial" className="text-xs font-medium text-[#C5D5F2]">
                Initial Capital (₹)
              </label>
              <span className="font-mono text-xs text-[#7AD6FF] tabular-nums">
                {formatINR(input.initialInvestment)}
              </span>
            </div>
            <input
              id="xd-initial"
              type="range"
              min={50000}
              max={25000000}
              step={50000}
              value={input.initialInvestment}
              onChange={(e) => update('initialInvestment', Number(e.target.value))}
              className="xd-slider mt-3"
            />
          </div>

          {/* Added Capital */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="xd-added" className="text-xs font-medium whitespace-nowrap text-[#C5D5F2]">
                Added Capital / Year (₹)
              </label>
              <span className="font-mono text-xs text-[#7AD6FF] tabular-nums">
                {formatINR(input.additionalYearlyInvestment)}
              </span>
            </div>
            <input
              id="xd-added"
              type="range"
              min={0}
              max={5000000}
              step={25000}
              value={input.additionalYearlyInvestment}
              onChange={(e) => update('additionalYearlyInvestment', Number(e.target.value))}
              className="xd-slider mt-3"
            />
          </div>

          {/* Assumed Annual Return */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="xd-rate" className="text-xs font-medium text-[#C5D5F2]">
                Assumed Annual Rate
              </label>
              <span className="font-mono text-xs text-[#7AD6FF] tabular-nums">
                {input.annualRatePercent}%
              </span>
            </div>
            <input
              id="xd-rate"
              type="range"
              min={1}
              max={30}
              step={0.5}
              value={input.annualRatePercent}
              onChange={(e) => update('annualRatePercent', Number(e.target.value))}
              className="xd-slider mt-3"
            />
          </div>

          {/* Time Horizon */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="xd-years" className="text-xs font-medium text-[#C5D5F2]">
                Time Horizon
              </label>
              <span className="font-mono text-xs text-[#7AD6FF] tabular-nums">
                {input.durationYears} {input.durationYears === 1 ? 'Year' : 'Years'}
              </span>
            </div>
            <input
              id="xd-years"
              type="range"
              min={1}
              max={40}
              step={1}
              value={input.durationYears}
              onChange={(e) => update('durationYears', Number(e.target.value))}
              className="xd-slider mt-3"
            />
          </div>

          {/* Contribution Timing */}
          <div>
            <span className="block text-xs font-medium text-[#C5D5F2]">
              Contribution Timing
            </span>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(['end', 'beginning'] as const).map((timing) => (
                <button
                  key={timing}
                  type="button"
                  onClick={() => update('contributionTiming', timing)}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    input.contributionTiming === timing
                      ? 'border-[#5CCBFF]/55 bg-[#225BFF]/28 text-white'
                      : 'border-white/10 bg-[#04091D] text-[#8EA7D1] hover:border-[#5CCBFF]/30 hover:text-white'
                  }`}
                >
                  {timing === 'end' ? 'End of Year' : 'Start of Year'}
                </button>
              ))}
            </div>
          </div>

          <p className="border-t border-white/10 pt-3 text-[11px] leading-relaxed text-[#7E96C2]">
            Illustrative projection only. Figures are hypothetical assumptions and not guaranteed returns.
          </p>
        </div>

        {/* Right Visualization Panel */}
        <div className="p-4 sm:p-6 lg:col-span-8">
          {viewMode === 'chart' ? (
            <GrowthLineChart
              initialInvestment={input.initialInvestment}
              years={result.years}
            />
          ) : (
            <div className="max-h-[345px] overflow-auto rounded-xl border border-[#5B9BFF]/18 bg-[#030718]">
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 bg-[#071133] font-mono text-[10px] uppercase tracking-[0.12em] text-[#8EA7D1]">
                  <tr>
                    <th className="px-4 py-3">Year</th>
                    <th className="px-4 py-3 text-right">Opening</th>
                    <th className="px-4 py-3 text-right">Added</th>
                    <th className="px-4 py-3 text-right">Growth</th>
                    <th className="px-4 py-3 text-right">Closing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] font-mono tabular-nums">
                  {result.years.map((row) => (
                    <tr key={row.year} className="hover:bg-[#1438C8]/14">
                      <td className="px-4 py-2.5 text-[#9EC9FF]">Y{row.year}</td>
                      <td className="px-4 py-2.5 text-right text-[#C2D3EE]">
                        {formatINRCompact(row.openingBalance)}
                      </td>
                      <td className="px-4 py-2.5 text-right text-[#8EA7D1]">
                        {formatINRCompact(row.additionalInvestment)}
                      </td>
                      <td className="px-4 py-2.5 text-right text-[#75DAFF]">
                        +{formatINRCompact(row.estimatedAnnualGrowth)}
                      </td>
                      <td className="px-4 py-2.5 text-right font-semibold text-white">
                        {formatINR(row.closingBalance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

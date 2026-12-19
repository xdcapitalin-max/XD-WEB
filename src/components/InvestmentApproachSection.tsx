import { useState } from 'react';
import { INVESTMENT_APPROACH_STAGES } from '../utils/finance';

export function InvestmentApproachSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active =
    INVESTMENT_APPROACH_STAGES[activeIdx] ?? INVESTMENT_APPROACH_STAGES[0];
  const progressPct =
    INVESTMENT_APPROACH_STAGES.length > 1
      ? (activeIdx / (INVESTMENT_APPROACH_STAGES.length - 1)) * 100
      : 0;

  return (
    <section
      id="approach"
      className="scroll-mt-20 relative overflow-hidden bg-[#050505] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[320px] w-[760px] max-w-full rounded-full blur-3xl opacity-35"
        style={{
          background:
            'radial-gradient(ellipse, rgba(255,107,26,0.22) 0%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-[1160px] px-6 md:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <div className="xd-eyebrow mb-4 inline-flex items-center">
            Our Investment Approach
          </div>
          <h2 className="xd-headline-sheen font-display text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.035em] [text-wrap:balance]">
            Clarity Before Action. Discipline Throughout.
          </h2>
        </div>

        {/* Connected Glowing Progression Rail (Desktop) */}
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-8 right-8 top-6 h-px bg-white/10"
          >
            <div
              className="h-full bg-gradient-to-r from-[#EA580C] via-[#FF7B29] to-[#FFD2AD] shadow-[0_0_16px_rgba(255,107,26,0.85)] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div
            role="group"
            aria-label="Inspect four stages of the XD Capital investment approach"
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {INVESTMENT_APPROACH_STAGES.map((stage, idx) => {
              const isActive = idx === activeIdx;
              const isPassed = idx <= activeIdx;
              return (
                <button
                  key={stage.num}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIdx(idx)}
                  className={`xd-obsidian-card rounded-2xl p-6 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A] ${
                    isActive
                      ? 'border-[#FF6B1A]/55 shadow-[0_24px_56px_-24px_rgba(255,107,26,0.42)]'
                      : 'hover:border-white/20'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl font-mono text-xs font-semibold tabular-nums transition-all ${
                          isPassed
                            ? 'bg-gradient-to-b from-[#FF8A3D] to-[#C2410C] text-white shadow-[0_0_20px_-4px_rgba(255,107,26,0.8)]'
                            : 'border border-white/15 bg-white/[0.04] text-[#A1A1AA]'
                        }`}
                      >
                        {stage.num}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.14em] text-[#9A9AA3]">
                        {stage.label}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                      {stage.description}
                    </p>
                  </div>

                  <div
                    className={`mt-5 border-t pt-3 text-[11px] font-medium transition-colors ${
                      isActive
                        ? 'border-[#FF6B1A]/30 text-[#FFB37A]'
                        : 'border-white/[0.06] text-[#71717A]'
                    }`}
                  >
                    {stage.checkpoint}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Stage Focus Strip */}
        <div
          key={active.num}
          className="xd-panel-fade mt-6 flex flex-col gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="text-sm text-white font-medium">
            <span className="font-mono text-xs text-[#FF8A3D] mr-2.5">
              {active.num}.
            </span>
            {active.label} — {active.checkpoint}
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717A] shrink-0">
            Stage {activeIdx + 1} of 4
          </span>
        </div>
      </div>
    </section>
  );
}

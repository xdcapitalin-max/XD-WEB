import { useState } from 'react';
import { Briefcase, Compass, Landmark, Layers } from 'lucide-react';
import { BUSINESS_DISCIPLINES, PHILOSOPHY_PRINCIPLES } from '../utils/finance';

const DISCIPLINE_META = [
  { icon: Layers, tag: 'Mandate', focusCount: '5 Focus Areas' },
  { icon: Compass, tag: 'Strategy', focusCount: '5 Focus Areas' },
  { icon: Landmark, tag: 'Advisory', focusCount: '5 Focus Areas' },
  { icon: Briefcase, tag: 'Principal', focusCount: '5 Focus Areas' },
];

const CURVE_POINTS = [
  { x: 24, y: 128, label: 'Research' },
  { x: 140, y: 102, label: 'Risk' },
  { x: 264, y: 112, label: 'Horizon' },
  { x: 386, y: 54, label: 'Conviction' },
];

interface StandardsSplitSectionProps {
  onSelectDiscipline?: (index: number) => void;
}

export function StandardsSplitSection({
  onSelectDiscipline,
}: StandardsSplitSectionProps) {
  const [selectedDiscIdx, setSelectedDiscIdx] = useState(0);
  const [selectedPrincipleIdx, setSelectedPrincipleIdx] = useState(1);

  const activeDisc = BUSINESS_DISCIPLINES[selectedDiscIdx] ?? BUSINESS_DISCIPLINES[0];
  const activePrinciple =
    PHILOSOPHY_PRINCIPLES[selectedPrincipleIdx] ?? PHILOSOPHY_PRINCIPLES[0];

  return (
    <section
      id="philosophy"
      className="xd-cards-horizon scroll-mt-20 relative overflow-hidden py-24 sm:py-32"
    >
      {/* Subtle Top Molten Seam Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6B1A]/35 to-transparent"
      />

      <div className="relative mx-auto max-w-[1160px] px-6 md:px-10">
        {/* Centered Header Matching Video Band 2 */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="xd-eyebrow mb-4 inline-flex items-center">
            Our Philosophy
          </div>
          <h2 className="xd-headline-sheen font-display text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.035em] [text-wrap:balance]">
            Setting a New Standard in Disciplined Capital
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm sm:text-[15px] leading-relaxed text-[#A1A1AA]">
            Financial markets are constantly changing. Principles should not.
            Research, risk discipline, and independent conviction guide every decision.
          </p>
        </div>

        {/* Dual Split Frosted Dark Glass Cards + Vertical Fiery Amber Center Beam */}
        <div className="relative mt-16 grid gap-8 md:grid-cols-2 lg:gap-10">
          {/* Glowing Vertical Molten-Amber Beacon Behind Card Seam */}
          <div
            aria-hidden="true"
            className="xd-beam-breath pointer-events-none hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[135%] w-[360px]"
            style={{
              background:
                'radial-gradient(ellipse 46% 52% at 50% 48%, rgba(255,112,28,0.42) 0%, rgba(234,88,12,0.16) 40%, transparent 74%), linear-gradient(180deg, transparent 0%, rgba(255,168,104,0.46) 46%, rgba(255,112,28,0.28) 62%, transparent 100%)',
              filter: 'blur(26px)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute left-1/2 top-[-12%] -translate-x-1/2 h-[124%] w-[2px] bg-gradient-to-b from-transparent via-[#FFB37A]/80 to-transparent opacity-75"
          />

          {/* LEFT GLASS CARD — Mirrors video "Stock Prices" row list card */}
          <div className="flex flex-col">
            <div className="xd-obsidian-card flex-1 rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                <h3 className="font-display text-sm font-semibold text-white">
                  Core Disciplines
                </h3>
                <span className="font-mono text-[11px] text-[#A1A1AA]">
                  Intended Scope
                </span>
              </div>

              <div
                role="group"
                aria-label="Inspect XD CAPITAL intended business disciplines"
                className="mt-3 divide-y divide-white/[0.05]"
              >
                {BUSINESS_DISCIPLINES.map((disc, idx) => {
                  const meta = DISCIPLINE_META[idx] ?? DISCIPLINE_META[0];
                  const Icon = meta.icon;
                  const isActive = idx === selectedDiscIdx;
                  return (
                    <button
                      key={disc.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setSelectedDiscIdx(idx);
                        onSelectDiscipline?.(idx);
                      }}
                      className={`group flex w-full items-center justify-between gap-4 rounded-xl px-3 py-3.5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A] ${
                        isActive
                          ? 'bg-gradient-to-r from-[#FF6B1A]/18 via-[#FF6B1A]/8 to-transparent'
                          : 'hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                            isActive
                              ? 'border-[#FF6B1A]/60 bg-[#FF6B1A]/20 text-[#FFB37A]'
                              : 'border-white/10 bg-white/[0.04] text-[#D4D4D8] group-hover:border-white/20'
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-white">
                            {disc.title}
                          </div>
                          <div className="truncate text-xs text-[#9A9AA3]">
                            {disc.subheading}
                          </div>
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div
                          className={`font-mono text-xs tabular-nums ${
                            isActive ? 'text-[#FF944D]' : 'text-[#E4E4E7]'
                          }`}
                        >
                          {meta.tag}
                        </div>
                        <div className="text-[11px] text-[#71717A]">
                          0{idx + 1} · {meta.focusCount}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl border border-white/[0.06] bg-black/40 px-4 py-3 text-xs leading-relaxed text-[#D4D4D8]">
                <span className="font-semibold text-white">{activeDisc.title}:</span>{' '}
                {activeDisc.shortDescription}
              </div>
            </div>

            <p className="mt-5 px-1 text-[13px] leading-relaxed text-[#9A9AA3]">
              <strong className="font-semibold text-white">
                Research Before Decisions.
              </strong>{' '}
              Every investment begins with understanding, fundamental analysis,
              and independent evaluation.
            </p>
          </div>

          {/* RIGHT GLASS CARD — Mirrors video "$61,493.37" glowing amber curve card */}
          <div className="flex flex-col">
            <div className="xd-obsidian-card flex-1 rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#9A9AA3]">
                      Long-Term Horizon
                    </div>
                    <div className="mt-2 font-display text-3xl sm:text-[34px] font-semibold tracking-tight text-white tabular-nums">
                      0{selectedPrincipleIdx + 1} · {activePrinciple.title.split(' ')[0]}
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-[#FF944D]">
                    Origin · India
                  </span>
                </div>

                {/* Silky Glowing Molten-Amber Horizon Spline SVG */}
                <div className="mt-7 rounded-xl border border-white/[0.05] bg-black/35 p-3">
                  <svg
                    viewBox="0 0 410 156"
                    className="h-[156px] w-full overflow-visible"
                    role="img"
                    aria-label="Conceptual long-term investment principle horizon curve"
                  >
                    <defs>
                      <linearGradient id="xdCurveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#7C2D12" />
                        <stop offset="42%" stopColor="#EA580C" />
                        <stop offset="78%" stopColor="#FF8A3D" />
                        <stop offset="100%" stopColor="#FFD2AD" />
                      </linearGradient>
                      <linearGradient id="xdCurveArea" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#FF6B1A" stopOpacity="0.34" />
                        <stop offset="100%" stopColor="#FF6B1A" stopOpacity="0.0" />
                      </linearGradient>
                      <filter id="xdCurveGlow" x="-20%" y="-40%" width="140%" height="180%">
                        <feGaussianBlur stdDeviation="5" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* Faint horizon grid lines */}
                    {[40, 78, 116].map((y) => (
                      <line
                        key={y}
                        x1="8"
                        y1={y}
                        x2="402"
                        y2={y}
                        stroke="rgba(255,255,255,0.06)"
                        strokeDasharray="3 6"
                      />
                    ))}

                    {/* Shaded molten area beneath conceptual curve */}
                    <path
                      d="M16 146 L24 128 C78 112 96 102 140 102 C188 102 220 122 264 112 C314 100 342 64 386 54 L394 146 Z"
                      fill="url(#xdCurveArea)"
                    />

                    {/* Primary glowing curve */}
                    <path
                      d="M24 128 C78 112 96 102 140 102 C188 102 220 122 264 112 C314 100 342 64 386 54"
                      fill="none"
                      stroke="url(#xdCurveStroke)"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      filter="url(#xdCurveGlow)"
                    />

                    {/* Interactive principle nodes */}
                    {CURVE_POINTS.map((pt, idx) => {
                      const active = idx === selectedPrincipleIdx;
                      return (
                        <g key={pt.label}>
                          {active && (
                            <>
                              <line
                                x1={pt.x}
                                y1={pt.y}
                                x2={pt.x}
                                y2="146"
                                stroke="rgba(255,148,77,0.45)"
                                strokeDasharray="2 3"
                              />
                              <circle
                                cx={pt.x}
                                cy={pt.y}
                                r="11"
                                fill="rgba(255,107,26,0.28)"
                              />
                            </>
                          )}
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={active ? '5.2' : '3.5'}
                            fill={active ? '#FFD7B5' : '#52525B'}
                            stroke={active ? '#FF6B1A' : 'rgba(255,255,255,0.25)'}
                            strokeWidth="1.5"
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* Principle Selector Tabs */}
                  <div
                    role="group"
                    aria-label="Select XD CAPITAL investment principle"
                    className="mt-2 grid grid-cols-4 gap-1.5"
                  >
                    {CURVE_POINTS.map((pt, idx) => {
                      const active = idx === selectedPrincipleIdx;
                      return (
                        <button
                          key={pt.label}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedPrincipleIdx(idx)}
                          className={`rounded-md py-1.5 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A] ${
                            active
                              ? 'bg-[#FF6B1A]/20 text-[#FFD2AD] border border-[#FF6B1A]/45'
                              : 'border border-transparent text-[#71717A] hover:text-[#D4D4D8] hover:bg-white/[0.04]'
                          }`}
                        >
                          {pt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div
                key={activePrinciple.num}
                className="xd-panel-fade mt-5 rounded-xl border border-white/[0.06] bg-black/40 px-4 py-3.5"
              >
                <div className="text-xs font-semibold text-white">
                  {activePrinciple.num}. {activePrinciple.title}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                  {activePrinciple.description}
                </p>
              </div>
            </div>

            <p className="mt-5 px-1 text-[13px] leading-relaxed text-[#9A9AA3]">
              <strong className="font-semibold text-white">
                Risk Before Returns.
              </strong>{' '}
              Preserving capital is central to responsible investment management
              and defined institutional mandates.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

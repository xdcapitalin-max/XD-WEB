import { useState } from 'react';
import { Compass, Layers, ShieldAlert } from 'lucide-react';
import { PHILOSOPHY_FUNDAMENTALS } from '../utils/finance';

const PRINCIPLE_ICONS = [Compass, Layers, ShieldAlert];

const CURVE_NODES = [
  { x: 46, y: 122, label: 'Research' },
  { x: 205, y: 92, label: 'Execution' },
  { x: 364, y: 52, label: 'Risk' },
];

export function StandardsSplitSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = PHILOSOPHY_FUNDAMENTALS[activeIdx] ?? PHILOSOPHY_FUNDAMENTALS[0];

  return (
    <section
      id="philosophy"
      className="xd-cards-horizon scroll-mt-20 relative overflow-hidden py-24 sm:py-32"
    >
      {/* Top Molten Seam Hairline */}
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
          <h2 className="xd-headline-sheen font-display text-[clamp(2rem,4.4vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.035em] [text-wrap:balance]">
            Capital Deserves a Considered Approach.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm sm:text-[15px] leading-relaxed text-[#A1A1AA]">
            Financial markets demand more than opportunity recognition. They
            require research, preparation, discipline and a clear understanding
            of risk. At XD Capital, we believe that a structured investment
            process is fundamental to making informed financial decisions.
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
            className="pointer-events-none hidden md:block absolute left-1/2 top-[-12%] -translate-x-1/2 h-[124%] w-[1.5px] bg-gradient-to-b from-transparent via-[#FFB37A]/70 to-transparent opacity-70"
          />

          {/* LEFT GLASS CARD — Three Fundamental Principles */}
          <div className="flex flex-col">
            <div className="xd-obsidian-card flex-1 rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                  <h3 className="font-display text-sm font-semibold text-white">
                    Three Fundamental Principles
                  </h3>
                  <span className="font-mono text-[11px] text-[#A1A1AA]">
                    Core Framework
                  </span>
                </div>

                <div
                  role="group"
                  aria-label="Inspect XD Capital fundamental principles"
                  className="mt-3.5 divide-y divide-white/[0.05]"
                >
                  {PHILOSOPHY_FUNDAMENTALS.map((item, idx) => {
                    const Icon = PRINCIPLE_ICONS[idx] ?? Compass;
                    const isActive = idx === activeIdx;
                    return (
                      <button
                        key={item.num}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActiveIdx(idx)}
                        className={`group flex w-full items-start justify-between gap-4 rounded-xl px-3.5 py-4 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A] ${
                          isActive
                            ? 'bg-gradient-to-r from-[#FF6B1A]/18 via-[#FF6B1A]/8 to-transparent'
                            : 'hover:bg-white/[0.04]'
                        }`}
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <span
                            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                              isActive
                                ? 'border-[#FF6B1A]/60 bg-[#FF6B1A]/20 text-[#FFB37A]'
                                : 'border-white/10 bg-white/[0.04] text-[#D4D4D8] group-hover:border-white/20'
                            }`}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-white">
                              {item.num}. {item.title}
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[#9A9AA3]">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`shrink-0 font-mono text-[11px] tabular-nums pt-1 ${
                            isActive ? 'text-[#FF944D]' : 'text-[#71717A]'
                          }`}
                        >
                          {item.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-white/[0.06] bg-black/40 px-4 py-3 text-xs leading-relaxed text-[#D4D4D8]">
                <span className="font-semibold text-white">Structured Focus:</span>{' '}
                Informed financial decisions begin with clear thinking,
                preparation, and defined process controls.
              </div>
            </div>

            <p className="mt-5 px-1 text-[13px] leading-relaxed text-[#9A9AA3]">
              <strong className="font-semibold text-white">
                Structured Investment Process.
              </strong>{' '}
              Every thesis is grounded in preparation, clarity, and evidence
              before capital is committed.
            </p>
          </div>

          {/* RIGHT GLASS CARD — Mirrors video glowing amber curve panel */}
          <div className="flex flex-col">
            <div className="xd-obsidian-card flex-1 rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#9A9AA3]">
                      Conceptual Framework
                    </div>
                    <div className="mt-2 font-display text-2xl sm:text-[30px] font-semibold tracking-tight text-white">
                      {active.num} · {active.title}
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-[#FF944D] shrink-0">
                    Planning Stage
                  </span>
                </div>

                {/* Silky Glowing Molten-Amber Horizon Spline SVG */}
                <div className="mt-7 rounded-xl border border-white/[0.05] bg-black/35 p-3">
                  <svg
                    viewBox="0 0 410 156"
                    className="h-[156px] w-full overflow-visible"
                    role="img"
                    aria-label="Conceptual curve connecting research-led thinking, disciplined execution, and risk awareness"
                  >
                    <defs>
                      <linearGradient id="xdCurveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#7C2D12" />
                        <stop offset="45%" stopColor="#EA580C" />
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

                    <path
                      d="M24 146 L46 122 C106 108 150 100 205 92 C264 84 308 66 364 52 L386 146 Z"
                      fill="url(#xdCurveArea)"
                    />

                    <path
                      d="M46 122 C106 108 150 100 205 92 C264 84 308 66 364 52"
                      fill="none"
                      stroke="url(#xdCurveStroke)"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      filter="url(#xdCurveGlow)"
                    />

                    {CURVE_NODES.map((pt, idx) => {
                      const isActive = idx === activeIdx;
                      return (
                        <g key={pt.label}>
                          {isActive && (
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
                                r="12"
                                fill="rgba(255,107,26,0.28)"
                              />
                            </>
                          )}
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={isActive ? '5.4' : '3.6'}
                            fill={isActive ? '#FFD7B5' : '#52525B'}
                            stroke={isActive ? '#FF6B1A' : 'rgba(255,255,255,0.25)'}
                            strokeWidth="1.5"
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* Principle Tabs */}
                  <div
                    role="group"
                    aria-label="Select principle stage on conceptual curve"
                    className="mt-2 grid grid-cols-3 gap-2"
                  >
                    {CURVE_NODES.map((pt, idx) => {
                      const isActive = idx === activeIdx;
                      return (
                        <button
                          key={pt.label}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setActiveIdx(idx)}
                          className={`rounded-md py-1.5 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A] ${
                            isActive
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
                key={active.num}
                className="xd-panel-fade mt-5 rounded-xl border border-white/[0.06] bg-black/40 px-4 py-3.5"
              >
                <div className="text-xs font-semibold text-white">
                  {active.num}. {active.title}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                  {active.description}
                </p>
              </div>
            </div>

            <p className="mt-5 px-1 text-[13px] leading-relaxed text-[#9A9AA3]">
              <strong className="font-semibold text-white">
                Risk Awareness.
              </strong>{' '}
              Understanding potential downside risks and controls is integral to
              responsible decision-making across market cycles.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ToggleSwitch } from './ToggleSwitch';

const INSTRUMENT_TOKENS = ['₹', '$', '€', '£', '¥', '◆', 'xd'];
const ORBIT_LABELS = ['Research', 'Risk', 'Sizing', 'Liquidity', 'Review'];

/**
 * Signature 2×2 Interactive Toggle Bento Grid re-themed to rose-copper & hazy periwinkle-lavender.
 */
export function InteractiveBentoGrid() {
  const [curveOn, setCurveOn] = useState(true);
  const [orbitOn, setOrbitOn] = useState(true);
  const [instrumentsOn, setInstrumentsOn] = useState(true);
  const [horizon20, setHorizon20] = useState(true);

  return (
    <section className="bg-[#050406] px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <h2
            className="xd-display-sheen text-3xl font-semibold tracking-[-0.03em] sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Discipline Over Noise.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm text-[#A69EAB] sm:text-base">
            Illustrative concepts showing how structure shapes capital decisions.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {/* Card 1: Compounding Curve Toggle */}
          <div className="xd-bento-card flex flex-col justify-between rounded-[28px] p-7 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-[#F7F4F6]">Compounding Path</h3>
                <p className="mt-1.5 text-sm text-[#A69EAB]">
                  {curveOn
                    ? 'Illustrative 10% compounded curve'
                    : 'Flat linear principal baseline'}
                </p>
              </div>
              <ToggleSwitch
                checked={curveOn}
                onChange={setCurveOn}
                label="Toggle compounding growth curve preview"
                accent="orange"
              />
            </div>

            <div className="mt-8 h-40 w-full">
              <svg viewBox="0 0 400 150" className="h-full w-full overflow-visible" role="img" aria-label="Illustrative compounding comparison curve">
                <defs>
                  <linearGradient id="xdCurveFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={curveOn ? '#C88A7E' : '#5B5362'} stopOpacity="0.34" />
                    <stop offset="100%" stopColor={curveOn ? '#C88A7E' : '#5B5362'} stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[30, 70, 110].map((y) => (
                  <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="rgba(235,226,236,0.07)" />
                ))}
                <path
                  d={
                    curveOn
                      ? 'M 0 128 C 90 122, 160 105, 230 78 C 290 54, 345 30, 400 12 L 400 140 L 0 140 Z'
                      : 'M 0 122 C 120 118, 260 114, 400 108 L 400 140 L 0 140 Z'
                  }
                  fill="url(#xdCurveFill)"
                  className="transition-all duration-500"
                />
                <path
                  d={
                    curveOn
                      ? 'M 0 128 C 90 122, 160 105, 230 78 C 290 54, 345 30, 400 12'
                      : 'M 0 122 C 120 118, 260 114, 400 108'
                  }
                  fill="none"
                  stroke={curveOn ? '#C88A7E' : '#7B7382'}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="transition-all duration-500"
                />
              </svg>
            </div>
          </div>

          {/* Card 2: Concentric Discipline Orbit */}
          <div className="xd-bento-card flex flex-col justify-between rounded-[28px] p-7 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-[#F7F4F6]">Risk Framework</h3>
                <p className="mt-1.5 text-sm text-[#A69EAB]">
                  {orbitOn ? 'Structured controls active' : 'Unfiltered market view'}
                </p>
              </div>
              <ToggleSwitch
                checked={orbitOn}
                onChange={setOrbitOn}
                label="Toggle concentric risk control rings"
                accent="gold"
              />
            </div>

            <div className="relative mt-6 flex h-44 items-center justify-center overflow-hidden">
              {[150, 108, 66].map((size, idx) => (
                <div
                  key={size}
                  aria-hidden="true"
                  className={`absolute rounded-full border transition-all duration-500 ${
                    orbitOn
                      ? idx === 1
                        ? 'border-[#A6AAC6]/45 scale-100 opacity-100'
                        : 'border-white/12 scale-100 opacity-100'
                      : 'border-white/5 scale-75 opacity-35'
                  }`}
                  style={{ width: size, height: size }}
                />
              ))}
              <div
                className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border text-xs font-bold transition-all duration-500 ${
                  orbitOn
                    ? 'border-[#A6AAC6] bg-[#A6AAC6]/20 text-[#F7F4F6] shadow-[0_0_24px_rgba(166,170,198,0.38)]'
                    : 'border-white/15 bg-white/5 text-[#7B7382]'
                }`}
              >
                xd
              </div>
              {ORBIT_LABELS.map((label, i) => {
                const angle = (i / ORBIT_LABELS.length) * Math.PI * 2 - Math.PI / 2;
                const radius = orbitOn ? 76 : 44;
                const x = Math.cos(angle) * radius * 1.45;
                const y = Math.sin(angle) * radius * 0.85;
                return (
                  <span
                    key={label}
                    className={`absolute text-[11px] font-medium transition-all duration-500 ${
                      orbitOn ? 'text-[#E6E1E9] opacity-100' : 'text-[#5B5362] opacity-40'
                    }`}
                    style={{ transform: `translate3d(${x}px, ${y}px, 0)` }}
                  >
                    {label}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Card 3: Market Instruments Strip */}
          <div className="xd-bento-card flex flex-col justify-between rounded-[28px] p-7 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-[#F7F4F6]">Global Perspective</h3>
                <p className="mt-1.5 text-sm text-[#A69EAB]">
                  Cross-market research across major currencies and instruments.
                </p>
              </div>
              <ToggleSwitch
                checked={instrumentsOn}
                onChange={setInstrumentsOn}
                label="Toggle global market emblem highlight"
                accent="orange"
              />
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {INSTRUMENT_TOKENS.map((tok, i) => (
                <span
                  key={tok}
                  className={`flex h-11 w-11 items-center justify-center rounded-full border text-sm font-semibold transition-all duration-500 sm:h-12 sm:w-12 ${
                    instrumentsOn
                      ? i % 2 === 0
                        ? 'border-[#C88A7E]/65 bg-[#C88A7E]/15 text-[#F6E4E0]'
                        : 'border-[#A6AAC6]/65 bg-[#A6AAC6]/15 text-[#EAECF6]'
                      : 'border-white/10 bg-white/[0.03] text-[#5B5362]'
                  }`}
                >
                  {tok}
                </span>
              ))}
            </div>
          </div>

          {/* Card 4: Horizon Comparison Curve */}
          <div className="xd-bento-card flex flex-col justify-between rounded-[28px] p-7 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-[#F7F4F6]">Time Horizon</h3>
                <p className="mt-1.5 text-sm text-[#A69EAB]">
                  {horizon20 ? '20-year illustrative arc' : '5-year illustrative arc'}
                </p>
              </div>
              <ToggleSwitch
                checked={horizon20}
                onChange={setHorizon20}
                label="Switch illustrative time horizon curve between 5 and 20 years"
                accent="gold"
              />
            </div>

            <div className="mt-8 h-36 w-full">
              <svg viewBox="0 0 400 130" className="h-full w-full overflow-visible" role="img" aria-label="Illustrative time horizon growth curve">
                <defs>
                  <linearGradient id="xdMistFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#A6AAC6" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#A6AAC6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[32, 68, 104].map((y) => (
                  <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="rgba(235,226,236,0.07)" />
                ))}
                <path
                  d={
                    horizon20
                      ? 'M 0 112 C 130 108, 250 86, 400 14 L 400 120 L 0 120 Z'
                      : 'M 0 112 C 140 104, 260 92, 400 72 L 400 120 L 0 120 Z'
                  }
                  fill="url(#xdMistFill)"
                  className="transition-all duration-500"
                />
                <path
                  d={
                    horizon20
                      ? 'M 0 112 C 130 108, 250 86, 400 14'
                      : 'M 0 112 C 140 104, 260 92, 400 72'
                  }
                  fill="none"
                  stroke="#A6AAC6"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="transition-all duration-500"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

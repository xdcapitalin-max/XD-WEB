import {
  Briefcase,
  Compass,
  Globe,
  Hexagon,
  Landmark,
  Layers,
  Shield,
  TrendingUp,
} from 'lucide-react';
import { BUSINESS_DISCIPLINES } from '../utils/finance';
import { UniverseCube3DCanvas } from './UniverseCube3DCanvas';

interface CapitalUniverseSectionProps {
  activeDisciplineIdx: number;
  onSelectDiscipline: (index: number) => void;
}

type MarqueeToken =
  | { kind: 'text'; val: string }
  | { kind: 'icon'; Icon: typeof Globe };

const MARQUEE_TOKENS: MarqueeToken[] = [
  { kind: 'text', val: '$' },
  { kind: 'icon', Icon: Hexagon },
  { kind: 'text', val: '€' },
  { kind: 'icon', Icon: Globe },
  { kind: 'text', val: '₹' },
  { kind: 'icon', Icon: Layers },
  { kind: 'text', val: '£' },
  { kind: 'icon', Icon: Shield },
  { kind: 'text', val: '¥' },
  { kind: 'icon', Icon: Landmark },
  { kind: 'text', val: '◆' },
  { kind: 'icon', Icon: Compass },
  { kind: 'text', val: 'xd' },
  { kind: 'icon', Icon: TrendingUp },
  { kind: 'icon', Icon: Briefcase },
];

export function CapitalUniverseSection({
  activeDisciplineIdx,
  onSelectDiscipline,
}: CapitalUniverseSectionProps) {
  const active =
    BUSINESS_DISCIPLINES[activeDisciplineIdx] ?? BUSINESS_DISCIPLINES[0];

  const handleCycleNext = () => {
    onSelectDiscipline((activeDisciplineIdx + 1) % BUSINESS_DISCIPLINES.length);
  };

  return (
    <section
      id="what-we-do"
      className="xd-cube-horizon scroll-mt-20 relative overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="relative mx-auto max-w-[1200px] px-6 md:px-10 text-center">
        <div className="xd-eyebrow mb-4 inline-flex items-center">
          What We Do
        </div>
        <h2 className="xd-headline-sheen font-display text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.035em] [text-wrap:balance]">
          Integrated Capital Universe
        </h2>
      </div>

      {/* Full-Width Seamless Marquee Strip Passing Behind Centerpiece 3D Cube */}
      <div className="relative mt-10 sm:mt-14 py-8">
        {/* Infinite Scrolling White/Silver Glyph Strip */}
        <div
          aria-hidden="true"
          className="xd-marquee-mask pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden"
        >
          <div className="xd-marquee-track items-center gap-12 sm:gap-16">
            {[...MARQUEE_TOKENS, ...MARQUEE_TOKENS].map((token, idx) => (
              <div
                key={idx}
                className="flex h-11 w-11 shrink-0 items-center justify-center text-white/30"
              >
                {token.kind === 'text' ? (
                  <span className="font-display text-2xl font-medium tracking-tight select-none">
                    {token.val}
                  </span>
                ) : (
                  <token.Icon className="h-6 w-6 stroke-[1.6]" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Radiant Molten-Amber Backlight Halo Behind Rotating Cube */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[280px] w-[320px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255,112,28,0.34) 0%, rgba(234,88,12,0.14) 45%, transparent 72%)',
          }}
        />

        {/* Centerpiece 3D Beveled Obsidian Monolith */}
        <div className="relative z-10">
          <UniverseCube3DCanvas
            activeIndex={activeDisciplineIdx}
            onSelectNext={handleCycleNext}
          />
        </div>
      </div>

      {/* Discipline Interactive Controls & Concise Context Below Cube */}
      <div className="relative mx-auto mt-6 max-w-[760px] px-6 text-center">
        <div
          role="group"
          aria-label="Filter intended business disciplines"
          className="inline-flex flex-wrap items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] p-1.5"
        >
          {BUSINESS_DISCIPLINES.map((disc, idx) => {
            const isSelected = idx === activeDisciplineIdx;
            return (
              <button
                key={disc.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectDiscipline(idx)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A] ${
                  isSelected
                    ? 'bg-[#FF6B1A] text-white shadow-[0_6px_20px_-6px_rgba(255,107,26,0.7)]'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {disc.title}
              </button>
            );
          })}
        </div>

        <div key={active.id} className="xd-panel-fade mt-7">
          <p className="font-display text-lg font-medium text-white">
            {active.subheading}
          </p>
          <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#A1A1AA]">
            {active.bodyParagraphs[0]} {active.bodyParagraphs[1]}
          </p>

          {/* Quiet Unboxed Areas of Focus Row */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs text-[#D4D4D8]">
            {active.areasOfFocus.map((area, i) => (
              <span key={area} className="inline-flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden="true" className="text-[#FF6B1A]/70">
                    ·
                  </span>
                )}
                <span>{area}</span>
              </span>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-[11px] leading-relaxed text-[#71717A]">
          Regulatory Notice: The disciplines outlined above communicate XD
          CAPITAL&apos;s intended areas of institutional focus and are not a
          representation of currently authorized financial services unless
          confirmed operational and legally licensed.
        </p>
      </div>
    </section>
  );
}

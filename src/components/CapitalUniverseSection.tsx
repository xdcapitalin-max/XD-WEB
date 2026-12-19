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
import { CAPABILITIES_DATA } from '../utils/finance';
import { UniverseCube3DCanvas } from './UniverseCube3DCanvas';

interface CapitalUniverseSectionProps {
  activeCapabilityIdx: number;
  onSelectCapability: (index: number) => void;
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
  activeCapabilityIdx,
  onSelectCapability,
}: CapitalUniverseSectionProps) {
  const active =
    CAPABILITIES_DATA[activeCapabilityIdx] ?? CAPABILITIES_DATA[0];

  const handleCycleNext = () => {
    onSelectCapability((activeCapabilityIdx + 1) % CAPABILITIES_DATA.length);
  };

  return (
    <section
      id="capabilities"
      className="xd-cube-horizon scroll-mt-20 relative overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="relative mx-auto max-w-[1200px] px-6 md:px-10 text-center">
        <div className="xd-eyebrow mb-4 inline-flex items-center">
          Our Capabilities
        </div>
        <h2 className="xd-headline-sheen font-display text-[clamp(2rem,4.4vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.035em] [text-wrap:balance]">
          Two Disciplines. One Investment Mindset.
        </h2>
      </div>

      {/* Full-Width Seamless Marquee Strip Passing Behind Centerpiece 3D Cube */}
      <div className="relative mt-10 sm:mt-14 py-8">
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
            activeIndex={activeCapabilityIdx}
            onSelectNext={handleCycleNext}
          />
        </div>
      </div>

      {/* Interactive Division Selector Below Cube */}
      <div className="relative mx-auto mt-4 max-w-[780px] px-6 text-center">
        <div
          role="group"
          aria-label="Inspect XD Capital business divisions"
          className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] p-1.5"
        >
          {CAPABILITIES_DATA.map((item, idx) => {
            const isSelected = idx === activeCapabilityIdx;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectCapability(idx)}
                className={`rounded-lg px-4 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A] ${
                  isSelected
                    ? 'bg-[#FF6B1A] text-white shadow-[0_6px_20px_-6px_rgba(255,107,26,0.7)]'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {item.code}. {item.title}
              </button>
            );
          })}
        </div>

        <p key={active.id} className="xd-panel-fade mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[#A1A1AA]">
          {active.shortDescription}
        </p>
      </div>

      {/* Full 3-Column Obsidian Capabilities Grid (A, B, C Always Readable) */}
      <div className="relative mx-auto mt-14 max-w-[1160px] px-6 md:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          {CAPABILITIES_DATA.map((cap, idx) => {
            const isHighlighted = idx === activeCapabilityIdx;
            return (
              <article
                key={cap.id}
                onClick={() => onSelectCapability(idx)}
                className={`xd-obsidian-card rounded-2xl p-6 sm:p-7 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                  isHighlighted
                    ? 'border-[#FF6B1A]/45 shadow-[0_24px_60px_-24px_rgba(255,107,26,0.34)]'
                    : 'hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[#FF8A3D]">
                      Division {cap.code}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                      {cap.tag}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {cap.shortDescription}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.07] pt-5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A] mb-3">
                    Focus Areas
                  </div>
                  <ul className="grid grid-cols-1 gap-2 text-xs text-[#D4D4D8]">
                    {cap.focusAreas.map((area) => (
                      <li key={area} className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`h-1 w-1 shrink-0 rounded-full ${
                            isHighlighted ? 'bg-[#FF8A3D]' : 'bg-white/30'
                          }`}
                        />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-[11px] leading-relaxed text-[#71717A]">
          Planning Stage Notice: Investment management capabilities described
          above are planned initiatives subject to applicable Indian laws,
          registrations, regulatory approvals, and authorisations.
        </p>
      </div>
    </section>
  );
}

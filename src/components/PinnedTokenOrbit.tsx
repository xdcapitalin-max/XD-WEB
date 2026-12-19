import { Compass, Shield, Target } from 'lucide-react';
import { useRef } from 'react';
import { BRAND_PRINCIPLES } from '../utils/finance';
import { easeOutCubic, mapRange, useSectionScrollProgress } from '../utils/scrollProgress';

const PRINCIPLE_ICONS = [Compass, Shield, Target];

const ORBIT_OFFSETS = [
  { x: -340, y: 120 },
  { x: 0, y: 165 },
  { x: 340, y: 120 },
];

/**
 * Replicates reference video 00:05–00:08 scroll choreography:
 * Headline fades in -> compact horizontal stack of metallic tokens sits inline ->
 * tokens expand outward and anchor the three crisp principle cards (Vision, Philosophy, Mission).
 */
export function PinnedTokenOrbit() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progress = useSectionScrollProgress(sectionRef);

  const headingOp = mapRange(progress, 0.0, 0.22, 0.22, 1);
  const burst = easeOutCubic(mapRange(progress, 0.22, 0.64, 0, 1));
  const cardTextOp = mapRange(progress, 0.45, 0.72, 0, 1);

  return (
    <section
      ref={sectionRef}
      className="relative h-[210vh] w-full bg-[#050505]"
      data-testid="pinned-token-orbit"
      data-progress={progress.toFixed(2)}
    >
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-5 sm:px-8">
        {/* Centered headline */}
        <div
          className="relative z-10 text-center transition-transform duration-75"
          style={{
            opacity: headingOp,
            transform: `translate3d(0, ${-burst * 64}px, 0)`,
          }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D4A55A]">
            About XD Capital
          </p>
          <h2
            className="xd-display-sheen mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            Built on Conviction.
          </h2>
        </div>

        {/* Inline compact metallic tokens that burst outward on desktop */}
        <div className="relative z-20 mt-8 hidden w-full max-w-6xl items-center justify-center md:flex">
          {BRAND_PRINCIPLES.map((item, idx) => {
            const Icon = PRINCIPLE_ICONS[idx];
            const offset = ORBIT_OFFSETS[idx];
            const clusterX = (idx - 1) * 44;
            const tx = clusterX + (offset.x - clusterX) * burst;
            const ty = offset.y * burst;
            return (
              <div
                key={item.id}
                className="absolute flex w-72 flex-col items-center text-center"
                style={{
                  transform: `translate3d(${tx}px, ${ty}px, 0)`,
                }}
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-full border shadow-lg transition-colors ${
                    idx === 1
                      ? 'border-[#FF6B1A]/60 bg-gradient-to-br from-[#FF6B1A]/25 to-[#18120e] text-[#FF944D]'
                      : 'border-[#D4A55A]/50 bg-gradient-to-br from-[#D4A55A]/20 to-[#141416] text-[#D4A55A]'
                  }`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>

                <div
                  className="xd-bento-card mt-5 w-full rounded-2xl p-6 text-left"
                  style={{
                    opacity: cardTextOp,
                    transform: `translate3d(0, ${(1 - cardTextOp) * 16}px, 0)`,
                  }}
                >
                  <h3 className="text-lg font-semibold text-[#F5F5F0]">{item.label}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.statement}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean stacked mobile fallback (no overlapping transforms on narrow touch viewports) */}
        <div className="mt-10 grid w-full max-w-md gap-4 md:hidden">
          {BRAND_PRINCIPLES.map((item, idx) => {
            const Icon = PRINCIPLE_ICONS[idx];
            return (
              <div key={item.id} className="xd-bento-card flex items-start gap-4 rounded-2xl p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4A55A]/45 bg-[#D4A55A]/10 text-[#D4A55A]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#F5F5F0]">{item.label}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#A1A1AA]">{item.statement}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

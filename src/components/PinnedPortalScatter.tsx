import { useRef } from 'react';
import portalArchImg from '../assets/images/xd_rose_portal_spire_1797688428650.jpg';
import { CORE_PILL_LABELS } from '../utils/finance';
import { easeOutCubic, mapRange, useSectionScrollProgress } from '../utils/scrollProgress';

const SCATTER_VECTORS: Array<{
  tx: number;
  ty: number;
  rot: number;
  tone: 'light' | 'dark';
}> = [
  { tx: -380, ty: -105, rot: -10, tone: 'light' },
  { tx: 370, ty: -115, rot: 9, tone: 'dark' },
  { tx: -420, ty: 10, rot: 7, tone: 'dark' },
  { tx: 420, ty: 20, rot: -8, tone: 'light' },
  { tx: -340, ty: 120, rot: -6, tone: 'light' },
  { tx: 345, ty: 118, rot: 8, tone: 'dark' },
];

/**
 * Scroll-pinned centerpiece replicating reference choreography:
 * 1) Three-line headline reveals sequentially from muted plum-gray to pearl white.
 * 2) Glowing horizontal oval portal expands revealing the obsidian/rose skyscraper spire.
 * 3) Crisp pill badges stack cleanly in the center and then scatter radially outward on scroll.
 */
export function PinnedPortalScatter() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progress = useSectionScrollProgress(sectionRef);

  const line1Op = mapRange(progress, 0.0, 0.16, 0.25, 1);
  const line2Op = mapRange(progress, 0.08, 0.24, 0.2, 1);
  const line3Op = mapRange(progress, 0.16, 0.34, 0.16, 1);
  const headlineSettle = mapRange(progress, 0.68, 0.92, 1, 0.32);

  const portalIn = easeOutCubic(mapRange(progress, 0.18, 0.42, 0, 1));
  const portalOut = mapRange(progress, 0.56, 0.72, 1, 0);
  const portalOpacity = portalIn * portalOut;
  const portalScale = 0.78 + portalIn * 0.22;

  const pillsAppear = easeOutCubic(mapRange(progress, 0.44, 0.6, 0, 1));
  const scatterT = easeOutCubic(mapRange(progress, 0.66, 0.94, 0, 1));

  const captionOp = mapRange(progress, 0.74, 0.95, 0, 1);

  return (
    <section
      ref={sectionRef}
      id="explore-xd"
      className="relative h-[230vh] w-full bg-[#050406]"
      data-testid="pinned-portal-scatter"
      data-progress={progress.toFixed(2)}
    >
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-5 sm:px-8">
        {/* Stacked Kinetic Headline */}
        <div
          className="relative z-10 flex max-w-4xl flex-col items-center text-center will-change-transform"
          style={{
            opacity: headlineSettle,
            transform: `translate3d(0, ${-portalIn * 118 + scatterT * 42}px, 0)`,
          }}
        >
          <h2 className="text-3xl font-semibold tracking-[-0.03em] leading-[1.08] sm:text-5xl lg:text-6xl">
            <span
              className="block text-[#F7F4F6]"
              style={{ opacity: line1Op }}
            >
              Research, discipline,
            </span>
            <span
              className="block text-[#F7F4F6]"
              style={{ opacity: line2Op }}
            >
              and risk awareness
            </span>
            <span
              className="block text-[#A89EAD]"
              style={{ opacity: line3Op }}
            >
              for modern markets
            </span>
          </h2>
        </div>

        {/* Architectural Oval Aperture with flanking rose-copper & lavender wings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center will-change-transform"
          style={{
            opacity: portalOpacity,
            transform: `translate3d(0, 128px, 0) scale(${portalScale})`,
          }}
        >
          <div className="relative flex items-center justify-center">
            <div className="xd-portal-wing absolute -left-24 h-36 w-52 rounded-full sm:-left-32 sm:h-44 sm:w-72" />
            <div className="xd-portal-wing absolute -right-24 h-36 w-52 rounded-full sm:-right-32 sm:h-44 sm:w-72" />
            <div className="relative h-40 w-72 overflow-hidden rounded-[999px] border border-[#C88A7E]/45 bg-[#0C090E] shadow-[0_30px_90px_rgba(0,0,0,0.92)] sm:h-52 sm:w-[25rem]">
              <img
                src={portalArchImg}
                alt="Symmetrical dark obsidian financial skyscraper illuminated by dusky rose-copper and lavender rim light"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />
            </div>
          </div>
        </div>

        {/* Pill Stack -> Radial Outward Scatter */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center will-change-transform"
          style={{ opacity: pillsAppear }}
        >
          {CORE_PILL_LABELS.map((label, idx) => {
            const vec = SCATTER_VECTORS[idx % SCATTER_VECTORS.length];
            const stackY = (idx - 2.5) * 40;
            const stackX = (idx % 2 === 0 ? -1 : 1) * 26;
            const x = stackX + vec.tx * scatterT;
            const y = stackY + (vec.ty - stackY) * scatterT;
            const rot = (idx % 2 === 0 ? -3 : 3) * (1 - scatterT) + vec.rot * scatterT;
            const isLight = vec.tone === 'light';
            return (
              <div
                key={label}
                className={`absolute rounded-full px-5 py-2.5 text-xs font-semibold tracking-tight whitespace-nowrap shadow-xl sm:px-7 sm:py-3 sm:text-sm ${
                  isLight
                    ? 'bg-[#F7F4F6] text-[#0B080D]'
                    : 'border border-white/15 bg-[#161119]/95 text-[#F7F4F6]'
                }`}
                style={{
                  transform: `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg) scale(${0.86 + pillsAppear * 0.14})`,
                }}
              >
                {label}
              </div>
            );
          })}
        </div>

        {/* Settled bottom anchor caption */}
        <div
          className="absolute bottom-14 z-10 px-6 text-center sm:bottom-20"
          style={{ opacity: captionOp }}
        >
          <p className="text-xs uppercase tracking-[0.2em] text-[#C88A7E]">
            XD Capital Framework
          </p>
          <p className="mt-2 text-lg font-semibold text-[#F7F4F6] sm:text-2xl">
            Two disciplines. One investment mindset.
          </p>
        </div>
      </div>
    </section>
  );
}

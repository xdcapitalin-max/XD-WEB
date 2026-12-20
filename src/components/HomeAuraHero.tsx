import { ArrowDown, ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import desktopHeroImg from '../assets/images/xd_cosmic_wealth_hero_desktop_1797754238980.jpg';
import mobileHeroImg from '../assets/images/xd_cosmic_wealth_hero_mobile_1797754238331.jpg';
import type { PageId } from '../utils/navigation';
import { XdCapitalLogo3D } from './XdCapitalLogo3D';

interface HomeAuraHeroProps {
  onNavigate: (page: PageId) => void;
  onExploreClick: () => void;
}

/**
 * Full-viewport cosmic luxury front-page hero inspired by the reference layout:
 * floating 3D gold bullion bars, embossed dollar coins, and fanned currency notes
 * along sweeping lavender & rose-copper light ribbons, framing the headline and
 * the box-free 3D extruded XD Capital logo in matching metallic tones.
 *
 * Lightweight GPU-only rendering (zero WebGL, zero backdrop-blur, zero scroll re-renders)
 * for instant loading and silky smooth mobile performance.
 */
export function HomeAuraHero({ onNavigate, onExploreClick }: HomeAuraHeroProps) {
  const bgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const applyScroll = () => {
      rafId = 0;
      const y = Math.min(600, window.scrollY);
      if (bgRef.current) {
        bgRef.current.style.transform = `translate3d(0, ${(y * -0.04).toFixed(1)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(applyScroll);
    };

    applyScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#050408]">
      {/* Responsive art-directed cosmic gold bullion, dollar coin & currency note backdrop */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <picture>
          <source media="(max-width: 767px)" srcSet={mobileHeroImg} />
          <img
            src={desktopHeroImg}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
        </picture>
        {/* Dark core vignette behind center headline, 3D logo & copy (wider on mobile so edges fade smoothly over ribbons) */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_96%_62%_at_50%_50%,rgba(6,5,10,0.72)_0%,rgba(6,5,10,0.44)_58%,rgba(5,4,8,0.22)_82%,rgba(5,4,8,0.34)_100%)] sm:bg-[radial-gradient(ellipse_58%_56%_at_50%_50%,rgba(6,5,10,0.52)_0%,rgba(6,5,10,0.18)_65%,rgba(5,4,8,0.34)_100%)]" />
        {/* Clean seamless bottom fade into lower sections */}
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#050406] via-[#050406]/65 to-transparent" />
      </div>

      {/* Top spacer matching fixed navbar (desktop 1-row, mobile 2-row visible pill nav) */}
      <div className="h-28 md:h-20 shrink-0" aria-hidden="true" />

      {/* Center focal composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-5 pt-4 pb-6 text-center sm:px-8 sm:pt-6">
        {/* Stacked Display Headline echoing the reference focal hierarchy */}
        <div className="relative inline-flex flex-col items-center">
          {/* Two subtle 4-point star sparkles mirroring the star inside the XD Capital logo */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="pointer-events-none absolute -left-6 top-6 h-4 w-4 text-[#EAE4F2]/90 sm:-left-10 sm:top-8 sm:h-5 sm:w-5"
            fill="currentColor"
          >
            <path d="M12 1l2.2 8.2L22 12l-7.8 2.8L12 23l-2.2-8.2L2 12l7.8-2.8L12 1z" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="pointer-events-none absolute -right-5 bottom-1 h-4 w-4 text-[#F3D8D0]/90 sm:-right-9 sm:bottom-2 sm:h-5 sm:w-5"
            fill="currentColor"
          >
            <path d="M12 2l2 7.5L21 12l-7 2.5L12 22l-2-7.5L3 12l7-2.5L12 2z" />
          </svg>

          <h1
            className="xd-display-sheen text-3xl font-bold tracking-[-0.03em] leading-[1.06] sm:text-5xl lg:text-[4rem]"
            style={{ textWrap: 'balance' }}
          >
            Capital. Strategically
            <span className="block">Deployed.</span>
          </h1>
        </div>

        {/* Box-free sculpted 3D XD Capital Logo in exact cosmic rose-copper, mauve & periwinkle-lavender theme */}
        <XdCapitalLogo3D className="my-7 py-2 sm:my-9 sm:py-3" />

        {/* Tagline & Concise Description */}
        <p className="text-base font-semibold tracking-[0.01em] text-[#F4ECEA] sm:text-xl">
          Independent thinking. Disciplined capital.
        </p>

        <p className="mt-2.5 max-w-lg text-xs leading-relaxed text-[#D8D1DF] sm:text-sm">
          An emerging financial venture focused on proprietary trading and investment management.
        </p>

        {/* Two crisp inline information rows matching the reference layout */}
        <div className="mt-5 flex flex-col items-center gap-2 text-xs text-[#F2ECF5] sm:text-[13px]">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="rounded-full border border-white/25 bg-[#120E18]/80 px-3 py-0.5 text-[11px] font-medium text-[#EEDAD4]">
              Focus
            </span>
            <span className="text-[#F0EBF4]">Proprietary Trading · Investment Management</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="rounded-full border border-white/25 bg-[#120E18]/80 px-3 py-0.5 text-[11px] font-medium text-[#DCE0F4]">
              Stage
            </span>
            <span className="text-[#F0EBF4]">Planning to Launch · Informational Overview</span>
          </div>
        </div>

        {/* Luminous Primary Pill CTA + Secondary Action */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className="xd-pill-cta inline-flex items-center gap-2.5 rounded-full py-2.5 pl-7 pr-6 text-sm font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C88A7E]"
          >
            <span>Calculate Growth</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('what-we-do')}
            className="inline-flex items-center rounded-full border border-white/25 bg-[#120E18]/80 px-5 py-2.5 text-sm font-medium text-[#F7F4F6] transition-colors hover:border-[#C88A7E]/75 hover:bg-[#1E1726] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C88A7E]"
          >
            What We Do
          </button>
        </div>
      </div>

      {/* Bottom cue bar */}
      <div className="relative z-10 flex flex-col items-center pb-5 pt-2">
        <button
          type="button"
          onClick={onExploreClick}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#09070D]/80 px-4 py-1.5 text-[11px] font-medium text-[#E5DFE8] transition-colors hover:border-[#C88A7E]/65 hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88A7E]"
        >
          <span>Explore XD Capital</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#C88A7E]" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

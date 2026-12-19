import { ArrowDown, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import heroWaveImg from '../assets/images/xd_rose_wave_hero_1797688427383.jpg';
import type { PageId } from '../utils/navigation';

interface HomeAuraHeroProps {
  onNavigate: (page: PageId) => void;
  onExploreClick: () => void;
}

/**
 * Full-viewport sculpted velvet wave hero inspired by the reference visual:
 * hazy lavender-periwinkle mist above, dusty rose-copper & plum-mauve crest,
 * pure obsidian trough below, crisp white headline & luminous white pill CTA.
 */
export function HomeAuraHero({ onNavigate, onExploreClick }: HomeAuraHeroProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        setScrollY(Math.min(700, window.scrollY));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const contentShift = scrollY * 0.22;
  const contentFade = Math.max(0.2, 1 - scrollY / 620);

  return (
    <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#050406]">
      {/* Sculpted Rose-Copper & Hazy Lavender Wave Artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          transform: `translate3d(0, ${scrollY * -0.06}px, 0) scale(${1 + scrollY * 0.00022})`,
        }}
      >
        <img
          src={heroWaveImg}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        {/* Subtle atmospheric film grain veil */}
        <div className="xd-grain-overlay absolute inset-0" />
        {/* Soft contrast scrim behind center display text + obsidian bottom bleed */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_66%_44%_at_50%_46%,rgba(8,5,10,0.68)_0%,rgba(8,5,10,0.34)_62%,transparent_100%)] sm:bg-[radial-gradient(ellipse_56%_40%_at_50%_54%,rgba(8,5,10,0.68)_0%,rgba(8,5,10,0.28)_58%,transparent_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#050406] via-[#050406]/70 to-transparent" />
      </div>

      {/* Top spacer for fixed navbar */}
      <div className="h-20 shrink-0" aria-hidden="true" />

      {/* Center focal content */}
      <div
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 text-center sm:px-8"
        style={{
          transform: `translate3d(0, ${contentShift}px, 0)`,
          opacity: contentFade,
        }}
      >
        <h1
          className="xd-display-sheen text-4xl font-semibold tracking-[-0.03em] leading-[1.06] sm:text-6xl lg:text-[4.65rem] drop-shadow-[0_6px_30px_rgba(0,0,0,0.55)]"
          style={{ textWrap: 'balance' }}
        >
          Capital. Strategically Deployed.
        </h1>

        <p className="mt-6 text-base font-medium tracking-[0.01em] text-[#E6D4CF] sm:text-xl drop-shadow-[0_2px_16px_rgba(0,0,0,0.65)]">
          Independent thinking. Disciplined capital.
        </p>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#DDD6DF] sm:text-base drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
          An emerging financial venture focused on proprietary trading and investment management.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className="xd-pill-cta inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-sm font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C88A7E]"
          >
            <span>Calculate Growth</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#161318] text-[#F7F4F6]">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('what-we-do')}
            className="inline-flex items-center rounded-full border border-white/25 bg-[#120D14]/65 px-5 py-3 text-sm font-medium text-[#F7F4F6] backdrop-blur-md transition-colors hover:border-[#C88A7E]/70 hover:bg-[#1B141E]/80 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C88A7E]"
          >
            What We Do
          </button>
        </div>
      </div>

      {/* Bottom cue bar + curved black curtain overlap */}
      <div className="relative z-10 mt-14 flex flex-col items-center">
        <button
          type="button"
          onClick={onExploreClick}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0A080C]/65 px-4 py-2 text-xs font-medium text-[#E5DFE8] backdrop-blur-md transition-colors hover:border-[#C88A7E]/65 hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88A7E]"
        >
          <span>Explore XD Capital</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#C88A7E]" aria-hidden="true" />
        </button>

        <div
          aria-hidden="true"
          className="h-14 w-full rounded-t-[36px] bg-[#050406] shadow-[0_-24px_60px_rgba(0,0,0,0.92)] sm:h-20 sm:rounded-t-[48px]"
        />
      </div>
    </section>
  );
}

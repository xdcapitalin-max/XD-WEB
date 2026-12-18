import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Compass, Layers, ShieldCheck } from 'lucide-react';
import {
  BRAND_STATEMENTS,
  BUSINESS_DISCIPLINES,
  HOME_CORE_PRINCIPLES,
  TRUST_PRINCIPLES,
} from '../utils/finance';
import type { PageId } from '../utils/navigation';
import { ArchitecturalShowcaseFrame } from '../components/ArchitecturalShowcaseFrame';
import {
  HeroMarkets3DCanvas,
  type HeroMarketPillar,
} from '../components/HeroMarkets3DCanvas';
import { Scroll3DSlide } from '../components/Scroll3DSlide';
import { XdCapitalLogo } from '../components/XdCapitalLogo';
import {
  ArchitecturalGridOverlay,
  CelestialSkylineSpaceBackdrop,
  FloatingCrystalStar,
  FloatingGlassCoin,
  OrbitalRingAccent,
} from '../components/Atmospheric3DAccents';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

const HERO_PILLAR_META: Record<
  HeroMarketPillar,
  {
    tabLabel: string;
    heading: string;
    summary: string;
    focus: string;
  }
> = {
  equities: {
    tabLabel: 'Independent Thinking',
    heading: '01 · Conviction',
    summary: HOME_CORE_PRINCIPLES[0].description,
    focus: 'Research-Led Analysis',
  },
  liquidity: {
    tabLabel: 'Disciplined Capital',
    heading: '02 · Discipline',
    summary: HOME_CORE_PRINCIPLES[1].description,
    focus: 'Structured Risk Frameworks',
  },
  credit: {
    tabLabel: 'Enduring Value',
    heading: '03 · Perspective',
    summary: HOME_CORE_PRINCIPLES[2].description,
    focus: 'Long-Term Institutional Horizon',
  },
};

export function HomePage({ onNavigate }: HomePageProps) {
  const [activePillar, setActivePillar] = useState<HeroMarketPillar>('equities');
  const heroRef = useRef<HTMLElement | null>(null);
  const heroBgRef = useRef<HTMLDivElement | null>(null);
  const heroStageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const isCompactMobile =
      window.matchMedia?.('(pointer: coarse)').matches ||
      window.innerWidth < 768;

    let rafId = 0;
    const applyHeroScroll = () => {
      rafId = 0;
      const el = heroRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0) return;

      const scrolledPast = Math.max(0, -rect.top);
      const frac = Math.min(1, scrolledPast / Math.max(rect.height * 0.75, 1));

      if (heroBgRef.current && !isCompactMobile) {
        heroBgRef.current.style.transform = `translate3d(0, ${(
          frac * 28
        ).toFixed(1)}px, 0) scale(${(1 + frac * 0.05).toFixed(3)})`;
      }
      if (heroStageRef.current) {
        const yOffset = isCompactMobile ? frac * 8 : frac * 18;
        heroStageRef.current.style.transform = `translate3d(0, ${(-yOffset).toFixed(
          1
        )}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyHeroScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const pillarMeta = HERO_PILLAR_META[activePillar];

  return (
    <div>
      {/* SECTION 1: HERO (Editorial composition + 3D Skyline, Candlesticks & Space Centerpiece) */}
      <section
        ref={heroRef}
        className="relative overflow-hidden ambrose-hero-backdrop text-[#09090B]"
      >
        <div
          ref={heroBgRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <CelestialSkylineSpaceBackdrop />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ambrose-grain opacity-50"
        />
        <ArchitecturalGridOverlay />

        <div className="relative mx-auto max-w-[1260px] px-6 pt-5 pb-8 md:px-10 md:pt-7 md:pb-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Top-Left: Logo, Main Headline, Supporting Headline & CTAs */}
            <div className="lg:col-span-5 space-y-4 xd-stagger-3d">
              <div className="flex flex-wrap items-center gap-3">
                <XdCapitalLogo variant="dark" size="md" />
                <span aria-hidden="true" className="text-[#9A6F18]">
                  ·
                </span>
                <span className="text-xs font-medium tracking-wide text-[#3F3F46]">
                  Investment House · Origin India
                </span>
              </div>

              <h1
                className="font-display font-semibold tracking-tight text-black leading-[1.06]"
                style={{
                  fontSize: 'clamp(2.25rem, 3.65vw, 3.4rem)',
                  textWrap: 'balance',
                }}
              >
                {BRAND_STATEMENTS.coreMessage}
              </h1>

              <p className="text-sm leading-relaxed text-[#3F3F46] max-w-md">
                An independent investment house focused on capital management,
                strategic investments, and long-term value creation.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(0,0,0,0.32)] transition-all duration-150 hover:bg-[#27272A] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Discover XD CAPITAL</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('philosophy')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/20 bg-white/90 px-4 py-2.5 text-xs sm:text-sm font-medium text-black transition-colors hover:bg-black/5 hover:border-[#B8862D] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Our Investment Philosophy</span>
                </button>
              </div>
            </div>

            {/* Top-Right: Liquid Glass Architectural Card */}
            <div className="lg:col-span-7 xd-stagger-3d" style={{ animationDelay: '90ms' }}>
              <div className="xd-card-3d xd-liquid-glass rounded-3xl p-5 sm:p-6">
                <div
                  role="group"
                  aria-label="Select XD CAPITAL institutional pillar"
                  className="flex flex-wrap items-center gap-2"
                >
                  {(Object.keys(HERO_PILLAR_META) as HeroMarketPillar[]).map(
                    (key) => {
                      const active = activePillar === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setActivePillar(key)}
                          aria-pressed={active}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? 'border-black bg-black text-white shadow-sm'
                              : 'border-black/14 bg-white/40 backdrop-blur-md text-[#27272A] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),inset_0_0_8px_rgba(15,23,42,0.06)] hover:border-[#B8862D] hover:text-black'
                          }`}
                        >
                          {HERO_PILLAR_META[key].tabLabel}
                        </button>
                      );
                    }
                  )}
                </div>

                <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-center">
                  <div className="sm:col-span-7 space-y-2">
                    <div className="text-xs font-semibold text-[#9A6F18]">
                      {pillarMeta.heading}
                    </div>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-[#27272A]">
                      {pillarMeta.summary}
                    </p>
                    <div className="pt-1 text-xs font-medium text-[#52525B]">
                      {pillarMeta.focus}
                    </div>
                  </div>

                  {/* Liquid Glass Inset Visual */}
                  <div className="sm:col-span-5 xd-liquid-glass-inset rounded-2xl p-4 space-y-2">
                    <div className="text-[11px] font-semibold text-[#9A6F18]">
                      Institutional Ethos
                    </div>
                    <p className="text-xs leading-relaxed text-[#3F3F46]">
                      At XD CAPITAL, we believe wealth is not simply
                      accumulated. It is built through discipline, intelligence,
                      conviction, and a long-term perspective.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CENTERPIECE: Interactive 3D High-Rise Skyline, Candlesticks & Space Sculpture */}
          <div ref={heroStageRef} className="relative -mt-2">
            <HeroMarkets3DCanvas
              activePillar={activePillar}
              onSelectPillar={setActivePillar}
            />
          </div>

          {/* BOTTOM TIER: 3-Column Brand Anchor Band */}
          <div className="mt-2 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5 xd-card-3d xd-liquid-glass rounded-3xl p-5">
              <div className="relative space-y-2">
                <div className="text-xs font-semibold text-[#9A6F18]">
                  Brand Mandate
                </div>
                <h2 className="font-display text-base sm:text-lg font-semibold text-black">
                  {BRAND_STATEMENTS.supportingStatement}
                </h2>
                <p className="text-xs leading-relaxed text-[#3F3F46]">
                  {BRAND_STATEMENTS.positioningStatement}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('what-we-do')}
                  className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-black hover:text-[#9A6F18] transition-colors cursor-pointer"
                >
                  <span>Explore Intended Focus Areas</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-col items-start lg:items-center justify-end pb-1">
              <div className="flex items-center -space-x-2">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-black shadow-xs"
                >
                  <Compass className="h-4 w-4" />
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B8862D]/40 bg-[#FFFBEB] text-[#9A6F18] shadow-xs"
                >
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-[#F4F4F5] text-[#059669] shadow-xs"
                >
                  <Layers className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-2.5 font-display text-lg font-semibold text-black">
                India · Global Vision
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#52525B] lg:text-center max-w-[230px]">
                Building an enduring investment house subject to regulatory
                authorization.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-end space-y-2.5 pb-1 lg:text-right lg:items-end">
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#3F3F46] max-w-sm">
                Corporate identity and early institutional relationships—connect
                directly via{' '}
                <a
                  href="mailto:xdcapital.in@gmail.com"
                  className="font-semibold text-black underline decoration-[#B8862D] underline-offset-4 hover:text-[#9A6F18]"
                >
                  xdcapital.in@gmail.com
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-black hover:text-[#9A6F18] transition-colors cursor-pointer"
              >
                <span>Contact XD CAPITAL</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTRODUCTION (Chevron 3D Monolith Showcase Frame) */}
      <ArchitecturalShowcaseFrame onNavigate={onNavigate} />

      {/* SECTION 3: OUR CORE PRINCIPLES */}
      <section className="relative overflow-hidden border-t border-black/10 xd-strategies-gradient py-16 md:py-22 text-[#09090B]">
        <ArchitecturalGridOverlay />
        <FloatingCrystalStar
          variant="gold"
          size={110}
          className="hidden lg:block absolute top-10 right-12 opacity-75"
        />
        <div className="relative mx-auto max-w-[1220px] px-6 md:px-10">
          <Scroll3DSlide direction="left">
            <div className="max-w-xl space-y-2">
              <div className="text-xs font-semibold tracking-wide text-[#9A6F18]">
                Our Core Principles
              </div>
              <h2
                className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-black"
                style={{ textWrap: 'balance' }}
              >
                Foundations of an institutional perspective.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {HOME_CORE_PRINCIPLES.map((item) => (
                <article
                  key={item.num}
                  className="xd-card-3d xd-liquid-glass rounded-3xl p-7"
                >
                  <div className="font-mono-data text-xs font-semibold text-[#9A6F18]">
                    {item.num}
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-black">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3F3F46]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </Scroll3DSlide>
        </div>
      </section>

      {/* SECTION 4: WHAT WE DO */}
      <section className="relative overflow-hidden border-t border-black/10 xd-markets-gradient py-16 md:py-22 text-[#09090B]">
        <ArchitecturalGridOverlay />
        <FloatingGlassCoin
          size={92}
          className="hidden lg:block absolute top-14 left-10 opacity-75"
        />

        <div className="relative mx-auto max-w-[1220px] px-6 md:px-10">
          <Scroll3DSlide direction="right">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl space-y-2.5">
                <div className="text-xs font-semibold tracking-wide text-[#9A6F18]">
                  What We Do
                </div>
                <h2
                  className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-black"
                  style={{ textWrap: 'balance' }}
                >
                  An integrated perspective on capital.
                </h2>
                <p className="text-sm leading-relaxed text-[#3F3F46]">
                  Our areas of focus reflect different dimensions of financial
                  markets, investment management, and strategic capital
                  allocation.
                </p>
              </div>
              <span className="text-xs text-[#52525B] md:text-right max-w-xs">
                Intended institutional disciplines subject to applicable
                authorizations.
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {BUSINESS_DISCIPLINES.map((item) => (
                <article
                  key={item.id}
                  className="xd-card-3d xd-liquid-glass rounded-3xl p-7 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-2.5">
                    <h3 className="font-display text-xl font-semibold text-black">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#3F3F46]">
                      {item.shortDescription}
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate('what-we-do')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-black hover:text-[#9A6F18] transition-colors cursor-pointer"
                    >
                      <span>Explore {item.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </Scroll3DSlide>
        </div>
      </section>

      {/* SECTION 5 & 6: OUR PHILOSOPHY + TRUST & CREDIBILITY */}
      <section className="relative overflow-hidden border-t border-black/10 xd-vision-stage py-16 md:py-22 text-[#09090B]">
        <ArchitecturalGridOverlay />
        <OrbitalRingAccent className="hidden lg:block absolute -right-12 top-16 opacity-60" />
        <div className="relative mx-auto max-w-[1220px] px-6 md:px-10 space-y-16">
          <Scroll3DSlide direction="left">
            <div className="xd-card-3d xd-liquid-glass grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center rounded-3xl p-8 sm:p-12">
              <div className="lg:col-span-7 space-y-4">
                <div className="text-xs font-semibold text-[#9A6F18]">
                  Our Philosophy
                </div>
                <h2
                  className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-black"
                  style={{ textWrap: 'balance' }}
                >
                  Beyond markets. Beyond moments.
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#3F3F46]">
                  We believe the quality of an investment institution is defined
                  not merely by its opportunities, but by the principles guiding
                  its decisions. Research, discipline, risk awareness, and
                  independent thinking form the foundation of our approach.
                </p>
              </div>
              <div className="lg:col-span-5 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('philosophy')}
                  className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(0,0,0,0.28)] transition-colors hover:bg-[#27272A] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Explore Our Philosophy</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Scroll3DSlide>

          <Scroll3DSlide direction="right">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 space-y-3">
                <div className="text-xs font-semibold text-[#9A6F18]">
                  Trust &amp; Credibility
                </div>
                <h2
                  className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-black"
                  style={{ textWrap: 'balance' }}
                >
                  Trust is built through principles.
                </h2>
                <p className="text-sm leading-relaxed text-[#3F3F46]">
                  Financial responsibility begins with integrity. Our ambition
                  is to build an institution where transparency, accountability,
                  confidentiality, and responsible decision-making remain
                  fundamental to every relationship.
                </p>
              </div>

              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                {TRUST_PRINCIPLES.map((pillar, idx) => (
                  <div
                    key={pillar}
                    className="xd-card-3d xd-liquid-glass rounded-2xl p-5"
                  >
                    <div className="font-mono-data text-xs font-semibold text-[#9A6F18]">
                      0{idx + 1}
                    </div>
                    <div className="mt-2 font-display text-lg font-semibold text-black">
                      {pillar}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Scroll3DSlide>
        </div>
      </section>

      {/* SECTION 7: CLOSING STATEMENT */}
      <section className="relative overflow-hidden border-t border-black/10 xd-waitlist-gradient py-16 md:py-22 text-[#09090B]">
        <ArchitecturalGridOverlay />
        <FloatingCrystalStar
          variant="emerald"
          size={98}
          className="hidden md:block absolute bottom-10 left-14 opacity-70"
        />
        <div className="relative mx-auto max-w-[920px] px-6 md:px-10 text-center space-y-5">
          <Scroll3DSlide>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-black"
              style={{ textWrap: 'balance' }}
            >
              An ambition beyond capital.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm sm:text-[15px] leading-relaxed text-[#3F3F46]">
              We are building toward an enduring investment institution, guided
              by independent thinking and a commitment to responsible capital
              management.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 rounded-full bg-black px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(0,0,0,0.3)] transition-colors hover:bg-[#27272A] cursor-pointer"
              >
                <span>Connect With XD CAPITAL</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="mailto:xdcapital.in@gmail.com"
                className="inline-flex items-center gap-2 rounded-full border border-black/20 bg-white px-6 py-3 text-sm font-medium text-black transition-colors hover:border-[#B8862D] hover:bg-black/5"
              >
                <span>xdcapital.in@gmail.com</span>
              </a>
            </div>
          </Scroll3DSlide>
        </div>
      </section>
    </div>
  );
}

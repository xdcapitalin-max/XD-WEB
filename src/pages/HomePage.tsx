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
  const heroBgRef = useRef<HTMLImageElement | null>(null);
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
      {/* SECTION 1: HERO (Editorial composition + 3D Capital Vault) */}
      <section
        ref={heroRef}
        className="relative overflow-hidden ambrose-hero-backdrop text-white"
      >
        <img
          ref={heroBgRef}
          src="/assets/aistudio/Gemini_Generated_Image__1__b5f2a171.png"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_38%] opacity-[0.18] mix-blend-screen [mask-image:radial-gradient(ellipse_78%_70%_at_48%_42%,black_12%,transparent_80%)]"
        />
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
                <XdCapitalLogo variant="light" size="md" />
                <span aria-hidden="true" className="text-[#E8C27A]/60">
                  ·
                </span>
                <span className="text-xs font-medium tracking-wide text-emerald-100/90">
                  Investment House · Origin India
                </span>
              </div>

              <h1
                className="font-display font-semibold tracking-tight text-white leading-[1.06]"
                style={{
                  fontSize: 'clamp(2.25rem, 3.65vw, 3.4rem)',
                  textWrap: 'balance',
                }}
              >
                {BRAND_STATEMENTS.coreMessage}
              </h1>

              <p className="text-sm leading-relaxed text-emerald-50/85 max-w-md">
                An independent investment house focused on capital management,
                strategic investments, and long-term value creation.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F3D38C] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#08150D] shadow-[0_12px_28px_-10px_rgba(232,194,122,0.55)] transition-all duration-150 hover:bg-[#FAF0D2] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Discover XD CAPITAL</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('philosophy')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E8C27A]/35 bg-white/5 px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors hover:bg-white/15 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Our Investment Philosophy</span>
                </button>
              </div>
            </div>

            {/* Top-Right: Frosted Sunlit Olive-Glass Card */}
            <div className="lg:col-span-7 xd-stagger-3d" style={{ animationDelay: '90ms' }}>
              <div className="xd-card-3d rounded-3xl border border-[#E8C27A]/25 bg-gradient-to-br from-[#233827]/75 via-[#142318]/80 to-[#0B150E]/90 p-5 sm:p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)] backdrop-blur-md md:backdrop-blur-xl">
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
                              ? 'border-[#F3D38C] bg-[#F3D38C] text-[#08150D]'
                              : 'border-[#E8C27A]/25 bg-white/5 text-emerald-50 hover:border-[#E8C27A]/60 hover:bg-white/10'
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
                    <div className="text-xs font-medium text-[#E8C27A]">
                      {pillarMeta.heading}
                    </div>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-emerald-50/95">
                      {pillarMeta.summary}
                    </p>
                    <div className="pt-1 text-xs text-emerald-200/75">
                      {pillarMeta.focus}
                    </div>
                  </div>

                  {/* Architectural Inset Visual */}
                  <div className="sm:col-span-5 rounded-2xl border border-[#E8C27A]/20 bg-gradient-to-br from-[#0B1B12]/95 via-[#102619]/90 to-[#08120C]/95 p-4 space-y-2">
                    <div className="text-[11px] font-medium text-[#6EE7B7]">
                      Institutional Ethos
                    </div>
                    <p className="text-xs leading-relaxed text-emerald-50/85">
                      At XD CAPITAL, we believe wealth is not simply
                      accumulated. It is built through discipline, intelligence,
                      conviction, and a long-term perspective.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CENTERPIECE: Interactive 3D Crystal Arrow, Milled Coins & Star Sculpture */}
          <div ref={heroStageRef} className="relative -mt-2">
            <HeroMarkets3DCanvas
              activePillar={activePillar}
              onSelectPillar={setActivePillar}
            />
          </div>

          {/* BOTTOM TIER: 3-Column Brand Anchor Band */}
          <div className="mt-2 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5 xd-card-3d relative overflow-hidden rounded-3xl border border-[#E8C27A]/25 bg-gradient-to-br from-[#2B3D26]/85 via-[#1B2B1A]/90 to-[#0D170F]/95 p-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]">
              <img
                src="/assets/aistudio/Gemini_Generated_Image_c2288d3c.png"
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_28%] opacity-15 mix-blend-screen [mask-image:radial-gradient(ellipse_85%_85%_at_72%_50%,black_18%,transparent_86%)]"
              />
              <div className="relative space-y-2">
                <div className="text-xs font-medium text-[#E8C27A]">
                  Brand Mandate
                </div>
                <h2 className="font-display text-base sm:text-lg font-semibold text-white">
                  {BRAND_STATEMENTS.supportingStatement}
                </h2>
                <p className="text-xs leading-relaxed text-emerald-50/85">
                  {BRAND_STATEMENTS.positioningStatement}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('what-we-do')}
                  className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#F3D38C] hover:text-white transition-colors cursor-pointer"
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
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8C27A]/35 bg-[#12291C] text-[#6EE7B7]"
                >
                  <Compass className="h-4 w-4" />
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8C27A]/35 bg-[#2A2213] text-[#F3D38C]"
                >
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8C27A]/35 bg-[#122E22] text-emerald-300"
                >
                  <Layers className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-2.5 font-display text-lg font-semibold text-white">
                India · Global Vision
              </div>
              <p className="mt-1 text-xs leading-relaxed text-emerald-100/75 lg:text-center max-w-[230px]">
                Building an enduring investment house subject to regulatory
                authorization.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-end space-y-2.5 pb-1 lg:text-right lg:items-end">
              <p className="text-xs sm:text-[13px] leading-relaxed text-emerald-50/85 max-w-sm">
                Corporate identity and early institutional relationships—connect
                directly via{' '}
                <a
                  href="mailto:xdcapital.in@gmail.com"
                  className="font-medium text-white underline decoration-[#E8C27A]/50 underline-offset-4 hover:text-[#F3D38C]"
                >
                  xdcapital.in@gmail.com
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3D38C] hover:text-white transition-colors cursor-pointer"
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
      <section className="relative overflow-hidden border-t border-[#E8C27A]/15 xd-strategies-gradient py-16 md:py-22 text-white">
        <ArchitecturalGridOverlay />
        <FloatingCrystalStar
          variant="gold"
          size={110}
          className="hidden lg:block absolute top-10 right-12 opacity-70"
        />
        <div className="relative mx-auto max-w-[1220px] px-6 md:px-10">
          <Scroll3DSlide direction="left">
            <div className="max-w-xl space-y-2">
              <div className="text-xs font-medium tracking-wide text-[#E8C27A]">
                Our Core Principles
              </div>
              <h2
                className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                Foundations of an institutional perspective.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {HOME_CORE_PRINCIPLES.map((item) => (
                <article
                  key={item.num}
                  className="xd-card-3d rounded-3xl border border-[#E8C27A]/20 bg-gradient-to-br from-[#193020]/70 via-[#102016]/75 to-transparent p-7 backdrop-blur-md hover:border-[#E8C27A]/50"
                >
                  <div className="font-mono-data text-xs font-semibold text-[#E8C27A]">
                    {item.num}
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-emerald-50/80">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </Scroll3DSlide>
        </div>
      </section>

      {/* SECTION 4: WHAT WE DO */}
      <section className="relative overflow-hidden border-t border-[#E8C27A]/15 xd-markets-gradient py-16 md:py-22 text-white">
        <ArchitecturalGridOverlay />
        <FloatingGlassCoin
          size={92}
          className="hidden lg:block absolute top-14 left-10 opacity-70"
        />
        <img
          src="/assets/aistudio/Gemini_Generated_Image_c2288d3c.png"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[80%_25%] opacity-[0.1] mix-blend-screen blur-[1px] [mask-image:radial-gradient(ellipse_70%_65%_at_80%_30%,black_10%,transparent_80%)]"
        />

        <div className="relative mx-auto max-w-[1220px] px-6 md:px-10">
          <Scroll3DSlide direction="right">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl space-y-2.5">
                <div className="text-xs font-medium tracking-wide text-[#6EE7B7]">
                  What We Do
                </div>
                <h2
                  className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white"
                  style={{ textWrap: 'balance' }}
                >
                  An integrated perspective on capital.
                </h2>
                <p className="text-sm leading-relaxed text-emerald-50/80">
                  Our areas of focus reflect different dimensions of financial
                  markets, investment management, and strategic capital
                  allocation.
                </p>
              </div>
              <span className="text-xs text-emerald-200/70 md:text-right max-w-xs">
                Intended institutional disciplines subject to applicable
                authorizations.
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {BUSINESS_DISCIPLINES.map((item) => (
                <article
                  key={item.id}
                  className="xd-card-3d rounded-3xl border border-[#E8C27A]/20 bg-gradient-to-br from-[#172C1E]/65 via-[#0E1D13]/75 to-[#09140D]/85 p-7 backdrop-blur-md flex flex-col justify-between gap-5 hover:border-[#E8C27A]/50"
                >
                  <div className="space-y-2.5">
                    <h3 className="font-display text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-emerald-50/80">
                      {item.shortDescription}
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate('what-we-do')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8C27A] hover:text-white transition-colors cursor-pointer"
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
      <section className="relative overflow-hidden border-t border-[#E8C27A]/15 bg-gradient-to-b from-[#08130D] via-[#0E2015] to-[#07110B] py-16 md:py-22 text-white">
        <ArchitecturalGridOverlay />
        <OrbitalRingAccent className="hidden lg:block absolute -right-12 top-16 opacity-55" />
        <div className="relative mx-auto max-w-[1220px] px-6 md:px-10 space-y-16">
          <Scroll3DSlide direction="left">
            <div className="xd-card-3d grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center rounded-3xl border border-[#E8C27A]/25 bg-gradient-to-br from-[#1C3322]/75 via-[#102016]/80 to-transparent p-8 sm:p-12 backdrop-blur-md md:backdrop-blur-xl">
              <div className="lg:col-span-7 space-y-4">
                <div className="text-xs font-medium text-[#E8C27A]">
                  Our Philosophy
                </div>
                <h2
                  className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white"
                  style={{ textWrap: 'balance' }}
                >
                  Beyond markets. Beyond moments.
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-emerald-50/85">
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
                  className="inline-flex items-center gap-2 rounded-full bg-[#F3D38C] px-6 py-3 text-xs sm:text-sm font-semibold text-[#08150D] shadow-sm transition-colors hover:bg-[#FAF0D2] cursor-pointer whitespace-nowrap shrink-0"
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
                <div className="text-xs font-medium text-[#6EE7B7]">
                  Trust &amp; Credibility
                </div>
                <h2
                  className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white"
                  style={{ textWrap: 'balance' }}
                >
                  Trust is built through principles.
                </h2>
                <p className="text-sm leading-relaxed text-emerald-50/85">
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
                    className="xd-card-3d rounded-2xl border border-[#E8C27A]/20 bg-[#122519]/75 p-5"
                  >
                    <div className="font-mono-data text-xs text-[#E8C27A]">
                      0{idx + 1}
                    </div>
                    <div className="mt-2 font-display text-lg font-semibold text-white">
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
      <section className="relative overflow-hidden border-t border-[#E8C27A]/15 xd-waitlist-gradient py-16 md:py-22 text-white">
        <ArchitecturalGridOverlay />
        <FloatingCrystalStar
          variant="emerald"
          size={98}
          className="hidden md:block absolute bottom-10 left-14 opacity-65"
        />
        <div className="relative mx-auto max-w-[920px] px-6 md:px-10 text-center space-y-5">
          <Scroll3DSlide>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              An ambition beyond capital.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm sm:text-[15px] leading-relaxed text-emerald-50/85">
              We are building toward an enduring investment institution, guided
              by independent thinking and a commitment to responsible capital
              management.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 rounded-full bg-[#F3D38C] px-7 py-3 text-sm font-semibold text-[#08150D] transition-colors hover:bg-[#FAF0D2] cursor-pointer"
              >
                <span>Connect With XD CAPITAL</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="mailto:xdcapital.in@gmail.com"
                className="inline-flex items-center gap-2 rounded-full border border-[#E8C27A]/35 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#E8C27A]/70 hover:bg-white/10"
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

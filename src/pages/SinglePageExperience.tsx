import { ArrowDown, BarChart3, Lock, Layers, Network, Radio } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { BRAND_PRINCIPLES } from '../utils/finance';
import type { PageId } from '../utils/navigation';
import { InteractiveGlobeCanvas } from '../components/InteractiveGlobeCanvas';
import { HeroCubeClusterCanvas } from '../components/tda/HeroCubeClusterCanvas';
import { IsometricCubeGridCanvas } from '../components/tda/IsometricCubeGridCanvas';
import { MatrixMosaicCanvas } from '../components/tda/MatrixMosaicCanvas';
import { SphereContactSection } from '../components/tda/SphereContactSection';
import { TerminalCalculator } from '../components/tda/TerminalCalculator';
import { WarpTunnelCanvas } from '../components/tda/WarpTunnelCanvas';
import { XdCapitalLogo } from '../components/XdCapitalLogo';

interface SinglePageExperienceProps {
  onNavigate: (page: PageId) => void;
}

/**
 * Continuous single-page scroll experience reproducing the exact choreography,
 * royal sapphire palette, glassmorphism, 3D cube geometry, radiant 4-point star
 * reveal, light tunnel, interactive calculator terminal, expanding cube grid,
 * mosaic wall, and glowing particle sphere from the reference video — 100%
 * adapted to XD Capital's identity and content.
 */
export function SinglePageExperience({ onNavigate }: SinglePageExperienceProps) {
  const [activeHub, setActiveHub] = useState('mumbai');
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const diamondRef = useRef<HTMLDivElement | null>(null);
  const starWrapRef = useRef<HTMLDivElement | null>(null);
  const starCoreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const updateScrollChoreography = () => {
      rafId = 0;
      const vh = window.innerHeight || 800;

      // Chapter 03 expanding sapphire diamond rotation & scale
      if (diamondRef.current) {
        const rect = diamondRef.current.getBoundingClientRect();
        const prog = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
        const scale = 0.62 + prog * 0.68;
        const rot = 45 + (prog - 0.5) * 18;
        diamondRef.current.style.transform = `translate3d(-50%, -50%, 0) rotate(${rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        diamondRef.current.style.opacity = `${(0.28 + Math.sin(prog * Math.PI) * 0.65).toFixed(2)}`;
      }

      // Chapter 05 radiant 4-point star subtle scroll expansion
      if (starWrapRef.current && starCoreRef.current) {
        const rect = starWrapRef.current.getBoundingClientRect();
        const prog = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
        const s = 0.85 + prog * 0.45;
        const rot = (prog - 0.5) * 20;
        starCoreRef.current.style.transform = `rotate(${rot.toFixed(1)}deg) scale(${s.toFixed(3)})`;
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateScrollChoreography);
    };

    updateScrollChoreography();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="relative w-full overflow-x-clip bg-black text-white">
      {/* ================================================================
          CH 01 — HERO (video 00:00–00:03)
          Sticky scroll stage so the 3D sapphire cube cluster sweeps in,
          assembles tightly into a solid glowing crystal, and glides down
          toward the top rim of the three glass division cards.
         ================================================================ */}
      <section
        id="home"
        ref={heroSectionRef}
        className="xd-hero-sapphire relative min-h-[145svh] w-full"
      >
        <div className="sticky top-0 flex h-[100svh] w-full flex-col items-center justify-between overflow-hidden px-5 pt-28 pb-8 sm:px-8 sm:pt-24">
          {/* Full-bleed scroll-choreographed 3D sapphire cube cluster behind content */}
          <div className="pointer-events-none absolute inset-0 z-0">
            <HeroCubeClusterCanvas sectionRef={heroSectionRef} />
          </div>

          {/* Top simple white XD Capital logo (NO pill, NO extra styling) + Headline */}
          <div className="relative z-10 mx-auto mt-6 flex max-w-4xl flex-col items-center text-center sm:mt-10">
            <XdCapitalLogo variant="light" size="md" className="h-8 sm:h-9" />

            <h1
              data-robo-perch="hero-headline"
              className="xd-headline-glow mt-5 text-4xl font-medium tracking-[-0.03em] leading-[1.05] text-white sm:text-6xl lg:text-[4.5rem]"
              style={{ textWrap: 'balance', textShadow: '0 6px 32px rgba(3, 6, 20, 0.72)' }}
            >
              Change your investing
              <span className="mt-1 block">
                <span className="text-[#8CD8FF]">game with us</span>
              </span>
            </h1>
          </div>

          {/* Bottom concise line + scroll down cue */}
          <div className="relative z-10 flex w-full max-w-[1320px] items-end justify-between gap-4">
            <p className="max-w-xs text-xs leading-relaxed text-[#9DB4DB] sm:text-sm">
              Independent thinking. Disciplined capital.
            </p>

            <button
              type="button"
              onClick={() => {
                document.getElementById('divisions')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-xs text-[#A5BEE6] transition-colors hover:text-white cursor-pointer whitespace-nowrap"
            >
              <span>Scroll down</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#5CCBFF]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================
          CH 02 — THREE FROSTED GLASS DIVISION CARDS (video 00:03–00:05)
         ================================================================ */}
      <section
        id="divisions"
        className="relative z-20 -mt-12 w-full overflow-hidden bg-black px-5 py-20 sm:px-8 sm:py-28"
      >

        <div className="relative z-10 mx-auto grid max-w-[1160px] grid-cols-1 items-stretch gap-12 md:grid-cols-3 md:gap-6">
          {/* Card 1 */}
          <article
            data-robo-perch="divisions-card-1"
            className="xd-glass-card flex min-h-[290px] flex-col justify-between rounded-[22px] p-7 text-center sm:p-8"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#72B6FF]/22 bg-[#0A184A]/65 text-[#7AD6FF]">
              <BarChart3 className="h-7 w-7" aria-hidden="true" />
            </div>
            <div className="mt-8">
              <h2 className="text-xl font-semibold tracking-[-0.015em] text-white sm:text-2xl">
                Proprietary Trading
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-[#9BB2DA] sm:text-sm">
                Deploying the firm&apos;s own capital through structured strategies, market research,
                and disciplined risk controls.
              </p>
            </div>
          </article>

          {/* Card 2 — Center Elevated Glowing Focus Card */}
          <article
            data-robo-perch="divisions-card-2"
            className="xd-glass-card-focus flex min-h-[320px] flex-col justify-between rounded-[22px] p-7 text-center sm:p-9 md:-translate-y-4"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#B8ECFF]/45 bg-[#1B4EDB]/50 text-white">
              <Layers className="h-7 w-7" aria-hidden="true" />
            </div>
            <div className="mt-8">
              <h2 className="text-2xl font-semibold tracking-[-0.015em] text-white sm:text-[1.7rem]">
                Investment Management
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-[#CFE4FF] sm:text-sm">
                Planned capability built around transparency, asset allocation discipline, downside
                awareness, and long-term focus.
              </p>
            </div>
          </article>

          {/* Card 3 */}
          <article
            data-robo-perch="divisions-card-3"
            className="xd-glass-card flex min-h-[290px] flex-col justify-between rounded-[22px] p-7 text-center sm:p-8"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#72B6FF]/22 bg-[#0A184A]/65 text-[#7AD6FF]">
              <Network className="h-7 w-7" aria-hidden="true" />
            </div>
            <div className="mt-8">
              <h2 className="text-xl font-semibold tracking-[-0.015em] text-white sm:text-2xl">
                Research &amp; Technology
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-[#9BB2DA] sm:text-sm">
                Uniting macroeconomic analysis, quantitative methods, and modern systems to evaluate
                opportunities clearly.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* ================================================================
          CH 03 — EXPANDING SAPPHIRE DIAMOND + COMPANY OVERVIEW (00:06–00:10)
         ================================================================ */}
      <section className="relative flex min-h-[82svh] w-full items-center justify-center overflow-hidden bg-black px-5 py-24 sm:px-8">
        {/* Scroll-scrubbed sapphire diamond element (no outer sky glow) */}
        <div
          ref={diamondRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] sm:h-[460px] sm:w-[460px]"
          style={{
            background:
              'linear-gradient(135deg, rgba(132, 224, 255, 0.72) 0%, rgba(28, 86, 255, 0.56) 52%, rgba(8, 22, 92, 0.25) 100%)',
            transform: 'translate3d(-50%, -50%, 0) rotate(45deg) scale(0.85)',
          }}
        />
        {/* Crisp outer geometric chevron line echoing video 00:09–00:10 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[12%] top-1/2 hidden h-[360px] w-[360px] -translate-y-1/2 rotate-45 border-r-2 border-t-2 border-[#4CA8FF]/35 md:block"
        />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#8AD6FF]/35 bg-[#06123B]/75 px-3.5 py-1 text-[11px] font-medium text-[#CBE8FF]">
            Company Overview
          </span>

          <h2 className="mt-6 text-2xl font-medium leading-[1.24] tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.8rem]">
            XD Capital is an emerging financial venture focused on{' '}
            <span className="text-[#8CD8FF]">
              proprietary trading and investment management
            </span>{' '}
            built on independent conviction.
          </h2>

          <div
            data-robo-perch="overview-grid"
            className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 text-left sm:grid-cols-3"
          >
            {BRAND_PRINCIPLES.map((p) => (
              <div
                key={p.label}
                className="rounded-2xl border border-[#88C6FF]/22 bg-[#040B26]/72 p-5"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7AD6FF]">
                  {p.label}
                </span>
                <p className="mt-2 text-xs leading-relaxed text-[#D8E7FF] sm:text-[13px]">
                  {p.statement}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          CH 04 — SWEEPING LIGHT ARCS / OUR MISSION (video 00:11–00:13)
         ================================================================ */}
      <section className="relative flex min-h-[70svh] w-full items-center overflow-hidden bg-black px-5 py-24 sm:px-8">
        {/* Two crisp sweeping electric-blue orbital arcs on the left */}
        <svg
          aria-hidden="true"
          viewBox="0 0 900 540"
          className="pointer-events-none absolute left-0 top-1/2 h-full w-full -translate-y-1/2 opacity-85"
          preserveAspectRatio="xMinYMid slice"
        >
          <defs>
            <linearGradient id="xdArcGlow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#D6F4FF" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#3B8BFF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#091B6E" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M -40 160 Q 260 220 680 -20"
            fill="none"
            stroke="url(#xdArcGlow)"
            strokeWidth="2.5"
          />
          <path
            d="M -40 380 Q 260 320 680 560"
            fill="none"
            stroke="url(#xdArcGlow)"
            strokeWidth="2.5"
          />
          <path
            d="M -40 270 Q 300 270 760 270"
            fill="none"
            stroke="rgba(56,128,255,0.16)"
            strokeWidth="1"
          />
        </svg>

        <div className="relative z-10 mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="hidden md:col-span-5 md:block" />
          <div className="md:col-span-7" data-robo-perch="mission-block">
            <span className="inline-flex items-center rounded-full border border-[#72B6FF]/28 bg-[#071238]/80 px-3.5 py-1 text-[11px] font-medium text-[#B8D8FF]">
              Our Mission
            </span>
            <p className="mt-5 text-2xl font-medium leading-[1.3] tracking-[-0.015em] text-white sm:text-4xl">
              To develop{' '}
              <span className="text-[#8CD8FF]">
                structured, research-led approaches
              </span>{' '}
              to proprietary trading and investment management—bridging disciplined risk awareness
              with global market opportunity.
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================
          CH 05 — RADIANT 4-POINT STAR BURST / WHAT WE DO (00:14–00:17)
         ================================================================ */}
      <section
        id="what-we-do"
        ref={starWrapRef}
        className="relative flex min-h-[70svh] w-full scroll-mt-16 items-center overflow-hidden bg-black px-5 pt-20 pb-8 sm:px-8 sm:pt-24 sm:pb-10"
      >

        {/* Iconic XD Capital 4-point star emblem expanding with scroll */}
        <div
          ref={starCoreRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 md:left-[50%]"
        >
          <svg viewBox="0 0 240 240" className="h-[260px] w-[260px] sm:h-[350px] sm:w-[350px]">
            <defs>
              <linearGradient id="xdStarGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="52%" stopColor="#BCEEFF" />
                <stop offset="100%" stopColor="#3B8BFF" />
              </linearGradient>
            </defs>
            <path
              d="M120 6 C126 78 162 114 234 120 C162 126 126 162 120 234 C114 162 78 126 6 120 C78 114 114 78 120 6 Z"
              fill="url(#xdStarGrad)"
              opacity="0.94"
            />
          </svg>
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1220px] grid-cols-1 items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2
              className="text-4xl font-medium tracking-[-0.025em] leading-[1.05] text-white sm:text-5xl lg:text-[3.5rem]"
              style={{ textShadow: '0 4px 28px rgba(3, 6, 20, 0.85)' }}
            >
              Capital Without
              <span className="mt-1 block text-[#8CD8FF]">
                Borders.
              </span>
            </h2>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <div
              data-robo-perch="global-markets-card"
              className="rounded-2xl border border-[#8CD0FF]/25 bg-[#040B26]/82 p-6"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7AD6FF]">
                Global Markets
              </span>
              <p className="mt-2.5 text-sm leading-relaxed text-[#DDEAFF]">
                We pursue opportunities across international markets and asset classes through
                strategic capital allocation, in-depth research, modern technology, and disciplined
                execution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          CH 06 — INTERACTIVE GLOBAL MARKETS GLOBE OVER WARP STARS
         ================================================================ */}
      <section className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-black px-5 py-6 sm:px-8 sm:py-8">
        {/* Streaming stars coming from behind the globe */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-75">
          <WarpTunnelCanvas />
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black to-transparent" />

        <div className="relative z-10 mx-auto flex w-full max-w-[1160px] flex-col items-center text-center">
          <InteractiveGlobeCanvas activeHubId={activeHub} onSelectHub={setActiveHub} />
        </div>
      </section>

      {/* ================================================================
          CH 07 — INTERACTIVE CALCULATOR TERMINAL (video 00:20–00:22)
         ================================================================ */}
      <section
        id="calculator"
        className="relative w-full scroll-mt-16 overflow-hidden bg-black px-4 pt-10 pb-20 sm:px-8 sm:pt-12 sm:pb-24"
      >

        <div className="relative z-10 mx-auto max-w-[1160px]">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-4xl font-medium tracking-[-0.025em] leading-[1.06] text-white sm:text-5xl">
              Visualise Your{' '}
              <span className="text-[#8CD8FF]">Growth</span>
            </h2>
            <p className="mt-3 text-sm text-[#9CB2D6]">
              Explore how compounding, added capital, and time horizon shape hypothetical outcomes.
            </p>
          </div>

          <div data-robo-perch="calc-terminal">
            <TerminalCalculator />
          </div>
        </div>
      </section>

      {/* ================================================================
          CH 08 — DISCIPLINED CAPITAL FRAMEWORK (video 00:24–00:26)
         ================================================================ */}
      <section className="relative w-full overflow-hidden bg-black px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-[1160px]">
          <div className="mb-12 text-center">
            <span className="inline-flex items-center rounded-full border border-[#72B6FF]/28 bg-[#071238]/75 px-3.5 py-1 text-[11px] font-medium text-[#B8D8FF]">
              Why XD Capital
            </span>
            <h2 className="mt-4 text-3xl font-medium tracking-[-0.025em] text-white sm:text-5xl">
              Disciplined{' '}
              <span className="text-[#8CD8FF]">
                Capital Framework
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
            {[
              {
                icon: Lock,
                title: 'Risk Awareness',
                body: 'Every capital decision begins with downside awareness, position sizing discipline, and clear exposure boundaries.',
              },
              {
                icon: Layers,
                title: 'Research-Led Process',
                body: 'Macroeconomic developments, market structure, and quantitative analysis inform how we evaluate opportunities.',
              },
              {
                icon: Radio,
                title: 'Strategic Allocation',
                body: 'Capital is deployed thoughtfully across timeframes and instruments with a focus on durability over short-term noise.',
              },
            ].map(({ icon: Icon, title, body }, idx) => (
              <article
                key={title}
                data-robo-perch={idx === 1 ? 'framework-center-card' : undefined}
                className="xd-glass-card flex flex-col justify-between rounded-[22px] p-7 sm:p-8"
              >
                <div className="flex h-36 items-center justify-center rounded-xl border border-[#70B4FF]/14 bg-[#030820]/80">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#8FD4FF]/35 bg-[#194BD6]/35 text-[#B8EEFF] shadow-[0_0_40px_rgba(44,122,255,0.42)]">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                </div>
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9BB2DA] sm:text-sm">{body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          CH 09 — EXPANDING ISOMETRIC 3D CUBE GRID (video 00:28–00:31)
         ================================================================ */}
      <section className="relative flex min-h-[76svh] w-full items-center overflow-hidden bg-black px-5 py-20 sm:px-8">
        <div className="pointer-events-none absolute inset-0">
          <IsometricCubeGridCanvas />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1160px] flex-col items-start justify-end gap-4 pt-56 md:flex-row md:items-end md:justify-between md:pt-72">
          <span className="inline-flex items-center rounded-full border border-[#8AD6FF]/35 bg-[#06123B]/80 px-3.5 py-1 text-[11px] font-medium text-[#CBE8FF]">
            Global Asset Classes
          </span>
          <p
            data-robo-perch="assets-card"
            className="max-w-md rounded-2xl border border-[#78BCFF]/22 bg-[#030820]/75 p-5 text-sm leading-relaxed text-[#DCEBFF] sm:text-base"
          >
            Evaluating opportunities across{' '}
            <span className="text-[#8CD8FF]">
              equities, currencies, commodities &amp; derivatives
            </span>{' '}
            through a single disciplined lens.
          </p>
        </div>
      </section>

      {/* ================================================================
          CH 10 — LUMINOUS BLUE MATRIX MOSAIC WALL (video 00:32–00:36)
         ================================================================ */}
      <section className="relative flex min-h-[68svh] w-full items-center justify-center overflow-hidden bg-black px-5 py-24 sm:px-8">
        <div className="pointer-events-none absolute inset-0">
          <MatrixMosaicCanvas />
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black to-transparent" />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h2 className="xd-headline-glow text-3xl font-medium leading-[1.2] tracking-[-0.02em] text-white sm:text-5xl">
            <span className="text-[#8CD8FF]">Intelligence</span>{' '}
            behind every capital decision.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm text-[#D6E6FF]">
            Combining research depth, technology, and calm execution.
          </p>
          <button
            type="button"
            data-robo-perch="mosaic-cta"
            onClick={() => onNavigate('calculator')}
            className="xd-pill-white mt-7 inline-flex items-center justify-center rounded-full px-7 py-2.5 text-sm font-semibold cursor-pointer"
          >
            Open Growth Calculator
          </button>
        </div>
      </section>

      {/* ================================================================
          CH 11 — GLOWING PARTICLE SPHERE / CONTACT (video 00:37–00:41)
         ================================================================ */}
      <SphereContactSection />
    </div>
  );
}

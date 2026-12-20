import { ArrowRight, Globe2, Layers, LineChart, Shield, Sparkles, Target } from 'lucide-react';
import { useState } from 'react';
import {
  GLOBAL_HUBS,
  InteractiveGlobeCanvas,
} from './components/InteractiveGlobeCanvas';
import { IridescentRibbonCanvas } from './components/iridescent/IridescentRibbonCanvas';
import { HeroCoinRingCanvas } from './components/tda/HeroCoinRingCanvas';
import { IsometricCubeGridCanvas } from './components/tda/IsometricCubeGridCanvas';
import { MatrixMosaicCanvas } from './components/tda/MatrixMosaicCanvas';
import { ScrollProgressRail } from './components/tda/ScrollProgressRail';
import { ScrollRobotCompanion } from './components/tda/ScrollRobotCompanion';
import { SphereContactSection } from './components/tda/SphereContactSection';
import { TerminalCalculator } from './components/tda/TerminalCalculator';
import { WarpTunnelCanvas } from './components/tda/WarpTunnelCanvas';
import { XdCapitalLogo } from './components/XdCapitalLogo';
import { BRAND_PRINCIPLES, CONTACT_EMAIL } from './utils/finance';

const DIVISION_CARDS = [
  {
    id: 'prop',
    title: 'Proprietary Trading',
    body: 'Deploying the firm’s own capital across global markets through structured strategies and strict risk awareness.',
    icon: LineChart,
  },
  {
    id: 'inv',
    title: 'Investment Management',
    body: 'Planned capability focused on long-term discipline, transparent governance, and thoughtful capital allocation.',
    icon: Layers,
  },
  {
    id: 'risk',
    title: 'Risk & Research',
    body: 'Continuous quantitative study, macroeconomic context, and downside protection across market regimes.',
    icon: Shield,
  },
] as const;

const OVERVIEW_PILLARS = [
  {
    num: '01',
    title: 'Independent Research',
    body: 'Evaluating macroeconomic cycles, liquidity structures, and cross-asset correlations.',
  },
  {
    num: '02',
    title: 'Disciplined Risk',
    body: 'Sizing exposure conservatively with clear capital preservation thresholds.',
  },
  {
    num: '03',
    title: 'Global Reach',
    body: 'Monitoring interconnected markets across currencies, equities, and commodities.',
  },
  {
    num: '04',
    title: 'Structured Execution',
    body: 'Applying calm, systematic processes instead of emotional reactions.',
  },
] as const;

const FRAMEWORK_STEPS = [
  {
    step: '01',
    title: 'Analyze',
    body: 'Deep research across global rates, currencies, commodities, and structural trends.',
  },
  {
    step: '02',
    title: 'Allocate',
    body: 'Position sizing aligned with diversification, correlation balance, and risk tolerance.',
  },
  {
    step: '03',
    title: 'Review',
    body: 'Ongoing discipline to evaluate assumptions and adapt smoothly to changing regimes.',
  },
] as const;

const ASSET_CLASSES = [
  { label: 'Global Currencies', detail: 'USD · EUR · GBP · JPY · INR' },
  { label: 'Precious Metals', detail: 'Gold · Silver · Industrial Metals' },
  { label: 'Energy & Commodities', detail: 'Crude Oil · Agricultural Markets' },
  { label: 'Equity Markets', detail: 'Indices & Institutional Liquidity' },
] as const;

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function App() {
  const [activeHubId, setActiveHubId] = useState<string>('mumbai');
  const activeHub = GLOBAL_HUBS.find((h) => h.id === activeHubId) ?? GLOBAL_HUBS[0];

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-black text-white">
      {/* Full-viewport background-only 3D iridescent box helix ribbon */}
      <IridescentRibbonCanvas />

      {/* Persistent minimal left-edge scroll rail */}
      <ScrollProgressRail />

      {/* Interactive DM Robot Companion perched across all sections */}
      <ScrollRobotCompanion />

      {/* Pure-black minimal top navigation */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.06] bg-black/72 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            aria-label="XD Capital Home"
            className="flex items-center"
          >
            <XdCapitalLogo variant="light" size="sm" className="h-6 sm:h-7" />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-xs font-medium text-[#A4BBE0] md:flex"
          >
            <button
              type="button"
              onClick={() => scrollToSection('divisions')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Divisions
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('global')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Global
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('calculator')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Calculator
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Contact
            </button>
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="xd-pill-white cursor-pointer rounded-full px-5 py-1.5 text-xs font-semibold"
          >
            Contact
          </button>
        </div>
      </header>

      <main className="relative z-10">
        {/* ================================================================
            HERO — Pure black + "Change Your Investing Game With Us" above
            compact coin ring ("Diversified portfolio" centered inside)
           ================================================================ */}
        <section
          id="hero"
          className="relative flex min-h-[100svh] w-full flex-col items-center justify-center px-4 pb-10 pt-24 text-center sm:px-6"
        >
          <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
            <h1
              data-robo-perch="hero-headline"
              className="xd-headline-glow text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl"
              style={{ textWrap: 'balance' }}
            >
              Change Your Investing{' '}
              <span className="text-[#62B8FF]">Game With Us</span>
            </h1>

            {/* Compact coin & commodities 3D ring directly beneath headline */}
            <div className="mt-6 h-[290px] w-[290px] sm:mt-8 sm:h-[340px] sm:w-[340px]">
              <HeroCoinRingCanvas />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('calculator')}
                className="xd-pill-white inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-2.5 text-xs font-semibold sm:text-sm"
              >
                <span>Visualize Growth</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('global')}
                className="cursor-pointer rounded-full border border-[#5CCBFF]/30 bg-black px-7 py-2.5 text-xs font-medium text-[#CBE8FF] transition-colors hover:border-[#5CCBFF]/70 hover:text-white sm:text-sm"
              >
                Explore Markets
              </button>
            </div>
          </div>
        </section>

        {/* ================================================================
            DIVISIONS — 3 crisp dark cards
           ================================================================ */}
        <section
          id="divisions"
          className="w-full scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5CCBFF]/25 bg-[#050C20] px-3.5 py-1 text-[11px] font-medium text-[#9BD7FF]">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Core Focus
              </span>
              <h2 className="xd-headline-glow mt-4 text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl">
                Built for <span className="text-[#62B8FF]">Modern Capital</span>
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {DIVISION_CARDS.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.id}
                    data-robo-perch={idx === 1 ? 'divisions-card-2' : undefined}
                    className="xd-glass-dark rounded-2xl p-6 transition-colors hover:border-[#5CCBFF]/40 sm:p-7"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#5CCBFF]/25 bg-[#0A183D] text-[#78D2FF]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-white">{card.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9DB4DC]">{card.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
            OVERVIEW GRID
           ================================================================ */}
        <section className="w-full px-4 py-12 sm:px-6 sm:py-16">
          <div
            data-robo-perch="overview-grid"
            className="xd-glass-dark mx-auto grid max-w-6xl grid-cols-1 divide-y divide-white/[0.07] rounded-2xl sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4"
          >
            {OVERVIEW_PILLARS.map((item) => (
              <div key={item.num} className="p-6">
                <span className="font-mono text-xs text-[#62B8FF]">{item.num}</span>
                <h3 className="mt-3 text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#95ADD6]">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
            MISSION / PRINCIPLES
           ================================================================ */}
        <section className="w-full px-4 py-12 sm:px-6 sm:py-16">
          <div
            data-robo-perch="mission-block"
            className="xd-glass-dark mx-auto max-w-6xl rounded-2xl p-6 sm:p-10"
          >
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {BRAND_PRINCIPLES.map((p) => (
                <div key={p.id}>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#62B8FF]">
                    {p.label}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-[#DCEBFF] sm:text-[15px]">
                    {p.statement}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            CAPITAL WITHOUT BORDERS + TIGHT INTERACTIVE GLOBE
            (no helper line below globe, minimal gap to calculator!)
           ================================================================ */}
        <section
          id="global"
          className="w-full scroll-mt-20 px-4 pb-6 pt-14 sm:px-6 sm:pt-16"
        >
          <div className="mx-auto max-w-6xl">
            <div
              data-robo-perch="global-markets-card"
              className="xd-glass-dark mx-auto max-w-3xl rounded-2xl px-6 py-7 text-center sm:px-10"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5CCBFF]/25 bg-[#071230] px-3.5 py-1 text-[11px] font-medium text-[#9BD7FF]">
                <Globe2 className="h-3 w-3" aria-hidden="true" />
                {activeHub.city} · {activeHub.region}
              </span>
              <h2 className="xd-headline-glow mt-3 text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl">
                Capital Without <span className="text-[#62B8FF]">Borders</span>
              </h2>
              <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#9BB4DD]">
                Connected across global liquidity centres spanning Asia, Europe, MENA, and the
                Americas.
              </p>
            </div>

            {/* Globe tight directly between Capital Without Borders & Calculator */}
            <div className="mt-4">
              <InteractiveGlobeCanvas
                activeHubId={activeHubId}
                onSelectHub={setActiveHubId}
              />
            </div>
          </div>
        </section>

        {/* ================================================================
            VISUALIZE YOUR GROWTH — Terminal Calculator (tight spacing)
           ================================================================ */}
        <section
          id="calculator"
          className="w-full scroll-mt-20 px-4 pb-4 pt-8 sm:px-6 sm:pb-6 sm:pt-10"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-7 text-center">
              <h2 className="xd-headline-glow text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl">
                Visualize Your <span className="text-[#62B8FF]">Growth</span>
              </h2>
            </div>

            <div data-robo-perch="calc-terminal">
              <TerminalCalculator />
            </div>
          </div>
        </section>

        {/* ================================================================
            FLOATING 3D ISOMETRIC CUBE GRID + FRAMEWORK
           ================================================================ */}
        <section className="w-full px-4 pb-14 pt-1 sm:px-6 sm:pb-16 sm:pt-2">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-6 h-[170px] w-full max-w-3xl sm:mb-8 sm:h-[200px]">
              <IsometricCubeGridCanvas />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {FRAMEWORK_STEPS.map((item, idx) => (
                <div
                  key={item.step}
                  data-robo-perch={idx === 1 ? 'framework-center-card' : undefined}
                  className="xd-glass-dark rounded-2xl p-6"
                >
                  <span className="font-mono text-xs text-[#62B8FF]">{item.step}</span>
                  <h3 className="mt-3 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9BB4DD]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            ASSET CLASSES
           ================================================================ */}
        <section className="w-full px-4 py-10 sm:px-6 sm:py-14">
          <div
            data-robo-perch="assets-card"
            className="xd-glass-dark mx-auto max-w-6xl rounded-2xl p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div className="flex items-center gap-2.5">
                <Target className="h-4 w-4 text-[#62B8FF]" aria-hidden="true" />
                <h2 className="text-xl font-semibold text-white">Diversified Asset Exposure</h2>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7DA4D8]">
                Multi-Asset Research
              </span>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ASSET_CLASSES.map((a) => (
                <div
                  key={a.label}
                  className="rounded-xl border border-white/[0.08] bg-black/70 p-4"
                >
                  <p className="text-sm font-semibold text-white">{a.label}</p>
                  <p className="mt-1 text-xs text-[#8CA8D8]">{a.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            MATRIX MOSAIC + WARP TUNNEL BANNER
           ================================================================ */}
        <section className="relative mx-auto my-12 w-full max-w-6xl overflow-hidden rounded-3xl border border-[#5CCBFF]/18 bg-black/68 px-6 py-20 backdrop-blur-md sm:my-16 sm:px-10 sm:py-24">
          <div className="pointer-events-none absolute inset-0 opacity-65">
            <MatrixMosaicCanvas />
          </div>
          <div className="pointer-events-none absolute inset-0 opacity-35">
            <WarpTunnelCanvas />
          </div>
          <div
            data-robo-perch="mosaic-cta"
            className="relative z-10 mx-auto max-w-2xl text-center"
          >
            <h2 className="xd-headline-glow text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
              Discipline Meets <span className="text-[#8CD8FF]">Precision</span>
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#CFE4FF]">
              Structured research, risk awareness, and long-term capital conviction designed for
              evolving global markets.
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="xd-pill-white mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-2.5 text-xs font-semibold sm:text-sm"
            >
              <span>Connect With Us</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* ================================================================
            SPHERE CONTACT SECTION (exact original ParticleSphereCanvas)
           ================================================================ */}
        <SphereContactSection />
      </main>

      <footer className="relative z-10 border-t border-white/[0.08] bg-black/68 px-4 py-8 text-xs text-[#7D96C0] backdrop-blur-md sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <XdCapitalLogo variant="light" size="sm" className="h-5" />
          <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-white">
            {CONTACT_EMAIL}
          </a>
          <p>&copy; 2026 XD Capital. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

import { ArrowRight, Cpu, Globe, Layers, LineChart, ShieldCheck } from 'lucide-react';
import { useRef, useState } from 'react';
import expertiseRoomImg from '../assets/images/xd_rose_boardroom_1797688428715.jpg';
import globalHeroImg from '../assets/images/xd_global_markets_hero_1797687927884.jpg';
import { InteractiveGlobeCanvas } from '../components/InteractiveGlobeCanvas';
import { ToggleSwitch } from '../components/ToggleSwitch';
import type { PageId } from '../utils/navigation';
import { easeOutCubic, mapRange, useSectionScrollProgress } from '../utils/scrollProgress';

const INVESTMENT_UNIVERSE = [
  {
    id: 'equities',
    title: 'Global Equities',
    accent: '#C88A7E',
    note: 'Listed equity markets across developed and emerging economies.',
    bars: [38, 52, 46, 68, 62, 84],
  },
  {
    id: 'fixed-income',
    title: 'Fixed Income',
    accent: '#A6AAC6',
    note: 'Sovereign, institutional, and structured yield instruments.',
    bars: [54, 56, 58, 60, 62, 64],
  },
  {
    id: 'commodities',
    title: 'Commodities',
    accent: '#9B738B',
    note: 'Energy, metals, and global real-asset market cycles.',
    bars: [70, 48, 64, 78, 54, 74],
  },
  {
    id: 'fx',
    title: 'Currencies and Foreign Exchange',
    accent: '#E2AEA1',
    note: 'Major and cross-currency liquidity dynamics.',
    bars: [44, 62, 58, 49, 71, 66],
  },
  {
    id: 'etfs',
    title: 'Exchange-Traded Funds',
    accent: '#A6AAC6',
    note: 'Diversified index, sector, and thematic market exposure.',
    bars: [42, 48, 55, 61, 69, 77],
  },
  {
    id: 'other',
    title: 'Other Eligible Instruments',
    accent: '#9E93A6',
    note: 'Additional asset classes evaluated subject to mandate and permissions.',
    bars: [36, 50, 44, 66, 58, 72],
  },
] as const;

const DISCIPLINE_STAGES = [
  { num: '01', title: 'Research', desc: 'Independent analysis and macroeconomic context.' },
  { num: '02', title: 'Risk Awareness', desc: 'Evaluating downside scenarios and exposure.' },
  { num: '03', title: 'Exposure Control', desc: 'Measured sizing and structural limits.' },
  { num: '04', title: 'Strategic Execution', desc: 'Deliberate action across market conditions.' },
] as const;

interface WhatWeDoPageProps {
  onNavigate: (page: PageId) => void;
}

export function WhatWeDoPage({ onNavigate }: WhatWeDoPageProps) {
  const [activeHubId, setActiveHubId] = useState('mumbai');
  const [quantLens, setQuantLens] = useState(false);
  const [techRealtime, setTechRealtime] = useState(true);
  const [techSystematic, setTechSystematic] = useState(true);
  const disciplineRef = useRef<HTMLElement | null>(null);
  const disciplineProgress = useSectionScrollProgress(disciplineRef);
  const structuredT = easeOutCubic(mapRange(disciplineProgress, 0.15, 0.72, 0, 1));

  return (
    <div className="xd-page-enter min-h-screen bg-[#050406]">
      {/* 2. HERO SECTION — Capital Without Borders. */}
      <section className="relative flex min-h-[92svh] w-full flex-col justify-between overflow-hidden bg-[#050406]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={globalHeroImg}
            alt="Minimalist obsidian digital world map with subtle financial network arcs"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-65 saturate-0 contrast-110"
          />
          {/* Color-grade the crisp text-free world map into rose-copper, mauve & periwinkle mist */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#A6AAC6]/65 via-[#9B738B]/45 to-[#C88A7E]/65 mix-blend-color" />
          <div className="xd-grain-overlay absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#07050A]/78 via-[#07050A]/42 to-[#050406]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_50%_at_50%_54%,rgba(200,138,126,0.2),transparent_72%)]" />
        </div>

        <div className="h-24 shrink-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-4xl px-5 py-16 text-center sm:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#C88A7E]">
            What We Do
          </p>
          <h1
            className="xd-display-sheen mt-5 text-4xl font-semibold tracking-[-0.03em] leading-[1.06] sm:text-6xl lg:text-[4.65rem]"
            style={{ textWrap: 'balance' }}
          >
            Capital Without Borders.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#DDD6DF] sm:text-lg">
            We pursue opportunities across global markets and asset classes through strategic
            capital allocation, in-depth research, advanced technology and disciplined execution.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="relative z-10 h-14 w-full rounded-t-[36px] bg-[#050406] sm:h-20 sm:rounded-t-[48px]"
        />
      </section>

      {/* 3. STRATEGIC GLOBAL INVESTMENT */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C88A7E]">
              Strategic Global Investment
            </p>
            <h2
              className="xd-display-sheen mt-4 text-3xl font-semibold tracking-[-0.03em] leading-[1.08] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              One Vision. Global Opportunities.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-[#A69EAB] sm:text-base">
              We believe investment opportunities are not limited by geographical boundaries.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#A69EAB] sm:text-base">
              Our investment approach focuses on identifying and evaluating opportunities across
              international markets and multiple asset classes. By studying global economic
              developments, market behaviour, valuations and emerging trends, we aim to make
              informed and strategic capital-allocation decisions.
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.16em] text-[#7B7382]">
              Drag globe or select a financial centre to highlight arcs
            </p>
          </div>

          <div className="lg:col-span-7">
            <InteractiveGlobeCanvas
              activeHubId={activeHubId}
              onSelectHub={setActiveHubId}
            />
          </div>
        </div>
      </section>

      {/* 4. RESEARCH-LED DECISIONS */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="xd-bento-card rounded-[28px] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#C88A7E]">
                    Illustrative Research Interface · No Live Data
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-[#F7F4F6]">
                    {quantLens ? 'Quantitative Evaluation Lens' : 'Macro & Market Synthesis'}
                  </h3>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-[#A69EAB]">Quant Lens</span>
                  <ToggleSwitch
                    checked={quantLens}
                    onChange={setQuantLens}
                    label="Switch between macroeconomic synthesis and quantitative lens"
                    accent="gold"
                  />
                </div>
              </div>

              <div className="mt-6 h-48 w-full">
                <svg
                  viewBox="0 0 560 180"
                  className="h-full w-full overflow-visible"
                  role="img"
                  aria-label="Illustrative conceptual analytical visualization"
                >
                  <defs>
                    <linearGradient id="xdResearchGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor={quantLens ? '#A6AAC6' : '#C88A7E'}
                        stopOpacity="0.34"
                      />
                      <stop offset="100%" stopColor="#050406" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {[36, 76, 116, 156].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="560"
                      y2={y}
                      stroke="rgba(235,226,236,0.06)"
                    />
                  ))}
                  <path
                    d={
                      quantLens
                        ? 'M 0 132 L 70 112 L 140 124 L 210 86 L 280 94 L 350 58 L 420 68 L 490 36 L 560 28 L 560 165 L 0 165 Z'
                        : 'M 0 138 C 90 128, 175 118, 255 88 C 345 54, 450 62, 560 24 L 560 165 L 0 165 Z'
                    }
                    fill="url(#xdResearchGrad)"
                    className="transition-all duration-500"
                  />
                  <path
                    d={
                      quantLens
                        ? 'M 0 132 L 70 112 L 140 124 L 210 86 L 280 94 L 350 58 L 420 68 L 490 36 L 560 28'
                        : 'M 0 138 C 90 128, 175 118, 255 88 C 345 54, 450 62, 560 24'
                    }
                    fill="none"
                    stroke={quantLens ? '#A6AAC6' : '#C88A7E'}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-all duration-500"
                  />
                </svg>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-4 border-t border-white/[0.06] pt-4 text-xs">
                <div>
                  <span className="text-[#7B7382]">Input</span>
                  <p className="mt-1 font-medium text-[#E8E2EB]">Macro & Data</p>
                </div>
                <div>
                  <span className="text-[#7B7382]">Method</span>
                  <p className="mt-1 font-medium text-[#E8E2EB]">
                    {quantLens ? 'Quantitative' : 'Fundamental'}
                  </p>
                </div>
                <div>
                  <span className="text-[#7B7382]">Objective</span>
                  <p className="mt-1 font-medium text-[#E8E2EB]">Risk Clarity</p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C88A7E]">
              Research-Led Decisions
            </p>
            <h2
              className="xd-display-sheen mt-4 text-3xl font-semibold tracking-[-0.03em] leading-[1.08] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Intelligence Behind Every Decision.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-[#A69EAB] sm:text-base">
              Strong investment decisions begin with strong research.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#A69EAB] sm:text-base">
              Our approach brings together financial research, market analysis, macroeconomic
              insights, quantitative methods and strategic evaluation to understand opportunities
              and assess potential risks.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#A69EAB] sm:text-base">
              The objective is to look beyond short-term market movements and develop a deeper
              understanding of the factors influencing capital markets.
            </p>
          </div>
        </div>
      </section>

      {/* 5. EXPERTISE AND INVESTMENT THINKING */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C88A7E]">
              Expertise & Investment Thinking
            </p>
            <h2
              className="xd-display-sheen mt-4 text-3xl font-semibold tracking-[-0.03em] leading-[1.08] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Experience Meets Strategy.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-[#A69EAB] sm:text-base">
              We aim to bring together investment expertise, financial research and strategic
              thinking to evaluate opportunities with clarity and discipline.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#A69EAB] sm:text-base">
              Our intended investment ecosystem combines the perspectives of investment
              professionals, research analysts and financial specialists, supported by a
              collaborative decision-making approach.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#C88A7E]">
              <span>Investment Professionals</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span>Research Analysts</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span>Financial Specialists</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[28px] border border-white/[0.1] bg-[#0B080D]">
              <img
                src={expertiseRoomImg}
                alt="Architectural twilight view of a dark minimalist institutional boardroom under a dusty rose and lavender evening sky"
                referrerPolicy="no-referrer"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050406]/65 via-transparent to-[#050406]/18" />
            </div>
          </div>
        </div>
      </section>

      {/* 6. TECHNOLOGY AND INNOVATION */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C88A7E]">
            Technology & Innovation
          </p>
          <h2
            className="xd-display-sheen mt-4 text-3xl font-semibold tracking-[-0.03em] leading-[1.08] sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Powered by Intelligence. Driven by Technology.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#A69EAB] sm:text-base">
            Modern financial markets demand modern tools. We place strong emphasis on advanced
            financial technology, sophisticated analytical software, quantitative tools, real-time
            market information and data-driven research to support faster analysis, better
            visibility, systematic evaluation and more informed decision-making.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="xd-bento-card rounded-[28px] p-7 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-[#C88A7E]" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-[#F7F4F6]">Market Visibility</h3>
              </div>
              <ToggleSwitch
                checked={techRealtime}
                onChange={setTechRealtime}
                label="Toggle illustrative market visibility layer"
                accent="orange"
              />
            </div>
            <p className="mt-3 text-sm text-[#A69EAB]">
              Structured oversight designed for clear cross-market context and timely awareness.
            </p>
            <div className="mt-6 grid grid-cols-4 gap-2">
              {['Equities', 'Rates', 'FX', 'Real Assets'].map((item) => (
                <div
                  key={item}
                  className={`rounded-xl border px-3 py-3 text-center text-xs font-medium transition-colors ${
                    techRealtime
                      ? 'border-[#C88A7E]/45 bg-[#C88A7E]/12 text-[#F7F4F6]'
                      : 'border-white/[0.06] bg-white/[0.02] text-[#7B7382]'
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="xd-bento-card rounded-[28px] p-7 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <Cpu className="h-5 w-5 text-[#A6AAC6]" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-[#F7F4F6]">Systematic Evaluation</h3>
              </div>
              <ToggleSwitch
                checked={techSystematic}
                onChange={setTechSystematic}
                label="Toggle illustrative systematic evaluation layer"
                accent="gold"
              />
            </div>
            <p className="mt-3 text-sm text-[#A69EAB]">
              Quantitative software and disciplined analytical workflows reinforcing repeatability.
            </p>
            <div className="mt-6 flex items-end gap-2.5 h-16">
              {[28, 46, 38, 62, 54, 78, 66, 88].map((h, idx) => (
                <div
                  key={idx}
                  className={`flex-1 rounded-t-md transition-all duration-500 ${
                    techSystematic ? 'bg-gradient-to-t from-[#6F5A73]/55 to-[#A6AAC6]' : 'bg-white/10'
                  }`}
                  style={{ height: `${techSystematic ? h : 24}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. DISCIPLINED CAPITAL ALLOCATION (Scroll-Responsive Structure Transition) */}
      <section
        ref={disciplineRef}
        className="relative h-[160vh] w-full bg-[#050406]"
        data-testid="discipline-scroll-section"
      >
        <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C88A7E]">
              Disciplined Capital Allocation
            </p>
            <h2
              className="xd-display-sheen mt-4 text-3xl font-semibold tracking-[-0.03em] leading-[1.08] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Opportunity Is Nothing Without Discipline.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#A69EAB] sm:text-base">
              We believe successful capital allocation requires more than identifying
              opportunities. It requires understanding risk, evaluating potential outcomes,
              managing exposure and maintaining discipline through changing market conditions.
            </p>
          </div>

          <div className="mt-12 grid w-full max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DISCIPLINE_STAGES.map((stage, idx) => {
              const offsetY = (idx % 2 === 0 ? -24 : 24) * (1 - structuredT);
              const rot = (idx % 2 === 0 ? -2.5 : 2.5) * (1 - structuredT);
              return (
                <div
                  key={stage.num}
                  className="xd-bento-card rounded-2xl p-6 transition-transform duration-100"
                  style={{
                    transform: `translate3d(0, ${offsetY}px, 0) rotate(${rot}deg)`,
                  }}
                >
                  <span className="font-mono text-xs text-[#E2AEA1]">{stage.num}.</span>
                  <h3 className="mt-3 text-lg font-semibold text-[#F7F4F6]">{stage.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A69EAB]">{stage.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. OUR INVESTMENT UNIVERSE — Horizontal / Grid Showcase */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C88A7E]">
              Our Investment Universe
            </p>
            <h2
              className="xd-display-sheen mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Across Markets. Across Asset Classes.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#7B7382] sm:text-right">
            Areas XD Capital intends to evaluate and participate in, subject to business strategy
            and applicable regulatory permissions.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INVESTMENT_UNIVERSE.map((cat) => (
            <article
              key={cat.id}
              className="xd-bento-card flex flex-col justify-between rounded-[26px] p-7"
            >
              <div>
                <div className="flex items-end gap-1.5 h-10 mb-6" aria-hidden="true">
                  {cat.bars.map((bh, i) => (
                    <span
                      key={i}
                      className="w-2.5 rounded-t-sm"
                      style={{
                        height: `${bh}%`,
                        background:
                          i === cat.bars.length - 1
                            ? cat.accent
                            : 'rgba(235, 226, 236, 0.14)',
                      }}
                    />
                  ))}
                </div>
                <h3 className="text-xl font-semibold text-[#F7F4F6]">{cat.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A69EAB]">{cat.note}</p>
              </div>
              <div className="mt-6 flex items-center gap-2 border-t border-white/[0.06] pt-4 text-[11px] uppercase tracking-[0.16em] text-[#7B7382]">
                {cat.id === 'equities' && <LineChart className="h-3.5 w-3.5 text-[#C88A7E]" />}
                {cat.id === 'fixed-income' && <ShieldCheck className="h-3.5 w-3.5 text-[#A6AAC6]" />}
                {cat.id !== 'equities' && cat.id !== 'fixed-income' && (
                  <Layers className="h-3.5 w-3.5 text-[#9B738B]" />
                )}
                <span>Planned Evaluation Scope</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 9. CLOSING SECTION — Think Beyond Markets. */}
      <section className="px-4 pb-20 pt-8 sm:px-8 sm:pb-28">
        <div className="xd-aura-closing mx-auto flex min-h-[440px] max-w-7xl flex-col items-center justify-center rounded-[32px] px-6 py-20 text-center sm:min-h-[500px] sm:rounded-[40px] sm:px-12">
          <h2
            className="xd-display-sheen max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-5xl lg:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            Think Beyond Markets.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#DDD6DF] sm:text-base">
            A research-led approach. A global perspective. A disciplined vision for capital.
          </p>
          <p className="mt-4 text-xs font-medium uppercase tracking-[0.22em] text-[#C88A7E]">
            XD CAPITAL — Capital. Strategically Deployed.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('calculator')}
              className="xd-pill-cta inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-sm font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C88A7E]"
            >
              <span>Explore Growth Calculator</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#161318] text-[#F7F4F6]">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center rounded-full border border-white/25 bg-[#120D14]/65 px-5 py-3 text-sm font-medium text-[#F7F4F6] backdrop-blur-md transition-colors hover:border-[#C88A7E]/65 cursor-pointer"
            >
              Contact XD Capital
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

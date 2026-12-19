import { useState } from 'react';
import {
  Activity,
  BarChart3,
  Check,
  Compass,
  Copy,
  Layers,
  LayoutDashboard,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import {
  CAPABILITIES_DATA,
  CONTACT_DIALOGUE_TOPICS,
  CONTACT_EMAIL,
  INVESTMENT_APPROACH_STAGES,
  RISK_PILLARS,
  buildContactMailto,
} from '../utils/finance';
import { XdCapitalLogo } from './XdCapitalLogo';

type ConsoleTab =
  | 'overview'
  | 'research'
  | 'risk'
  | 'portfolio'
  | 'process'
  | 'contact';

const CONSOLE_TABS: Array<{
  id: ConsoleTab;
  label: string;
  icon: typeof LayoutDashboard;
}> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'research', label: 'Research', icon: Compass },
  { id: 'risk', label: 'Risk', icon: ShieldCheck },
  { id: 'portfolio', label: 'Portfolio', icon: Layers },
  { id: 'process', label: 'Process', icon: Activity },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export function InstitutionalConsoleSection() {
  const [activeTab, setActiveTab] = useState<ConsoleTab>('overview');
  const [selectedRiskIdx, setSelectedRiskIdx] = useState(4);
  const [selectedTopicId, setSelectedTopicId] = useState(
    CONTACT_DIALOGUE_TOPICS[0].id
  );
  const [copied, setCopied] = useState(false);

  const selectedRisk = RISK_PILLARS[selectedRiskIdx] ?? RISK_PILLARS[0];
  const activeTopic =
    CONTACT_DIALOGUE_TOPICS.find((t) => t.id === selectedTopicId) ??
    CONTACT_DIALOGUE_TOPICS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="intelligence"
      className="xd-console-horizon scroll-mt-20 relative overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="relative mx-auto max-w-[1180px] px-6 md:px-10">
        {/* Asymmetric Header Matching Video Band 4 (00:12) */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="xd-eyebrow mb-4 inline-flex items-center">
              Technology &amp; Financial Intelligence
            </div>
            <h2 className="xd-headline-sheen font-display text-[clamp(2rem,4.2vw,3.3rem)] font-semibold leading-[1.08] tracking-[-0.035em] [text-wrap:balance]">
              A Clearer View of the Moving Market.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Technology and analytical intelligence are important components of
            modern financial decision-making. XD Capital aims to develop an
            environment where research, market information, analytical tools and
            structured monitoring support a disciplined investment process.
          </p>
        </div>

        {/* Full-Width Dark Obsidian Platform Frame Mirroring Video Dashboard */}
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 left-[8%] h-40 w-[55%] rounded-full blur-3xl opacity-75"
            style={{
              background:
                'radial-gradient(ellipse, rgba(255,107,26,0.34) 0%, rgba(234,88,12,0.1) 55%, transparent 78%)',
            }}
          />

          <div className="xd-console-frame relative rounded-2xl">
            <div className="grid min-h-[520px] lg:grid-cols-[216px_1fr]">
              {/* Left Sidebar Rail */}
              <aside className="border-b border-white/[0.07] bg-black/45 p-4 lg:border-b-0 lg:border-r flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between px-2 pb-5 pt-1 border-b border-white/[0.06]">
                    <XdCapitalLogo
                      variant="light"
                      size="sm"
                      className="!h-6 w-auto"
                    />
                  </div>

                  <nav
                    aria-label="Conceptual intelligence dashboard views"
                    className="mt-4 flex flex-wrap gap-1 lg:flex-col"
                  >
                    {CONSOLE_TABS.map((tab) => {
                      const Icon = tab.icon;
                      const isActive = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setActiveTab(tab.id)}
                          className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A] ${
                            isActive
                              ? 'bg-[#FF6B1A]/18 text-white border border-[#FF6B1A]/35'
                              : 'border border-transparent text-[#9A9AA3] hover:bg-white/[0.05] hover:text-white'
                          }`}
                        >
                          <Icon
                            className={`h-3.5 w-3.5 shrink-0 ${
                              isActive ? 'text-[#FF944D]' : 'text-[#71717A]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                <div className="hidden lg:block border-t border-white/[0.06] px-2 pt-4 text-[11px] leading-relaxed text-[#71717A]">
                  <div className="font-medium text-[#D4D4D8]">
                    Conceptual Interface
                  </div>
                  <div className="mt-0.5">Planning to Launch</div>
                </div>
              </aside>

              {/* Main Console Panel */}
              <div className="flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] px-6 py-4">
                  <div className="flex items-center gap-2.5">
                    <BarChart3
                      className="h-4 w-4 text-[#FF944D]"
                      aria-hidden="true"
                    />
                    <span className="font-display text-sm font-semibold text-white">
                      {activeTab === 'overview'
                        ? 'Analytical Overview'
                        : activeTab === 'research'
                        ? 'Market Research Framework'
                        : activeTab === 'risk'
                        ? 'Risk Monitoring Concept'
                        : activeTab === 'portfolio'
                        ? 'Portfolio Structure Concept'
                        : activeTab === 'process'
                        ? 'Workflow Architecture'
                        : 'Direct Correspondence'}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#FF944D]">
                    Conceptual Preview · No Live Data
                  </span>
                </div>

                <div className="flex-1 p-6 sm:p-7">
                  {activeTab === 'overview' && (
                    <div key="overview" className="xd-panel-fade space-y-6">
                      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
                        {/* Left Chart Panel — Conceptual Market Wave (no fabricated returns) */}
                        <div className="rounded-xl border border-white/[0.07] bg-black/45 p-5">
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <h3 className="text-sm font-semibold text-white">
                                Market Regime Monitoring
                              </h3>
                              <p className="text-[11px] text-[#71717A]">
                                Illustrative structural wave · No live performance values
                              </p>
                            </div>
                            <span className="font-mono text-[10px] text-[#A1A1AA]">
                              Conceptual
                            </span>
                          </div>

                          <svg
                            viewBox="0 0 540 165"
                            className="mt-4 h-[150px] w-full overflow-visible"
                            role="img"
                            aria-label="Illustrative conceptual market wave graphic without live financial figures"
                          >
                            <defs>
                              <linearGradient id="xdIntelArea" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#FF6B1A" stopOpacity="0.32" />
                                <stop offset="100%" stopColor="#FF6B1A" stopOpacity="0" />
                              </linearGradient>
                              <linearGradient id="xdIntelLine" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="#EA580C" />
                                <stop offset="55%" stopColor="#FF8A3D" />
                                <stop offset="100%" stopColor="#FFD2AD" />
                              </linearGradient>
                            </defs>
                            {[34, 72, 110, 146].map((y) => (
                              <line
                                key={y}
                                x1="0"
                                y1={y}
                                x2="540"
                                y2={y}
                                stroke="rgba(255,255,255,0.05)"
                              />
                            ))}
                            <path
                              d="M0 132 C42 124 62 94 102 98 C142 102 166 118 206 86 C246 54 276 92 318 68 C362 42 392 70 434 46 C474 24 504 34 540 20 L540 158 L0 158 Z"
                              fill="url(#xdIntelArea)"
                            />
                            <path
                              d="M0 132 C42 124 62 94 102 98 C142 102 166 118 206 86 C246 54 276 92 318 68 C362 42 392 70 434 46 C474 24 504 34 540 20"
                              fill="none"
                              stroke="url(#xdIntelLine)"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                            />
                          </svg>

                          <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-[#71717A]">
                            <span>Observation</span>
                            <span>Evaluation</span>
                            <span>Positioning</span>
                            <span>Review</span>
                          </div>
                        </div>

                        {/* Right Column Chart Panel — Conceptual Risk & Oversight Pillars */}
                        <div className="rounded-xl border border-white/[0.07] bg-black/45 p-5 flex flex-col justify-between">
                          <div>
                            <h3 className="text-sm font-semibold text-white">
                              Risk &amp; Control Pillars
                            </h3>
                            <p className="text-[11px] text-[#71717A]">
                              Select a bar to view conceptual governance focus
                            </p>

                            <div
                              role="group"
                              aria-label="Inspect conceptual risk and oversight pillars"
                              className="mt-6 flex h-[142px] items-end justify-between gap-2.5 px-1"
                            >
                              {RISK_PILLARS.map((pillar, idx) => {
                                const isActive = idx === selectedRiskIdx;
                                return (
                                  <button
                                    key={pillar.num}
                                    type="button"
                                    aria-pressed={isActive}
                                    aria-label={`Inspect ${pillar.title}`}
                                    onClick={() => setSelectedRiskIdx(idx)}
                                    className="group flex h-full flex-1 flex-col items-center justify-end gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A] rounded"
                                  >
                                    <span
                                      style={{ height: `${pillar.heightPct}%` }}
                                      className={`w-full max-w-[38px] rounded-t-md transition-all duration-200 ${
                                        isActive
                                          ? 'bg-gradient-to-b from-[#FF9A52] via-[#FF6B1A] to-[#7C2D12] shadow-[0_0_24px_-2px_rgba(255,107,26,0.75)]'
                                          : 'bg-gradient-to-b from-white/20 to-white/[0.04] group-hover:from-white/35'
                                      }`}
                                    />
                                    <span
                                      className={`font-mono text-[10px] tabular-nums ${
                                        isActive ? 'text-[#FFB37A]' : 'text-[#71717A]'
                                      }`}
                                    >
                                      {pillar.num}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div
                            key={selectedRisk.num}
                            className="xd-panel-fade mt-5 rounded-lg border border-white/[0.06] bg-white/[0.03] p-3.5"
                          >
                            <div className="text-xs font-semibold text-white">
                              {selectedRisk.num}. {selectedRisk.title}
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                              {selectedRisk.description}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Bottom Strip — Conceptual Platform Capabilities */}
                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                          { label: 'Research Inputs', desc: 'Macro, market & thesis notes' },
                          { label: 'Analytical Tools', desc: 'Structured screening models' },
                          { label: 'Risk Monitoring', desc: 'Exposure & limit visibility' },
                          { label: 'Decision Audit', desc: 'Recorded review discipline' },
                        ].map((item) => (
                          <div
                            key={item.label}
                            className="rounded-xl border border-white/[0.06] bg-black/35 px-4 py-3.5"
                          >
                            <div className="text-xs font-semibold text-white">
                              {item.label}
                            </div>
                            <div className="mt-1 text-[11px] text-[#9A9AA3]">
                              {item.desc}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'research' && (
                    <div key="research" className="xd-panel-fade grid gap-4 sm:grid-cols-2">
                      {[
                        {
                          num: '01',
                          title: 'Macroeconomic Context',
                          desc: 'Monitoring structural policy shifts, liquidity regimes, interest rate environments, and capital flow dynamics.',
                        },
                        {
                          num: '02',
                          title: 'Market Structure Analysis',
                          desc: 'Studying liquidity depth, volatility regimes, sector rotation, and behavioral patterns across asset classes.',
                        },
                        {
                          num: '03',
                          title: 'Thesis Documentation',
                          desc: 'Recording core assumptions, invalidation criteria, and counter-arguments prior to taking a view.',
                        },
                        {
                          num: '04',
                          title: 'Cross-Checking Evidence',
                          desc: 'Validating ideas independently with objective data rather than consensus market narratives.',
                        },
                      ].map((card) => (
                        <div
                          key={card.num}
                          className="rounded-xl border border-white/[0.07] bg-black/45 p-5"
                        >
                          <div className="font-mono text-[11px] text-[#FF8A3D]">
                            {card.num} · Conceptual Module
                          </div>
                          <h3 className="mt-2 font-display text-base font-semibold text-white">
                            {card.title}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                            {card.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'risk' && (
                    <div key="risk" className="xd-panel-fade space-y-4">
                      {RISK_PILLARS.map((pillar) => (
                        <div
                          key={pillar.num}
                          className="flex flex-col gap-2 rounded-xl border border-white/[0.07] bg-black/45 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="max-w-xl">
                            <div className="text-sm font-semibold text-white">
                              <span className="font-mono text-xs text-[#FF8A3D] mr-2">
                                {pillar.num}.
                              </span>
                              {pillar.title}
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                              {pillar.description}
                            </p>
                          </div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717A] shrink-0">
                            Framework Element
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'portfolio' && (
                    <div key="portfolio" className="xd-panel-fade grid gap-4 md:grid-cols-3">
                      {CAPABILITIES_DATA.map((cap) => (
                        <div
                          key={cap.id}
                          className="rounded-xl border border-white/[0.07] bg-black/45 p-5"
                        >
                          <div className="font-mono text-[10px] text-[#FF8A3D]">
                            Division {cap.code}
                          </div>
                          <h3 className="mt-2 font-display text-base font-semibold text-white">
                            {cap.title}
                          </h3>
                          <ul className="mt-3 space-y-1.5 text-xs text-[#A1A1AA]">
                            {cap.focusAreas.slice(0, 4).map((area) => (
                              <li key={area} className="flex items-center gap-2">
                                <span className="h-1 w-1 rounded-full bg-[#FF8A3D]" />
                                {area}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'process' && (
                    <div key="process" className="xd-panel-fade grid gap-4 sm:grid-cols-2">
                      {INVESTMENT_APPROACH_STAGES.map((stage) => (
                        <div
                          key={stage.num}
                          className="rounded-xl border border-white/[0.07] bg-black/45 p-5"
                        >
                          <div className="font-mono text-[11px] text-[#FF8A3D]">
                            {stage.num} · {stage.label}
                          </div>
                          <h3 className="mt-1.5 font-display text-base font-semibold text-white">
                            {stage.title}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                            {stage.description}
                          </p>
                          <div className="mt-3 text-[11px] text-[#D4D4D8]">
                            {stage.checkpoint}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'contact' && (
                    <div key="contact" className="xd-panel-fade space-y-5">
                      <div className="flex flex-col gap-4 rounded-xl border border-[#FF6B1A]/30 bg-gradient-to-r from-[#FF6B1A]/12 via-black/40 to-black/40 p-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-wider text-[#FF944D]">
                            Direct Electronic Correspondence
                          </div>
                          <a
                            href={buildContactMailto(activeTopic.subject)}
                            className="mt-1 inline-block font-display text-xl font-semibold text-white hover:text-[#FFB37A] transition-colors"
                          >
                            {CONTACT_EMAIL}
                          </a>
                        </div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <a
                            href={buildContactMailto(activeTopic.subject)}
                            className="xd-amber-btn inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Send Email</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyEmail}
                            className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-white hover:bg-white/[0.1] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[#FF944D]" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>Copy Address</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        {CONTACT_DIALOGUE_TOPICS.map((topic) => {
                          const isSelected = topic.id === selectedTopicId;
                          return (
                            <button
                              key={topic.id}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => setSelectedTopicId(topic.id)}
                              className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                                isSelected
                                  ? 'border-[#FF6B1A]/55 bg-[#FF6B1A]/12'
                                  : 'border-white/[0.07] bg-black/40 hover:border-white/20'
                              }`}
                            >
                              <div className="font-mono text-[10px] text-[#FF8A3D]">
                                {topic.num} · {isSelected ? 'Selected' : 'Select'}
                              </div>
                              <div className="mt-1.5 text-sm font-semibold text-white">
                                {topic.title}
                              </div>
                              <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                                {topic.description}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <p className="mt-5 text-center text-[11px] text-[#71717A]">
            All visualisations shown inside this interface are conceptual
            previews illustrating planned analytical capabilities. They do not
            represent live trading activity, portfolio balances, returns, or
            client accounts.
          </p>
        </div>
      </div>
    </section>
  );
}

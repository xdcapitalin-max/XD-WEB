import { useState } from 'react';
import {
  Check,
  Compass,
  Copy,
  Layers,
  LayoutDashboard,
  Mail,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {
  BUSINESS_DISCIPLINES,
  CONTACT_DIALOGUE_TOPICS,
  CONTACT_EMAIL,
  HOME_CORE_PRINCIPLES,
  INSTITUTIONAL_VALUES,
  PHILOSOPHY_PRINCIPLES,
  TRUST_PRINCIPLES,
  WHY_XD_FRAMEWORK,
  buildContactMailto,
} from '../utils/finance';
import { XdCapitalLogo } from './XdCapitalLogo';

type ConsoleTab =
  | 'overview'
  | 'philosophy'
  | 'disciplines'
  | 'values'
  | 'founder'
  | 'contact';

const CONSOLE_TABS: Array<{
  id: ConsoleTab;
  label: string;
  icon: typeof LayoutDashboard;
}> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'philosophy', label: 'Philosophy', icon: Compass },
  { id: 'disciplines', label: 'Disciplines', icon: Layers },
  { id: 'values', label: 'Values', icon: ShieldCheck },
  { id: 'founder', label: 'Founder', icon: UserCheck },
  { id: 'contact', label: 'Contact', icon: Mail },
];

const VALUE_BAR_HEIGHTS = [54, 42, 68, 48, 86];

export function InstitutionalConsoleSection() {
  const [activeTab, setActiveTab] = useState<ConsoleTab>('overview');
  const [selectedValueIdx, setSelectedValueIdx] = useState(4);
  const [selectedTopicId, setSelectedTopicId] = useState(
    CONTACT_DIALOGUE_TOPICS[0].id
  );
  const [copied, setCopied] = useState(false);

  const selectedValue =
    INSTITUTIONAL_VALUES[selectedValueIdx] ?? INSTITUTIONAL_VALUES[0];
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
      id="about"
      className="xd-console-horizon scroll-mt-20 relative overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="relative mx-auto max-w-[1180px] px-6 md:px-10">
        {/* Asymmetric Top Header Matching Video Band 4 */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="xd-eyebrow mb-4 inline-flex items-center">
              About XD CAPITAL
            </div>
            <h2 className="xd-headline-sheen font-display text-[clamp(2rem,4.2vw,3.3rem)] font-semibold leading-[1.08] tracking-[-0.035em] [text-wrap:balance]">
              Trust is built through principles.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            XD CAPITAL is founded on the belief that financial responsibility
            begins with integrity, independent research, disciplined capital
            allocation, and uncompromising accountability.
          </p>
        </div>

        {/* Full-Width Dark Obsidian Platform Frame Mirroring Video Dashboard */}
        <div className="relative mt-14">
          {/* Warm Amber Aura Blooming Along Bottom Left & Edge */}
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
              {/* Sidebar Rail Inside Frame */}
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
                    aria-label="Institutional overview sections"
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
                  <div className="font-medium text-[#D4D4D8]">Origin: India</div>
                  <div className="mt-0.5">Long-term global vision</div>
                </div>
              </aside>

              {/* Main Console Panel */}
              <div className="flex flex-col">
                {/* Console Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] px-6 py-4">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-sm font-semibold text-white">
                      {activeTab === 'overview'
                        ? 'Institutional Overview'
                        : activeTab === 'philosophy'
                        ? 'Investment Philosophy'
                        : activeTab === 'disciplines'
                        ? 'Intended Focus Areas'
                        : activeTab === 'values'
                        ? 'Values & Conduct'
                        : activeTab === 'founder'
                        ? 'Message from the Founder'
                        : 'Direct Correspondence'}
                    </span>
                    <span className="hidden sm:inline text-xs text-[#71717A]">
                      · XD CAPITAL
                    </span>
                  </div>
                  <a
                    href={buildContactMailto(activeTopic.subject)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-[#E4E4E7] transition-colors hover:border-[#FF6B1A]/50 hover:text-white whitespace-nowrap"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#FF944D]" aria-hidden="true" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                </div>

                {/* Dynamic View Content */}
                <div className="flex-1 p-6 sm:p-7">
                  {activeTab === 'overview' && (
                    <div key="overview" className="xd-panel-fade space-y-6">
                      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
                        {/* Left Chart Panel — Mirrors video "Performance Insights" glowing amber wave */}
                        <div className="rounded-xl border border-white/[0.07] bg-black/45 p-5">
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <h3 className="text-sm font-semibold text-white">
                                Our Story &amp; Horizon
                              </h3>
                              <p className="text-[11px] text-[#71717A]">
                                Conceptual institutional trajectory · Long-term conviction
                              </p>
                            </div>
                            <span className="font-mono text-[10px] text-[#FF944D]">
                              India Origin
                            </span>
                          </div>

                          <svg
                            viewBox="0 0 540 165"
                            className="mt-4 h-[150px] w-full overflow-visible"
                            role="img"
                            aria-label="Conceptual horizon curve from research to enduring value"
                          >
                            <defs>
                              <linearGradient id="xdWaveArea" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#FF6B1A" stopOpacity="0.32" />
                                <stop offset="100%" stopColor="#FF6B1A" stopOpacity="0" />
                              </linearGradient>
                              <linearGradient id="xdWaveLine" x1="0" y1="0" x2="1" y2="0">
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
                              fill="url(#xdWaveArea)"
                            />
                            <path
                              d="M0 132 C42 124 62 94 102 98 C142 102 166 118 206 86 C246 54 276 92 318 68 C362 42 392 70 434 46 C474 24 504 34 540 20"
                              fill="none"
                              stroke="url(#xdWaveLine)"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                            />
                          </svg>

                          <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-[#71717A]">
                            <span>Research</span>
                            <span>Discipline</span>
                            <span>Conviction</span>
                            <span>Enduring Value</span>
                          </div>

                          <div className="mt-4 grid gap-3 sm:grid-cols-2 border-t border-white/[0.06] pt-4 text-xs leading-relaxed text-[#A1A1AA]">
                            <p>
                              <strong className="font-semibold text-white">
                                Our Story:
                              </strong>{' '}
                              Conceived to build an investment institution defined by its
                              principles rather than its promises.
                            </p>
                            <p>
                              <strong className="font-semibold text-white">
                                Our Vision:
                              </strong>{' '}
                              Anchored in India with the ambition to foster international
                              relationships under applicable frameworks.
                            </p>
                          </div>
                        </div>

                        {/* Right Column Chart Panel — Mirrors video "Market Dynamics" glowing amber bar chart */}
                        <div className="rounded-xl border border-white/[0.07] bg-black/45 p-5 flex flex-col justify-between">
                          <div>
                            <h3 className="text-sm font-semibold text-white">
                              Core Values
                            </h3>
                            <p className="text-[11px] text-[#71717A]">
                              Select a pillar to inspect institutional conduct
                            </p>

                            {/* 5 Interactive Architectural Vertical Pillars */}
                            <div
                              role="group"
                              aria-label="Inspect five core institutional values"
                              className="mt-6 flex h-[142px] items-end justify-between gap-2.5 px-1"
                            >
                              {INSTITUTIONAL_VALUES.map((val, idx) => {
                                const isActive = idx === selectedValueIdx;
                                const hPct = VALUE_BAR_HEIGHTS[idx] ?? 56;
                                return (
                                  <button
                                    key={val.title}
                                    type="button"
                                    aria-pressed={isActive}
                                    aria-label={`Inspect ${val.title}`}
                                    onClick={() => setSelectedValueIdx(idx)}
                                    className="group flex h-full flex-1 flex-col items-center justify-end gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A] rounded"
                                  >
                                    <span
                                      style={{ height: `${hPct}%` }}
                                      className={`w-full max-w-[38px] rounded-t-md transition-all duration-200 ${
                                        isActive
                                          ? 'bg-gradient-to-b from-[#FF9A52] via-[#FF6B1A] to-[#7C2D12] shadow-[0_0_24px_-2px_rgba(255,107,26,0.75)]'
                                          : 'bg-gradient-to-b from-white/20 to-white/[0.04] group-hover:from-white/35'
                                      }`}
                                    />
                                    <span
                                      className={`font-mono text-[10px] tabular-nums text-center ${
                                        isActive ? 'text-[#FFB37A]' : 'text-[#71717A]'
                                      }`}
                                    >
                                      0{idx + 1}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div
                            key={selectedValue.title}
                            className="xd-panel-fade mt-5 rounded-lg border border-white/[0.06] bg-white/[0.03] p-3.5"
                          >
                            <div className="text-xs font-semibold text-white">
                              0{selectedValueIdx + 1}. {selectedValue.title}
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                              {selectedValue.description}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Bottom Strip — Why XD CAPITAL 6 Standards */}
                      <div className="rounded-xl border border-white/[0.07] bg-black/35 p-5">
                        <div className="text-xs font-semibold text-white">
                          Foundation &amp; Governance Standards
                        </div>
                        <div className="mt-3.5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
                          {WHY_XD_FRAMEWORK.map((item, idx) => (
                            <div
                              key={item}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-[#A1A1AA]"
                            >
                              <span className="font-mono text-[10px] text-[#FF8A3D] pt-0.5 tabular-nums">
                                0{idx + 1}
                              </span>
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'philosophy' && (
                    <div key="philosophy" className="xd-panel-fade space-y-6">
                      <div className="grid gap-4 md:grid-cols-3">
                        {HOME_CORE_PRINCIPLES.map((p) => (
                          <div
                            key={p.num}
                            className="rounded-xl border border-white/[0.07] bg-black/45 p-5"
                          >
                            <div className="font-mono text-[11px] text-[#FF8A3D]">
                              {p.num}
                            </div>
                            <h3 className="mt-2 font-display text-base font-semibold text-white">
                              {p.title}
                            </h3>
                            <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                              {p.description}
                            </p>
                          </div>
                        ))}
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {PHILOSOPHY_PRINCIPLES.map((p) => (
                          <div
                            key={p.num}
                            className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
                          >
                            <div className="text-sm font-semibold text-white">
                              {p.num}. {p.title}
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                              {p.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'disciplines' && (
                    <div key="disciplines" className="xd-panel-fade grid gap-4 sm:grid-cols-2">
                      {BUSINESS_DISCIPLINES.map((disc, idx) => (
                        <div
                          key={disc.id}
                          className="rounded-xl border border-white/[0.07] bg-black/45 p-5"
                        >
                          <div className="font-mono text-[10px] text-[#FF8A3D]">
                            0{idx + 1} · Intended Focus
                          </div>
                          <h3 className="mt-1.5 font-display text-base font-semibold text-white">
                            {disc.title}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-[#D4D4D8]">
                            {disc.subheading}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                            {disc.shortDescription}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-x-2.5 gap-y-1 text-[11px] text-[#9A9AA3]">
                            {disc.areasOfFocus.map((area, i) => (
                              <span key={area} className="inline-flex items-center gap-2.5">
                                {i > 0 && <span className="text-[#FF6B1A]/60">·</span>}
                                {area}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'values' && (
                    <div key="values" className="xd-panel-fade space-y-5">
                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {INSTITUTIONAL_VALUES.map((val, idx) => (
                          <div
                            key={val.title}
                            className="rounded-xl border border-white/[0.07] bg-black/45 p-5"
                          >
                            <div className="font-mono text-[11px] text-[#FF8A3D]">
                              0{idx + 1}
                            </div>
                            <h3 className="mt-2 font-display text-base font-semibold text-white">
                              {val.title}
                            </h3>
                            <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                              {val.description}
                            </p>
                          </div>
                        ))}
                      </div>
                      <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-5 py-4 text-xs text-[#D4D4D8] flex flex-wrap items-center gap-x-4 gap-y-2">
                        <span className="font-semibold text-white">
                          Trust Foundations:
                        </span>
                        {TRUST_PRINCIPLES.map((tp, i) => (
                          <span key={tp} className="inline-flex items-center gap-4">
                            {i > 0 && <span className="text-[#FF6B1A]">·</span>}
                            {tp}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'founder' && (
                    <div
                      key="founder"
                      className="xd-panel-fade mx-auto max-w-2xl rounded-xl border border-white/[0.08] bg-black/50 p-7 sm:p-9 space-y-4"
                    >
                      <div className="xd-eyebrow">Founder Perspective</div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
                        Building an institution worthy of long-term confidence.
                      </h3>
                      <div className="space-y-3.5 text-sm leading-relaxed text-[#D4D4D8]">
                        <p>
                          XD CAPITAL was conceived with the ambition of building
                          something enduring.
                        </p>
                        <p>
                          I believe that financial institutions should be defined by
                          the quality of their thinking, the discipline of their
                          decisions, and the responsibility with which they approach
                          capital.
                        </p>
                        <p>
                          Our journey is guided by a commitment to independent
                          thinking, continuous development, and the long-term
                          pursuit of institutional excellence.
                        </p>
                        <p>
                          The ambition is not simply to participate in financial
                          markets, but to build an institution worthy of long-term
                          confidence.
                        </p>
                      </div>
                      <div className="pt-4 border-t border-white/[0.08] text-xs font-semibold text-[#FF944D]">
                        Founder, XD CAPITAL
                      </div>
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
                            className="mt-1 inline-block font-display text-xl sm:text-2xl font-semibold text-white hover:text-[#FFB37A] transition-colors"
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
                            aria-label="Copy XD CAPITAL email address"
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
                              className={`rounded-xl border p-4 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A] ${
                                isSelected
                                  ? 'border-[#FF6B1A]/55 bg-[#FF6B1A]/12'
                                  : 'border-white/[0.07] bg-black/40 hover:border-white/20'
                              }`}
                            >
                              <div className="font-mono text-[10px] text-[#FF8A3D]">
                                {topic.num} · {isSelected ? 'Selected Focus' : 'Select Focus'}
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
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  Globe2,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import {
  BRAND_STATEMENTS,
  CONTACT_DIALOGUE_TOPICS,
  CONTACT_EMAIL,
  buildContactMailto,
} from '../utils/finance';
import { Scroll3DSlide } from '../components/Scroll3DSlide';
import {
  ArchitecturalGridOverlay,
  FloatingCrystalStar,
  FloatingGlassCoin,
  OrbitalRingAccent,
} from '../components/Atmospheric3DAccents';

export function ContactPage() {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    CONTACT_DIALOGUE_TOPICS[0].id
  );
  const [copied, setCopied] = useState(false);

  const selectedTopic =
    CONTACT_DIALOGUE_TOPICS.find((topic) => topic.id === selectedTopicId) ??
    CONTACT_DIALOGUE_TOPICS[0];

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      }
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    } catch {
      setCopied(true);
    }
  };

  return (
    <div>
      {/* Section 1: Institutional Contact Hero */}
      <section className="relative overflow-hidden ambrose-hero-backdrop py-16 md:py-22 text-white">
        <ArchitecturalGridOverlay />
        <FloatingCrystalStar
          variant="gold"
          size={116}
          className="hidden md:block absolute top-10 right-14 opacity-80"
        />
        <FloatingCrystalStar
          variant="emerald"
          size={78}
          className="hidden lg:block absolute bottom-10 left-12 opacity-65"
        />
        <img
          src="/assets/aistudio/Gemini_Generated_Image_c2288d3c.png"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[75%_35%] opacity-[0.14] mix-blend-screen [mask-image:radial-gradient(ellipse_75%_65%_at_76%_42%,black_12%,transparent_82%)]"
        />
        <div className="relative mx-auto max-w-[980px] px-6 md:px-10 text-center space-y-4">
          <Scroll3DSlide>
            <div className="xd-stagger-3d">
              <div className="text-xs font-medium tracking-wide text-[#E8C27A]">
                XD CAPITAL · Institutional Contact
              </div>
              <h1
                className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                The next chapter begins with a conversation.
              </h1>
              <div className="mx-auto mt-4 max-w-2xl space-y-2.5 text-sm sm:text-base leading-relaxed text-emerald-50/90">
                <p>
                  We welcome direct correspondence with individuals, investors,
                  founders, and institutions who share our perspective on
                  capital, discipline, and long-term value creation.
                </p>
              </div>
            </div>
          </Scroll3DSlide>
        </div>
      </section>

      {/* Section 2: Direct Institutional Contact Desk */}
      <section className="relative overflow-hidden border-t border-[#E8C27A]/15 xd-waitlist-gradient py-14 md:py-22 text-white">
        <ArchitecturalGridOverlay />
        <FloatingGlassCoin
          size={92}
          className="hidden lg:block absolute bottom-16 left-12 opacity-70"
        />
        <OrbitalRingAccent className="hidden lg:block absolute -right-14 top-12 opacity-50" />

        <div className="relative mx-auto max-w-[1120px] px-6 md:px-10 space-y-12">
          {/* Primary Direct Correspondence Card */}
          <Scroll3DSlide>
            <div className="xd-card-3d rounded-3xl border border-[#E8C27A]/30 bg-gradient-to-br from-[#1B3423]/85 via-[#0F2116]/90 to-[#07110B]/95 p-7 sm:p-10 md:p-12 backdrop-blur-md md:backdrop-blur-xl shadow-[0_32px_90px_-24px_rgba(0,0,0,0.72)]">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#E8C27A]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Direct Electronic Correspondence</span>
                  </div>

                  <h2
                    className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white break-all sm:break-normal"
                    style={{ textWrap: 'balance' }}
                  >
                    <a
                      href={buildContactMailto(selectedTopic.subject)}
                      className="transition-colors hover:text-[#F3D38C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C27A]"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </h2>

                  <p className="text-sm leading-relaxed text-emerald-50/85 max-w-xl">
                    All institutional enquiries, strategic introductions, and
                    corporate communications with XD CAPITAL are handled
                    directly via our official contact email above.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={buildContactMailto(selectedTopic.subject)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#F3D38C] px-6 py-3 text-xs sm:text-sm font-semibold text-[#08150D] shadow-[0_12px_28px_-10px_rgba(232,194,122,0.55)] transition-all duration-150 hover:bg-[#FAF0D2] active:scale-[0.98] whitespace-nowrap shrink-0"
                    >
                      <span>Email {CONTACT_EMAIL}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy XD CAPITAL contact email address"
                      className="inline-flex items-center gap-2 rounded-full border border-[#E8C27A]/35 bg-white/5 px-5 py-3 text-xs sm:text-sm font-medium text-white transition-colors hover:border-[#E8C27A]/70 hover:bg-white/10 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check
                            className="h-4 w-4 text-[#6EE7B7]"
                            aria-hidden="true"
                          />
                          <span className="text-[#6EE7B7]">
                            Copied to Clipboard
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy
                            className="h-4 w-4 text-[#E8C27A]"
                            aria-hidden="true"
                          />
                          <span>Copy Email Address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Institutional Provenance Bento Inset */}
                <div className="lg:col-span-5 space-y-3 rounded-2xl border border-[#E8C27A]/20 bg-gradient-to-br from-[#0A1A11]/95 via-[#0F2418]/90 to-[#06100A]/95 p-6">
                  <div className="text-xs font-medium text-[#6EE7B7]">
                    Institutional Profile
                  </div>
                  <div className="font-display text-lg font-semibold text-white">
                    {BRAND_STATEMENTS.supportingStatement}
                  </div>
                  <div className="space-y-3 pt-2 border-t border-white/10 text-xs text-emerald-50/80">
                    <div className="flex items-start gap-2.5">
                      <Globe2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E8C27A]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold text-white">
                          Geographical Origin:
                        </strong>{' '}
                        India · Long-Term International Institutional Perspective
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Compass
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#6EE7B7]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold text-white">
                          Focus Areas:
                        </strong>{' '}
                        Asset Management, Fund Management, Investment Banking &amp;
                        Proprietary Capital
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E8C27A]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold text-white">
                          Selected Subject:
                        </strong>{' '}
                        {selectedTopic.subject}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Scroll3DSlide>

          {/* Interactive Dialogue Tracks */}
          <Scroll3DSlide direction="right">
            <div className="space-y-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-[#E8C27A]">
                    Areas of Correspondence
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                    Select a dialogue focus.
                  </h2>
                </div>
                <span className="text-xs text-emerald-200/75">
                  Choose a focus below to pre-address your message to{' '}
                  {CONTACT_EMAIL}.
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {CONTACT_DIALOGUE_TOPICS.map((topic) => {
                  const active = selectedTopic.id === topic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setSelectedTopicId(topic.id)}
                      aria-pressed={active}
                      className={`xd-card-3d text-left rounded-3xl border p-6 sm:p-7 backdrop-blur-md transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                        active
                          ? 'border-[#E8C27A]/70 bg-gradient-to-br from-[#233F2A]/85 via-[#14271B]/90 to-[#0B170F]/95 shadow-[0_24px_60px_-20px_rgba(232,194,122,0.2)]'
                          : 'border-[#E8C27A]/20 bg-gradient-to-br from-[#162B1D]/70 via-[#0E1D13]/75 to-[#08120C]/85 hover:border-[#E8C27A]/45'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-data text-xs font-semibold text-[#E8C27A]">
                            {topic.num}
                          </span>
                          <span
                            className={`text-[11px] font-medium ${
                              active
                                ? 'text-[#6EE7B7]'
                                : 'text-emerald-200/60'
                            }`}
                          >
                            {active ? 'Selected Focus' : 'Select Focus'}
                          </span>
                        </div>
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                          {topic.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-emerald-50/80">
                          {topic.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs font-medium text-[#F3D38C]">
                        <span>{CONTACT_EMAIL}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </Scroll3DSlide>

          {/* Discreet Regulatory & Confidentiality Notice */}
          <Scroll3DSlide direction="left">
            <div className="rounded-2xl border border-[#E8C27A]/20 bg-[#0A1810]/80 p-6 text-xs leading-relaxed text-emerald-100/75">
              <strong className="font-semibold text-[#F3D38C]">
                Confidentiality &amp; Corporate Notice:
              </strong>{' '}
              Electronic correspondence sent to {CONTACT_EMAIL} is treated with
              institutional discretion. Communication does not establish an
              advisory relationship, investment mandate, or offer of financial
              services. All intended business activities of XD CAPITAL remain
              subject to applicable regulatory frameworks and approvals.
            </div>
          </Scroll3DSlide>
        </div>
      </section>
    </div>
  );
}

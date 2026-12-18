import { ArrowRight } from 'lucide-react';
import { INSTITUTIONAL_VALUES, WHY_XD_FRAMEWORK } from '../utils/finance';
import type { PageId } from '../utils/navigation';
import { Scroll3DSlide } from '../components/Scroll3DSlide';
import {
  ArchitecturalGridOverlay,
  FloatingCrystalStar,
  FloatingGlassCoin,
  OrbitalRingAccent,
} from '../components/Atmospheric3DAccents';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Section 1: Hero */}
      <section className="relative overflow-hidden ambrose-hero-backdrop py-16 md:py-24 text-white">
        <ArchitecturalGridOverlay />
        <FloatingCrystalStar
          variant="gold"
          size={116}
          className="hidden md:block absolute top-12 right-16 opacity-75"
        />
        <img
          src="/assets/aistudio/Gemini_Generated_Image_c2288d3c.png"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.14] mix-blend-screen [mask-image:radial-gradient(ellipse_75%_65%_at_72%_45%,black_12%,transparent_80%)]"
        />
        <div className="relative mx-auto max-w-[1160px] px-6 md:px-10">
          <Scroll3DSlide direction="left">
            <div className="max-w-3xl space-y-5 xd-stagger-3d">
              <div className="text-xs font-medium tracking-wide text-[#E8C27A]">
                About XD CAPITAL · Origin: India
              </div>
              <h1
                className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Trust is not claimed. It is demonstrated.
              </h1>
              <div className="space-y-3 text-sm sm:text-base leading-relaxed text-emerald-50/90 max-w-2xl">
                <p>
                  XD CAPITAL is founded on the belief that financial
                  responsibility begins with integrity.
                </p>
                <p>
                  Our ambition is to build an investment institution where
                  decisions are guided by research, capital is treated with
                  responsibility, and transparency remains fundamental to every
                  relationship.
                </p>
              </div>
            </div>
          </Scroll3DSlide>
        </div>
      </section>

      {/* Sections 2 & 3: Our Story & Our Vision */}
      <section className="relative overflow-hidden border-t border-[#E8C27A]/15 xd-strategies-gradient py-16 md:py-22 text-white">
        <ArchitecturalGridOverlay />
        <div className="relative mx-auto max-w-[1160px] px-6 md:px-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          <Scroll3DSlide direction="left">
            <div className="xd-card-3d h-full rounded-3xl border border-[#E8C27A]/20 bg-[#122419]/75 p-8 sm:p-10 space-y-4">
              <div className="text-xs font-medium text-[#E8C27A]">Our Story</div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                An institution built on conviction.
              </h2>
              <p className="text-sm leading-relaxed text-emerald-50/85">
                XD CAPITAL was conceived with a simple ambition: to build an
                investment institution defined by its principles rather than its
                promises.
              </p>
              <p className="text-sm leading-relaxed text-emerald-50/85">
                Our vision extends beyond managing capital. We aspire to create
                an enduring financial institution built on intellectual
                independence, responsible decision-making, and uncompromising
                integrity.
              </p>
              <p className="text-sm leading-relaxed text-emerald-50/85">
                We recognize that institutional credibility is earned over time
                through consistency, accountability, and the quality of
                decisions.
              </p>
            </div>
          </Scroll3DSlide>

          <Scroll3DSlide direction="right">
            <div className="xd-card-3d h-full rounded-3xl border border-emerald-300/20 bg-gradient-to-br from-[#193524]/80 via-[#0F2216]/85 to-[#08130C]/95 p-8 sm:p-10 space-y-4">
              <div className="text-xs font-medium text-[#6EE7B7]">Our Vision</div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Building for the long term.
              </h2>
              <p className="text-sm leading-relaxed text-emerald-50/85">
                Our vision is to develop an investment institution recognized
                for its independent thinking, disciplined approach to capital,
                and commitment to responsible financial practices.
              </p>
              <p className="text-sm leading-relaxed text-emerald-50/85">
                We aspire to build enduring relationships and develop
                capabilities across investment management and strategic finance,
                anchored in India with the ambition to foster international
                relationships subject to applicable regulatory frameworks.
              </p>
            </div>
          </Scroll3DSlide>
        </div>
      </section>

      {/* Section 4: Our Values */}
      <section className="relative overflow-hidden border-t border-[#E8C27A]/15 xd-markets-gradient py-16 md:py-22 text-white">
        <ArchitecturalGridOverlay />
        <FloatingGlassCoin
          size={88}
          className="hidden lg:block absolute top-14 right-14 opacity-65"
        />
        <div className="relative mx-auto max-w-[1160px] px-6 md:px-10">
          <Scroll3DSlide>
            <div className="space-y-2 mb-10">
              <div className="text-xs font-medium text-[#E8C27A]">
                Our Values
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Five principles guiding institutional conduct.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {INSTITUTIONAL_VALUES.map((val, idx) => (
                <article
                  key={val.title}
                  className="xd-card-3d rounded-2xl border border-[#E8C27A]/20 bg-[#122519]/75 p-6 space-y-2.5 hover:border-[#E8C27A]/50"
                >
                  <div className="font-mono-data text-xs text-[#E8C27A]">
                    0{idx + 1}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {val.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-emerald-50/80">
                    {val.description}
                  </p>
                </article>
              ))}
            </div>
          </Scroll3DSlide>
        </div>
      </section>

      {/* Sections 5 & 6: Why XD CAPITAL? + Founder's Message */}
      <section className="relative overflow-hidden border-t border-[#E8C27A]/15 bg-gradient-to-b from-[#08130D] via-[#0F2116] to-[#07110B] py-16 md:py-24 text-white">
        <ArchitecturalGridOverlay />
        <OrbitalRingAccent className="hidden lg:block absolute -right-10 bottom-12 opacity-50" />
        <div className="relative mx-auto max-w-[1160px] px-6 md:px-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Scroll3DSlide direction="left">
              <div className="xd-card-3d rounded-3xl border border-[#E8C27A]/20 bg-[#122419]/75 p-8 sm:p-10 space-y-5">
                <div className="text-xs font-medium text-[#6EE7B7]">
                  Why XD CAPITAL?
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  Confidence should have a foundation.
                </h2>
                <p className="text-sm leading-relaxed text-emerald-50/85">
                  Trust in an investment institution should be supported by its
                  operating principles, governance, transparency, and
                  accountability. Our intended institutional framework is built
                  around:
                </p>
                <ul className="space-y-3 pt-1 text-sm text-emerald-50/90">
                  {WHY_XD_FRAMEWORK.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[#E8C27A] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="pt-2 text-xs text-emerald-200/70">
                  These are the standards we aim to uphold as XD CAPITAL
                  develops.
                </p>
              </div>
            </Scroll3DSlide>
          </div>

          <div className="lg:col-span-6">
            <Scroll3DSlide direction="right">
              <div className="xd-card-3d h-full rounded-3xl border border-[#E8C27A]/25 bg-gradient-to-br from-[#2B3721]/75 via-[#182414]/85 to-[#0B150E]/95 p-8 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="text-xs font-medium text-[#E8C27A]">
                    A Message from the Founder
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                    A message from the founder.
                  </h2>
                  <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-amber-50/90">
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
                </div>
                <div className="border-t border-[#E8C27A]/20 pt-5">
                  <div className="font-display text-sm font-semibold text-[#F3D38C]">
                    Founder, XD CAPITAL
                  </div>
                </div>
              </div>
            </Scroll3DSlide>
          </div>
        </div>
      </section>

      {/* Section 7: Closing Statement */}
      <section className="relative overflow-hidden border-t border-[#E8C27A]/15 xd-waitlist-gradient py-16 md:py-22 text-white">
        <ArchitecturalGridOverlay />
        <div className="relative mx-auto max-w-[920px] px-6 md:px-10 text-center space-y-6">
          <Scroll3DSlide>
            <h2
              className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Institutions are built on principles. Legacies are built over
              time.
            </h2>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => onNavigate('private-access')}
                className="inline-flex items-center gap-2 rounded-full bg-[#F3D38C] px-7 py-3 text-sm font-semibold text-[#08150D] transition-colors hover:bg-[#FAF0D2] cursor-pointer"
              >
                <span>Connect With XD CAPITAL</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Scroll3DSlide>
        </div>
      </section>
    </div>
  );
}

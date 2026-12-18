import { ArrowRight } from 'lucide-react';
import { INSTITUTIONAL_VALUES, WHY_XD_FRAMEWORK } from '../utils/finance';
import type { PageId } from '../utils/navigation';
import { Scroll3DSlide } from '../components/Scroll3DSlide';
import {
  ArchitecturalGridOverlay,
  CelestialSkylineSpaceBackdrop,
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
      <section className="relative overflow-hidden ambrose-hero-backdrop py-16 md:py-24 text-[#09090B]">
        <CelestialSkylineSpaceBackdrop className="opacity-70" />
        <ArchitecturalGridOverlay />
        <FloatingCrystalStar
          variant="gold"
          size={116}
          className="hidden md:block absolute top-12 right-16 opacity-80"
        />
        <div className="relative mx-auto max-w-[1160px] px-6 md:px-10">
          <Scroll3DSlide direction="left">
            <div className="max-w-3xl space-y-5">
              <div className="text-xs font-semibold tracking-wide text-[#9A6F18]">
                About XD CAPITAL · Origin: India
              </div>
              <h2
                className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-black leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Trust is not claimed. It is demonstrated.
              </h2>
              <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#3F3F46] max-w-2xl">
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
      <section className="relative overflow-hidden border-t border-black/10 xd-strategies-gradient py-16 md:py-22 text-[#09090B]">
        <ArchitecturalGridOverlay />
        <div className="relative mx-auto max-w-[1160px] px-6 md:px-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          <Scroll3DSlide direction="left">
            <div className="xd-card-3d xd-liquid-glass h-full rounded-3xl p-8 sm:p-10 space-y-4">
              <div className="text-xs font-semibold text-[#9A6F18]">Our Story</div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-black">
                An institution built on conviction.
              </h2>
              <p className="text-sm leading-relaxed text-[#3F3F46]">
                XD CAPITAL was conceived with a simple ambition: to build an
                investment institution defined by its principles rather than its
                promises.
              </p>
              <p className="text-sm leading-relaxed text-[#3F3F46]">
                Our vision extends beyond managing capital. We aspire to create
                an enduring financial institution built on intellectual
                independence, responsible decision-making, and uncompromising
                integrity.
              </p>
              <p className="text-sm leading-relaxed text-[#3F3F46]">
                We recognize that institutional credibility is earned over time
                through consistency, accountability, and the quality of
                decisions.
              </p>
            </div>
          </Scroll3DSlide>

          <Scroll3DSlide direction="right">
            <div className="xd-card-3d xd-liquid-glass h-full rounded-3xl p-8 sm:p-10 space-y-4">
              <div className="text-xs font-semibold text-[#9A6F18]">Our Vision</div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-black">
                Building for the long term.
              </h2>
              <p className="text-sm leading-relaxed text-[#3F3F46]">
                Our vision is to develop an investment institution recognized
                for its independent thinking, disciplined approach to capital,
                and commitment to responsible financial practices.
              </p>
              <p className="text-sm leading-relaxed text-[#3F3F46]">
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
      <section className="relative overflow-hidden border-t border-black/10 xd-markets-gradient py-16 md:py-22 text-[#09090B]">
        <ArchitecturalGridOverlay />
        <FloatingGlassCoin
          size={88}
          className="hidden lg:block absolute top-14 right-14 opacity-70"
        />
        <div className="relative mx-auto max-w-[1160px] px-6 md:px-10">
          <Scroll3DSlide>
            <div className="space-y-2 mb-10">
              <div className="text-xs font-semibold text-[#9A6F18]">
                Our Values
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-black">
                Five principles guiding institutional conduct.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {INSTITUTIONAL_VALUES.map((val, idx) => (
                <article
                  key={val.title}
                  className="xd-card-3d xd-liquid-glass rounded-2xl p-6 space-y-2.5"
                >
                  <div className="font-mono-data text-xs font-semibold text-[#9A6F18]">
                    0{idx + 1}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-black">
                    {val.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#3F3F46]">
                    {val.description}
                  </p>
                </article>
              ))}
            </div>
          </Scroll3DSlide>
        </div>
      </section>

      {/* Sections 5 & 6: Why XD CAPITAL? + Founder's Message */}
      <section className="relative overflow-hidden border-t border-black/10 bg-gradient-to-b from-[#FFFFFF] via-[#FAFAFA] to-[#F5F5F7] py-16 md:py-24 text-[#09090B]">
        <ArchitecturalGridOverlay />
        <OrbitalRingAccent className="hidden lg:block absolute -right-10 bottom-12 opacity-55" />
        <div className="relative mx-auto max-w-[1160px] px-6 md:px-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Scroll3DSlide direction="left">
              <div className="xd-card-3d xd-liquid-glass rounded-3xl p-8 sm:p-10 space-y-5">
                <div className="text-xs font-semibold text-[#9A6F18]">
                  Why XD CAPITAL?
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-black">
                  Confidence should have a foundation.
                </h2>
                <p className="text-sm leading-relaxed text-[#3F3F46]">
                  Trust in an investment institution should be supported by its
                  operating principles, governance, transparency, and
                  accountability. Our intended institutional framework is built
                  around:
                </p>
                <ul className="space-y-3 pt-1 text-sm text-[#27272A]">
                  {WHY_XD_FRAMEWORK.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[#B8862D] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="pt-2 text-xs text-[#52525B]">
                  These are the standards we aim to uphold as XD CAPITAL
                  develops.
                </p>
              </div>
            </Scroll3DSlide>
          </div>

          <div className="lg:col-span-6">
            <Scroll3DSlide direction="right">
              <div className="xd-card-3d xd-liquid-glass-gold h-full rounded-3xl p-8 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="text-xs font-semibold text-[#9A6F18]">
                    A Message from the Founder
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-black">
                    A message from the founder.
                  </h2>
                  <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#3F3F46]">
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
                <div className="border-t border-black/10 pt-5">
                  <div className="font-display text-sm font-semibold text-[#9A6F18]">
                    Founder, XD CAPITAL
                  </div>
                </div>
              </div>
            </Scroll3DSlide>
          </div>
        </div>
      </section>

      {/* Section 7: Closing Statement */}
      <section className="relative overflow-hidden border-t border-black/10 xd-waitlist-gradient py-16 md:py-22 text-[#09090B]">
        <ArchitecturalGridOverlay />
        <div className="relative mx-auto max-w-[920px] px-6 md:px-10 text-center space-y-6">
          <Scroll3DSlide>
            <h2
              className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-black"
              style={{ textWrap: 'balance' }}
            >
              Institutions are built on principles. Legacies are built over
              time.
            </h2>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 rounded-full bg-black px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(0,0,0,0.3)] transition-colors hover:bg-[#27272A] cursor-pointer"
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

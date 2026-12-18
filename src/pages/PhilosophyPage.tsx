import { ArrowRight } from 'lucide-react';
import { PHILOSOPHY_PRINCIPLES } from '../utils/finance';
import type { PageId } from '../utils/navigation';
import { Scroll3DSlide } from '../components/Scroll3DSlide';
import {
  ArchitecturalGridOverlay,
  FloatingCrystalStar,
  FloatingGlassCoin,
  OrbitalRingAccent,
} from '../components/Atmospheric3DAccents';

interface PhilosophyPageProps {
  onNavigate: (page: PageId) => void;
}

export function PhilosophyPage({ onNavigate }: PhilosophyPageProps) {
  return (
    <div>
      {/* Section 1: Hero */}
      <section className="relative overflow-hidden ambrose-hero-backdrop py-16 md:py-24 text-white">
        <ArchitecturalGridOverlay />
        <FloatingCrystalStar
          variant="gold"
          size={122}
          className="hidden md:block absolute top-12 right-14 opacity-75"
        />
        <img
          src="/assets/aistudio/Gemini_Generated_Image__1__b5f2a171.png"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.14] mix-blend-screen [mask-image:radial-gradient(ellipse_75%_68%_at_70%_40%,black_15%,transparent_80%)]"
        />
        <div className="relative mx-auto max-w-[1160px] px-6 md:px-10">
          <Scroll3DSlide direction="left">
            <div className="max-w-3xl space-y-5 xd-stagger-3d">
              <div className="text-xs font-medium tracking-wide text-[#E8C27A]">
                XD CAPITAL · Our Philosophy
              </div>
              <h1
                className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Wealth is a consequence. Discipline is the foundation.
              </h1>
              <div className="space-y-3 text-sm sm:text-base leading-relaxed text-emerald-50/90 max-w-2xl">
                <p>
                  Financial markets are constantly changing. Principles should
                  not.
                </p>
                <p>
                  Our philosophy is built around a simple belief: successful
                  capital management requires more than identifying
                  opportunities. It requires understanding uncertainty, managing
                  risk, and maintaining conviction through changing market
                  conditions.
                </p>
              </div>
            </div>
          </Scroll3DSlide>
        </div>
      </section>

      {/* Section 2 & 3: Foundation + Four Investment Principles */}
      <section className="relative overflow-hidden border-t border-[#E8C27A]/15 xd-strategies-gradient py-16 md:py-24 text-white">
        <ArchitecturalGridOverlay />
        <FloatingGlassCoin
          size={94}
          className="hidden lg:block absolute top-20 right-16 opacity-65"
        />
        <div className="relative mx-auto max-w-[1160px] px-6 md:px-10 space-y-16">
          <Scroll3DSlide direction="right">
            <div className="xd-card-3d rounded-3xl border border-[#E8C27A]/20 bg-[#132519]/75 p-8 sm:p-11 backdrop-blur-md max-w-4xl space-y-4">
              <div className="text-xs font-medium text-[#E8C27A]">
                The Foundation of Our Philosophy
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Principles before opportunities.
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-emerald-50/85">
                Every investment decision carries responsibility. We believe
                that decisions involving capital should be supported by
                research, thoughtful evaluation, defined objectives, and an
                understanding of potential risks.
              </p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-emerald-50/85">
                Our approach places importance on the process behind decisions
                rather than the attraction of individual opportunities.
              </p>
            </div>
          </Scroll3DSlide>

          <Scroll3DSlide direction="left">
            <div className="space-y-6">
              <div className="text-xs font-medium text-[#6EE7B7]">
                Four Investment Principles
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {PHILOSOPHY_PRINCIPLES.map((item) => (
                  <article
                    key={item.num}
                    className="xd-card-3d rounded-3xl border border-[#E8C27A]/20 bg-gradient-to-br from-[#193020]/70 via-[#102016]/75 to-transparent p-7 sm:p-8 backdrop-blur-md hover:border-[#E8C27A]/50"
                  >
                    <div className="font-mono-data text-xs font-semibold text-[#E8C27A]">
                      {item.num}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-emerald-50/80">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </Scroll3DSlide>
        </div>
      </section>

      {/* Section 4 & 5: Approach to Capital + Perspective on Risk */}
      <section className="relative overflow-hidden border-t border-[#E8C27A]/15 xd-markets-gradient py-16 md:py-24 text-white">
        <ArchitecturalGridOverlay />
        <div className="relative mx-auto max-w-[1160px] px-6 md:px-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          <Scroll3DSlide direction="left">
            <div className="xd-card-3d h-full rounded-3xl border border-emerald-300/20 bg-[#122419]/75 p-8 sm:p-10 space-y-4">
              <div className="text-xs font-medium text-[#6EE7B7]">
                Our Approach to Capital
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Capital is a responsibility.
              </h2>
              <p className="text-sm leading-relaxed text-emerald-50/85">
                Capital should be allocated with purpose, managed with
                discipline, and evaluated with an understanding of both
                opportunity and risk.
              </p>
              <p className="text-sm leading-relaxed text-emerald-50/85">
                We believe investment decisions should be guided by clearly
                defined objectives, appropriate research, and responsible
                decision-making processes.
              </p>
            </div>
          </Scroll3DSlide>

          <Scroll3DSlide direction="right">
            <div className="xd-card-3d h-full rounded-3xl border border-[#E8C27A]/25 bg-gradient-to-br from-[#2B3721]/75 via-[#182414]/85 to-[#0D170E]/95 p-8 sm:p-10 space-y-4">
              <div className="text-xs font-medium text-[#E8C27A]">
                Our Perspective on Risk
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Understanding risk is part of understanding opportunity.
              </h2>
              <p className="text-sm leading-relaxed text-amber-50/85">
                Financial markets involve uncertainty. No investment strategy
                can eliminate risk or guarantee positive outcomes.
              </p>
              <p className="text-sm leading-relaxed text-amber-50/85">
                We believe responsible investment management requires
                identifying, assessing, and monitoring risks within the context
                of the relevant investment objectives and mandates.
              </p>
            </div>
          </Scroll3DSlide>
        </div>
      </section>

      {/* Section 6: Closing Statement */}
      <section className="relative overflow-hidden border-t border-[#E8C27A]/15 xd-waitlist-gradient py-16 md:py-22 text-white">
        <ArchitecturalGridOverlay />
        <OrbitalRingAccent className="hidden lg:block absolute -left-12 bottom-6 opacity-50" />
        <div className="relative mx-auto max-w-[880px] px-6 md:px-10 text-center space-y-6">
          <Scroll3DSlide>
            <h2
              className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              The objective is not to participate in every opportunity. It is to
              recognize the right opportunities.
            </h2>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => onNavigate('what-we-do')}
                className="inline-flex items-center gap-2 rounded-full bg-[#F3D38C] px-7 py-3 text-sm font-semibold text-[#08150D] transition-colors hover:bg-[#FAF0D2] cursor-pointer"
              >
                <span>Explore What We Do</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Scroll3DSlide>
        </div>
      </section>
    </div>
  );
}

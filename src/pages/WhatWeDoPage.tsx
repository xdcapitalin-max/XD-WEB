import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BUSINESS_DISCIPLINES,
  filterDisciplines,
  type BusinessCategory,
} from '../utils/finance';
import type { PageId } from '../utils/navigation';
import { GlobalMarkets3DCanvas } from '../components/GlobalMarkets3DCanvas';
import { Scroll3DSlide } from '../components/Scroll3DSlide';
import {
  ArchitecturalGridOverlay,
  CelestialSkylineSpaceBackdrop,
  FloatingCrystalStar,
  FloatingGlassCoin,
} from '../components/Atmospheric3DAccents';

interface WhatWeDoPageProps {
  onNavigate: (page: PageId) => void;
}

const FILTER_OPTIONS: BusinessCategory[] = [
  'All',
  'Asset Management',
  'Fund Management',
  'Investment Banking',
  'Proprietary Investments',
];

export function WhatWeDoPage({ onNavigate }: WhatWeDoPageProps) {
  const [selectedDiscipline, setSelectedDiscipline] =
    useState<BusinessCategory>('All');

  const visibleDisciplines = filterDisciplines(
    BUSINESS_DISCIPLINES,
    selectedDiscipline
  );

  return (
    <div>
      {/* Section 1: Hero + Interactive 3D Global Institutional Network */}
      <section className="relative overflow-hidden ambrose-hero-backdrop py-14 md:py-20 text-[#09090B]">
        <CelestialSkylineSpaceBackdrop className="opacity-60" />
        <ArchitecturalGridOverlay />
        <FloatingCrystalStar
          variant="emerald"
          size={108}
          className="hidden lg:block absolute top-10 right-14 opacity-75"
        />
        <div className="relative mx-auto max-w-[1220px] px-6 md:px-10 space-y-8">
          <Scroll3DSlide direction="left">
            <div className="space-y-6">
              <div className="max-w-3xl space-y-4">
                <div className="text-xs font-semibold tracking-wide text-[#9A6F18]">
                  XD CAPITAL · What We Do
                </div>
                <h2
                  className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-black leading-[1.08]"
                  style={{ textWrap: 'balance' }}
                >
                  An integrated perspective on capital.
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#3F3F46]">
                  XD CAPITAL is envisioned as an investment house operating
                  across multiple dimensions of financial markets, investment
                  management, and strategic capital allocation.
                </p>
              </div>

              {/* Filter by Intended Discipline */}
              <div
                role="group"
                aria-label="Filter intended business disciplines"
                className="xd-liquid-glass-inset inline-flex flex-wrap items-center gap-1 rounded-xl p-1"
              >
                {FILTER_OPTIONS.map((option) => {
                  const active = selectedDiscipline === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSelectedDiscipline(option)}
                      aria-pressed={active}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-black text-white'
                          : 'text-[#3F3F46] hover:text-black hover:bg-black/5'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          </Scroll3DSlide>

          <Scroll3DSlide direction="right">
            <GlobalMarkets3DCanvas category={selectedDiscipline} />
          </Scroll3DSlide>

          <p className="text-xs text-[#52525B] max-w-3xl">
            Regulatory Notice: The disciplines outlined below communicate
            XD CAPITAL&apos;s intended areas of institutional focus and are
            not a representation of currently authorized financial services
            unless confirmed operational and legally licensed.
          </p>
        </div>
      </section>

      {/* Sections 2–5: Four Business Disciplines */}
      <section className="relative overflow-hidden border-t border-black/10 xd-markets-gradient py-16 md:py-24 text-[#09090B]">
        <ArchitecturalGridOverlay />
        <FloatingGlassCoin
          size={94}
          className="hidden lg:block absolute top-16 right-12 opacity-70"
        />
        <div className="relative mx-auto max-w-[1220px] px-6 md:px-10 space-y-8">
          {visibleDisciplines.map((item, idx) => (
            <Scroll3DSlide
              key={item.id}
              direction={idx % 2 === 0 ? 'left' : 'right'}
            >
              <article className="xd-card-3d xd-liquid-glass rounded-3xl p-7 sm:p-10">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="font-mono-data text-xs font-semibold text-[#9A6F18]">
                      0{idx + 1} · Intended Discipline
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-black">
                      {item.title}
                    </h2>
                    <div className="text-sm font-medium text-[#27272A]">
                      {item.subheading}
                    </div>
                    <div className="space-y-3 pt-1 text-sm leading-relaxed text-[#3F3F46]">
                      {item.bodyParagraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 xd-liquid-glass-inset rounded-2xl p-6 space-y-4">
                    <div className="text-xs font-semibold text-[#9A6F18]">
                      Areas of Focus
                    </div>
                    <ul className="space-y-2.5 text-sm text-[#27272A]">
                      {item.areasOfFocus.map((area) => (
                        <li
                          key={area}
                          className="flex items-center gap-3 border-b border-black/10 pb-2 last:border-b-0 last:pb-0"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#B8862D] shrink-0"
                          />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Scroll3DSlide>
          ))}
        </div>
      </section>

      {/* Section 6: Our Integrated Approach */}
      <section className="relative overflow-hidden border-t border-black/10 xd-waitlist-gradient py-16 md:py-22 text-[#09090B]">
        <ArchitecturalGridOverlay />
        <div className="relative mx-auto max-w-[920px] px-6 md:px-10 text-center space-y-5">
          <Scroll3DSlide>
            <div className="text-xs font-semibold text-[#9A6F18]">
              Our Integrated Approach
            </div>
            <h2
              className="mt-2 font-display text-2xl sm:text-4xl font-semibold tracking-tight text-black"
              style={{ textWrap: 'balance' }}
            >
              Different disciplines. One investment philosophy.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm sm:text-[15px] leading-relaxed text-[#3F3F46]">
              Each business area represents a different dimension of capital
              management and financial markets. What connects them is a
              consistent emphasis on research, independent thinking, responsible
              decision-making, and long-term perspective.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 rounded-full bg-black px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(0,0,0,0.3)] transition-colors hover:bg-[#27272A] cursor-pointer"
              >
                <span>Learn About XD CAPITAL</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Scroll3DSlide>
        </div>
      </section>
    </div>
  );
}

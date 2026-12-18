import { useState } from 'react';
import type { PageId } from '../utils/navigation';
import { Scroll3DSlide } from './Scroll3DSlide';
import {
  ShowcaseChevron3DCanvas,
  type ShowcaseSceneMode,
} from './ShowcaseChevron3DCanvas';
import { XdCapitalLogo } from './XdCapitalLogo';

interface ArchitecturalShowcaseFrameProps {
  onNavigate: (page: PageId) => void;
}

const SCENE_SWITCHES: Array<{ id: ShowcaseSceneMode; label: string }> = [
  { id: 'vault', label: '01 · Conviction' },
  { id: 'rings', label: '02 · Discipline' },
  { id: 'monolith', label: '03 · Perspective' },
];

export function ArchitecturalShowcaseFrame({
  onNavigate,
}: ArchitecturalShowcaseFrameProps) {
  const [sceneMode, setSceneMode] = useState<ShowcaseSceneMode>('vault');

  return (
    <section
      id="home-showcase"
      aria-labelledby="home-intro-heading"
      className="relative overflow-hidden py-14 md:py-20 xd-vision-stage"
    >
      {/* Hidden SVG normalized chevron clip path */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id="xdChevronMask" clipPathUnits="objectBoundingBox">
            <path d="M 0.28,0 L 0.57,0 L 0.77,0.34 C 0.80,0.40 0.80,0.49 0.76,0.56 L 0.45,1 L 0.25,1 C 0.29,0.92 0.34,0.82 0.37,0.75 C 0.40,0.68 0.38,0.61 0.34,0.56 L 0.47,0.43 C 0.50,0.40 0.50,0.36 0.47,0.32 L 0.28,0 Z" />
          </clipPath>
          <clipPath id="xdTopNotchMask" clipPathUnits="objectBoundingBox">
            <path d="M 0.71,0 L 0.84,0 L 0.79,0.08 C 0.78,0.10 0.76,0.10 0.75,0.08 L 0.71,0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Outer diagonal 3D architectural backdrop facets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -left-24 top-0 h-full w-[58%] origin-top-left bg-gradient-to-br from-[#0F4428] via-[#092917] to-[#04120B]"
          style={{ clipPath: 'polygon(0 0, 74% 0, 32% 100%, 0% 100%)' }}
        />
        <div
          className="absolute right-0 top-0 h-full w-[62%] bg-gradient-to-tl from-[#124529] via-[#0C2D1B] to-[#05150D]"
          style={{ clipPath: 'polygon(58% 0, 100% 0, 100% 100%, 18% 100%)' }}
        />
        <div
          className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-[#E8C27A]/16 via-[#D9E5D2]/10 to-transparent"
          style={{
            clipPath:
              'polygon(16% 0, 86% 0, 56% 52%, 82% 100%, 24% 100%, 48% 52%)',
          }}
        />
      </div>

      {/* Centered Elevated Presentation Frame */}
      <div className="relative mx-auto max-w-[1220px] px-5 md:px-10">
        <Scroll3DSlide>
          <div className="relative overflow-hidden rounded-sm border border-[#E8C27A]/30 bg-gradient-to-br from-[#F3F6EE] via-[#E5EDE0] to-[#D1DEC9] shadow-[0_42px_95px_-18px_rgba(2,14,7,0.84)] min-h-[540px] md:min-h-[610px]">
            {/* Desktop Chevron 3D Portal */}
            <div
              className="hidden md:block absolute inset-0"
              style={{ clipPath: 'url(#xdChevronMask)' }}
            >
              <div className="relative h-full w-full bg-gradient-to-br from-[#0F3922] via-[#082113] to-[#041009]">
                <img
                  src="/assets/aistudio/Gemini_Generated_Image__1__b5f2a171.png"
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-20 mix-blend-screen"
                />
                <div className="relative h-full w-full pl-[22%]">
                  <ShowcaseChevron3DCanvas mode={sceneMode} />
                </div>
              </div>
            </div>

            {/* Subtle top chevron accent sliver */}
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute inset-0 bg-gradient-to-b from-[#B89042] to-[#124529]"
              style={{ clipPath: 'url(#xdTopNotchMask)' }}
            />

            {/* Foreground Layout Grid (no z-index isolation so mix-blend-multiply blends cleanly) */}
            <div className="relative flex min-h-[540px] md:min-h-[610px] flex-col justify-between p-7 sm:p-10 md:p-14 pointer-events-none">
              {/* Top Row */}
              <div className="flex items-center justify-between">
                <div className="pointer-events-auto">
                  <XdCapitalLogo variant="dark" size="sm" />
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('what-we-do')}
                  aria-label="Explore What We Do"
                  className="pointer-events-auto hidden md:flex flex-col gap-1.5 p-2 text-[#1D3E2B] hover:text-[#0B2214] transition-colors cursor-pointer"
                >
                  <span className="block h-[1.5px] w-6 bg-current" />
                  <span className="block h-[1.5px] w-6 bg-current" />
                  <span className="block h-[1.5px] w-4 self-end bg-current" />
                </button>
              </div>

              {/* Section 2: Introduction Copy */}
              <div className="my-6 max-w-[385px] space-y-4 pointer-events-auto">
                <h2
                  id="home-intro-heading"
                  className="font-display tracking-tight leading-[1.14] text-2xl sm:text-[32px] font-semibold text-[#0A1F13]"
                  style={{ textWrap: 'balance' }}
                >
                  An independent perspective on capital.
                </h2>

                <div className="space-y-3 text-[13px] leading-relaxed text-[#2F4B3B] max-w-[335px]">
                  <p>
                    Financial markets are constantly evolving. Opportunities
                    emerge, industries transform, and economic conditions shift.
                  </p>
                  <p>
                    Navigating this environment requires more than
                    participation. It requires research, independent thinking,
                    disciplined decision-making, and an understanding of risk.
                  </p>
                  <p>
                    XD CAPITAL is built around these principles, with an ambition
                    to develop a sophisticated investment institution focused on
                    responsible capital allocation and enduring value.
                  </p>
                </div>
              </div>

              {/* Mobile 3D Stage */}
              <div className="md:hidden relative h-[250px] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F3922] via-[#082113] to-[#041009] pointer-events-auto mb-6">
                <ShowcaseChevron3DCanvas mode={sceneMode} />
              </div>

              {/* Bottom Row */}
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between pointer-events-auto">
                <div
                  role="group"
                  aria-label="Inspect 3D perspective principles"
                  className="flex flex-col gap-2.5"
                >
                  {SCENE_SWITCHES.map((item) => {
                    const active = sceneMode === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSceneMode(item.id)}
                        aria-pressed={active}
                        className={`group flex items-center gap-3 text-left text-xs font-semibold tracking-[0.04em] transition-colors cursor-pointer ${
                          active
                            ? 'text-[#0B2214]'
                            : 'text-[#557161] hover:text-[#0B2214]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`block h-[1px] transition-all duration-200 ${
                            active
                              ? 'w-6 bg-[#14532D]'
                              : 'w-3 bg-[#7D9687] group-hover:w-5'
                          }`}
                        />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col items-start sm:items-end gap-3">
                  <div className="flex flex-col sm:items-end gap-1.5 text-xs font-semibold text-[#2E4D3C]">
                    <button
                      type="button"
                      onClick={() => onNavigate('philosophy')}
                      className="hover:text-[#0B2214] transition-colors cursor-pointer"
                    >
                      Our Philosophy
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('what-we-do')}
                      className="hover:text-[#0B2214] transition-colors cursor-pointer"
                    >
                      What We Do
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('private-access')}
                      className="hover:text-[#0B2214] transition-colors cursor-pointer"
                    >
                      Private Access
                    </button>
                  </div>
                  <div className="text-[11px] text-[#557161]">
                    XD CAPITAL · Origin: India
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Scroll3DSlide>
      </div>
    </section>
  );
}

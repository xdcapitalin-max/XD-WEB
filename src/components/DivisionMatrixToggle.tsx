import { useState } from 'react';
import { BUSINESS_DIVISIONS } from '../utils/finance';
import { ToggleSwitch } from './ToggleSwitch';

const TILE_GLYPHS = [
  '₹', '$', '€', '£', '¥', '◆', 'xd', '₹', '€',
  '$', '◆', 'xd', '£', '₹', '$', '¥', '◆', '€',
  'xd', '£', '$', '₹', '€', '◆', '$', '¥', 'xd',
];

/**
 * Interactive 2-mode division showcase re-themed to rose-copper, plum-mauve & lavender-slate.
 */
export function DivisionMatrixToggle() {
  const [isInvestmentMode, setIsInvestmentMode] = useState(false);
  const activeDivision = BUSINESS_DIVISIONS[isInvestmentMode ? 1 : 0];

  return (
    <section className="relative overflow-hidden bg-[#050406] px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <h2
          className="xd-display-sheen max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          Two divisions. One disciplined framework.
        </h2>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={() => setIsInvestmentMode(false)}
            className={`text-sm font-semibold transition-colors cursor-pointer sm:text-base ${
              !isInvestmentMode ? 'text-[#F7F4F6]' : 'text-[#7B7382] hover:text-[#A69EAB]'
            }`}
          >
            Proprietary Trading
          </button>

          <ToggleSwitch
            checked={isInvestmentMode}
            onChange={setIsInvestmentMode}
            label="Switch between Proprietary Trading and Investment Management"
            accent={isInvestmentMode ? 'gold' : 'orange'}
          />

          <button
            type="button"
            onClick={() => setIsInvestmentMode(true)}
            className={`text-sm font-semibold transition-colors cursor-pointer sm:text-base ${
              isInvestmentMode ? 'text-[#F7F4F6]' : 'text-[#7B7382] hover:text-[#A69EAB]'
            }`}
          >
            Investment Management
          </button>
        </div>

        {/* Angled 3D matrix grid */}
        <div
          className="mt-14 w-full max-w-3xl"
          style={{ perspective: '1000px' }}
        >
          <div
            className="mx-auto grid grid-cols-9 gap-2 sm:gap-3.5 transition-transform duration-500"
            style={{
              transform: `rotateX(26deg) rotateZ(${isInvestmentMode ? '4deg' : '-4deg'})`,
            }}
          >
            {TILE_GLYPHS.map((glyph, idx) => {
              const highlighted = isInvestmentMode
                ? idx % 3 === 1 || idx % 5 === 0
                : idx % 2 === 0;
              return (
                <div
                  key={`${glyph}-${idx}`}
                  className={`flex aspect-square items-center justify-center rounded-full border text-xs font-semibold transition-all duration-500 sm:text-sm ${
                    highlighted
                      ? isInvestmentMode
                        ? 'border-[#A6AAC6]/70 bg-gradient-to-br from-[#A6AAC6]/28 to-[#171622] text-[#EBEDF7] shadow-[0_0_24px_rgba(166,170,198,0.28)]'
                        : 'border-[#C88A7E]/75 bg-gradient-to-br from-[#C88A7E]/32 to-[#211418] text-[#F7E5E1] shadow-[0_0_24px_rgba(200,138,126,0.3)]'
                      : 'border-white/[0.08] bg-[#120E14] text-[#5B5362]'
                  }`}
                >
                  {glyph}
                </div>
              );
            })}
          </div>
        </div>

        {/* Concise division detail strip */}
        <div className="mt-14 grid w-full max-w-4xl gap-5 text-left sm:grid-cols-2">
          {BUSINESS_DIVISIONS.map((div) => {
            const active = div.id === activeDivision.id;
            return (
              <button
                key={div.id}
                type="button"
                onClick={() => setIsInvestmentMode(div.id === 'investment')}
                className={`xd-bento-card rounded-2xl p-6 text-left cursor-pointer transition-all duration-300 ${
                  active
                    ? div.id === 'investment'
                      ? 'border-[#A6AAC6]/55 bg-white/[0.04]'
                      : 'border-[#C88A7E]/55 bg-white/[0.04]'
                    : 'opacity-65 hover:opacity-95'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#C88A7E]">{div.number}.</span>
                  <span className="text-xs text-[#7B7382]">
                    {div.id === 'proprietary' ? 'Firm Capital' : 'Planned Capability'}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-semibold text-[#F7F4F6]">{div.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A69EAB]">{div.shortDesc}</p>
                <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#7B7382]">
                  {div.pillars.map((pillar, i) => (
                    <span key={pillar}>
                      {pillar}
                      {i < div.pillars.length - 1 && (
                        <span aria-hidden="true" className="ml-3 text-white/20">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

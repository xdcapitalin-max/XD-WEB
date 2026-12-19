import { ABOUT_PARAGRAPHS, BRAND_IDENTITY } from '../utils/finance';
import { XdCapitalLogo } from './XdCapitalLogo';

export function AboutXdSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 relative overflow-hidden bg-[#050505] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6B1A]/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[20%] h-[380px] w-[520px] max-w-full rounded-full blur-3xl opacity-35"
        style={{
          background:
            'radial-gradient(ellipse, rgba(255,107,26,0.28) 0%, rgba(160,58,12,0.08) 52%, transparent 76%)',
        }}
      />

      <div className="relative mx-auto max-w-[1160px] px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.28fr_1fr] lg:items-start lg:gap-14">
          {/* Left Narrative Column */}
          <div>
            <div className="xd-eyebrow mb-4 inline-flex items-center">
              About XD CAPITAL · {BRAND_IDENTITY.status}
            </div>
            <h2 className="xd-headline-sheen font-display text-[clamp(2.15rem,4.6vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.035em] [text-wrap:balance]">
              Introducing XD CAPITAL.
            </h2>
            <p className="mt-3 font-display text-lg sm:text-xl font-medium text-[#FF944D]">
              An Emerging Financial Venture.
            </p>

            <div className="mt-8 space-y-4 text-sm sm:text-[15px] leading-[1.7] text-[#C4C4CC] max-w-[65ch]">
              {ABOUT_PARAGRAPHS.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right Obsidian Institutional Profile Dossier */}
          <div className="xd-obsidian-card rounded-2xl p-6 sm:p-8 lg:mt-4">
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
              <XdCapitalLogo
                variant="light"
                size="sm"
                className="!h-7 w-auto"
              />
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#FF944D] whitespace-nowrap">
                {BRAND_IDENTITY.status}
              </span>
            </div>

            <dl className="mt-5 divide-y divide-white/[0.07] text-sm">
              <div className="py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                  Company
                </dt>
                <dd className="mt-1.5 font-display text-base font-semibold text-white">
                  {BRAND_IDENTITY.company}
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                  Business Divisions
                </dt>
                <dd className="mt-2 space-y-1.5 text-sm text-[#E4E4E7]">
                  {BRAND_IDENTITY.divisions.map((div) => (
                    <div key={div} className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 shrink-0 rounded-full bg-[#FF8A3D]"
                      />
                      <span>{div}</span>
                    </div>
                  ))}
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                  Target Audience
                </dt>
                <dd className="mt-1.5 text-sm text-[#E4E4E7]">
                  {BRAND_IDENTITY.targetAudience.join(' · ')}
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                  Current Status
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[#FFB37A]">
                  {BRAND_IDENTITY.status}
                </dd>
              </div>

              <div className="pt-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                  Brand Philosophy
                </dt>
                <dd className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#D4D4D8]">
                  {BRAND_IDENTITY.brandPhilosophy.map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 shrink-0 rounded-full bg-white/40"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Mail } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { XdCapitalLogo } from './components/XdCapitalLogo';
import { HeroSymbols3DCanvas } from './components/HeroSymbols3DCanvas';
import { StandardsSplitSection } from './components/StandardsSplitSection';
import { CapitalUniverseSection } from './components/CapitalUniverseSection';
import { InvestmentApproachSection } from './components/InvestmentApproachSection';
import { InstitutionalConsoleSection } from './components/InstitutionalConsoleSection';
import { AboutXdSection } from './components/AboutXdSection';
import {
  BRAND_IDENTITY,
  CONTACT_EMAIL,
  buildContactMailto,
} from './utils/finance';
import {
  getHashForPage,
  resolvePageFromHash,
  type PageId,
} from './utils/navigation';

const SECTION_ORDER: PageId[] = [
  'home',
  'philosophy',
  'capabilities',
  'approach',
  'intelligence',
  'about',
  'contact',
];

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined'
      ? resolvePageFromHash(window.location.hash)
      : 'home'
  );
  const [activeCapabilityIdx, setActiveCapabilityIdx] = useState(0);
  const [footerCopied, setFooterCopied] = useState(false);
  const programmaticScrollUntilRef = useRef<number>(0);

  const scrollToSection = useCallback(
    (page: PageId, behavior: ScrollBehavior = 'smooth') => {
      if (typeof window === 'undefined') return;
      programmaticScrollUntilRef.current = performance.now() + 850;
      if (page === 'home') {
        window.scrollTo({ top: 0, behavior });
        return;
      }
      const el = document.getElementById(page);
      if (el) {
        el.scrollIntoView({ behavior, block: 'start' });
      }
    },
    []
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const initialHash = window.location.hash;
    if (initialHash) {
      const target = resolvePageFromHash(initialHash);
      if (target !== 'home') {
        window.setTimeout(() => scrollToSection(target, 'auto'), 40);
      }
    }

    const handleHashChange = () => {
      const page = resolvePageFromHash(window.location.hash);
      setActivePage(page);
      scrollToSection(page, 'smooth');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [scrollToSection]);

  // Scroll-Spy so Navbar tracks the active section while scrolling
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let rafId = 0;

    const detectActiveSection = () => {
      rafId = 0;
      if (performance.now() < programmaticScrollUntilRef.current) return;

      const markerY = (window.innerHeight || 900) * 0.34;
      let current: PageId = 'home';

      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= markerY) {
          current = id;
        }
      }

      const bottomReached =
        window.scrollY + window.innerHeight >=
        (document.documentElement.scrollHeight || document.body.scrollHeight) - 80;
      if (bottomReached) {
        current = 'contact';
      }

      setActivePage((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(detectActiveSection);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleNavigate = (page: PageId) => {
    const targetHash = getHashForPage(page);
    setActivePage(page);
    if (typeof window !== 'undefined') {
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      scrollToSection(page, 'smooth');
    }
  };

  const handleCopyFooterEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setFooterCopied(true);
      window.setTimeout(() => setFooterCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setFooterCopied(true);
      window.setTimeout(() => setFooterCopied(false), 2400);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-[#F5F5F7]">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {/* SECTION 1 — HERO (Matches video 00:00–00:04) */}
        <section
          id="home"
          className="xd-hero-spotlight scroll-mt-20 relative overflow-hidden pt-14 sm:pt-20 pb-10 sm:pb-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[340px] w-[960px] max-w-full rounded-full opacity-65 blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse 60% 54% at 50% 0%, rgba(255,118,36,0.42) 0%, rgba(234,88,12,0.14) 48%, transparent 78%)',
            }}
          />

          <div className="relative z-10 mx-auto max-w-[920px] px-6 text-center md:px-10">
            <h1 className="xd-headline-sheen mx-auto max-w-3xl font-display text-[clamp(2.35rem,5.4vw,4.15rem)] font-semibold leading-[1.06] tracking-[-0.04em] [text-wrap:balance]">
              {BRAND_IDENTITY.heroHeadline}
            </h1>

            <p className="mt-4 font-display text-base sm:text-lg font-medium text-[#FF944D]">
              {BRAND_IDENTITY.heroSupporting}
            </p>

            <p className="mx-auto mt-4 max-w-xl text-sm sm:text-[15px] leading-relaxed text-[#A1A1AA]">
              {BRAND_IDENTITY.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => handleNavigate('about')}
                className="xd-amber-btn inline-flex items-center justify-center gap-2 rounded-md px-6 py-2.5 text-sm font-semibold whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
              >
                <span>Discover XD Capital</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('capabilities')}
                className="inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium text-[#D4D4D8] transition-colors hover:text-white hover:bg-white/[0.05] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
              >
                Explore Our Capabilities
              </button>
            </div>
          </div>

          {/* Lower Full-Width 3D Rotating Metallic Currency & Capital Symbols Stage */}
          <div className="relative mt-6 sm:mt-8 h-[270px] sm:h-[330px] lg:h-[370px] w-full">
            <div
              aria-hidden="true"
              className="xd-amber-slit xd-beam-breath pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[220px] sm:h-[265px] w-[180px] sm:w-[260px] blur-3xl opacity-80"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[150px] sm:h-[190px] w-[1.5px] bg-gradient-to-b from-transparent via-[#FFB37A]/55 to-transparent blur-[1px]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-[#050505] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-[#050505] to-transparent"
            />

            <HeroSymbols3DCanvas />
          </div>
        </section>

        {/* SECTION 2 — OUR PHILOSOPHY (Matches video 00:05–00:07) */}
        <StandardsSplitSection />

        {/* SECTION 3 — OUR CAPABILITIES (Matches video 00:08–00:11) */}
        <CapitalUniverseSection
          activeCapabilityIdx={activeCapabilityIdx}
          onSelectCapability={setActiveCapabilityIdx}
        />

        {/* SECTION 4 — OUR INVESTMENT APPROACH (4-Stage Connected Framework) */}
        <InvestmentApproachSection />

        {/* SECTION 5 — TECHNOLOGY & FINANCIAL INTELLIGENCE (Matches video 00:12–00:14) */}
        <InstitutionalConsoleSection />

        {/* SECTION 6 — ABOUT XD CAPITAL / FINAL PRESENTATION */}
        <AboutXdSection />
      </main>

      {/* CONTACT STRIP & 5-COLUMN DARK FOOTER (Matches video 00:15) */}
      <footer
        id="contact"
        className="scroll-mt-20 relative overflow-hidden border-t border-white/[0.07] bg-[#050505] text-[#A1A1AA]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-40 w-[860px] max-w-full rounded-full blur-3xl opacity-45"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(255,107,26,0.28) 0%, transparent 72%)',
          }}
        />

        <div className="relative mx-auto max-w-[1180px] px-6 md:px-10 pt-16 pb-12">
          {/* Direct Correspondence Band */}
          <div className="flex flex-col gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-7 md:flex-row md:items-center md:justify-between mb-16">
            <div>
              <div className="xd-eyebrow">Direct Correspondence</div>
              <p className="mt-2 font-display text-lg sm:text-xl font-semibold text-white">
                Connect with XD Capital.
              </p>
              <a
                href={buildContactMailto('XD CAPITAL — General Enquiry')}
                className="mt-1 inline-block text-sm text-[#FF944D] hover:text-[#FFD2AD] transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={buildContactMailto('XD CAPITAL — General Enquiry')}
                className="xd-amber-btn inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-xs font-semibold whitespace-nowrap"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email XD Capital</span>
              </a>
              <button
                type="button"
                onClick={handleCopyFooterEmail}
                aria-label="Copy XD Capital contact email address"
                className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-white hover:bg-white/[0.08] transition-colors cursor-pointer whitespace-nowrap"
              >
                {footerCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#FF944D]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 5-Column Dark Footer Grid Matching Video 00:15 */}
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
            <div className="space-y-3.5 max-w-xs">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('home');
                }}
                aria-label="XD CAPITAL Home"
                className="inline-flex items-center"
              >
                <XdCapitalLogo variant="light" size="sm" />
              </a>
              <p className="text-xs leading-relaxed text-[#9A9AA3]">
                {BRAND_IDENTITY.heroHeadline} {BRAND_IDENTITY.heroSupporting}
              </p>
              <p className="text-xs text-[#71717A]">
                Proprietary Trading &amp; Investment Management · Planning to Launch
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-white">Philosophy</h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#9A9AA3]">
                {[
                  'Research-led thinking',
                  'Disciplined execution',
                  'Risk awareness',
                ].map((label) => (
                  <li key={label}>
                    <a
                      href="#philosophy"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate('philosophy');
                      }}
                      className="transition-colors hover:text-white"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-white">Capabilities</h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#9A9AA3]">
                {[
                  'Proprietary Trading',
                  'Investment Management',
                  'Research and Strategy',
                ].map((label, idx) => (
                  <li key={label}>
                    <a
                      href="#capabilities"
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveCapabilityIdx(idx);
                        handleNavigate('capabilities');
                      }}
                      className="transition-colors hover:text-white"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-white">Approach</h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#9A9AA3]">
                {['Research', 'Evaluation', 'Execution', 'Review'].map((label) => (
                  <li key={label}>
                    <a
                      href="#approach"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate('approach');
                      }}
                      className="transition-colors hover:text-white"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-white">Contact</h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#9A9AA3]">
                <li>
                  <a
                    href={buildContactMailto('XD CAPITAL — General Enquiry')}
                    className="transition-colors hover:text-[#FF944D]"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>
                  <a
                    href="#intelligence"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate('intelligence');
                    }}
                    className="transition-colors hover:text-white"
                  >
                    Conceptual Platform
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate('about');
                    }}
                    className="transition-colors hover:text-white"
                  >
                    About XD Capital
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Informational & Regulatory Compliance Disclaimer */}
          <div className="mt-14 border-t border-white/[0.07] pt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <p className="max-w-3xl text-[11px] leading-relaxed text-[#71717A]">
              <strong className="font-medium text-[#D4D4D8]">
                Informational &amp; Regulatory Notice:
              </strong>{' '}
              XD Capital is an emerging financial venture currently planning to
              launch. Nothing on this website constitutes investment advice, a
              solicitation, or an offer of securities or financial services. XD
              Capital does not currently claim SEBI registration, manage client
              funds, or represent live investment performance, assets under
              management, or client relationships. Any regulated financial
              activity remains subject to applicable Indian laws,
              registrations, regulatory approvals, and authorisations.
            </p>
            <span className="text-xs text-[#71717A] whitespace-nowrap shrink-0">
              © 2026 XD CAPITAL. All rights reserved.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

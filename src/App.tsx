import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ScrollRocketCompanion } from './components/ScrollRocketCompanion';
import { XdCapitalLogo } from './components/XdCapitalLogo';
import { HomePage } from './pages/HomePage';
import { PhilosophyPage } from './pages/PhilosophyPage';
import { WhatWeDoPage } from './pages/WhatWeDoPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { BRAND_STATEMENTS } from './utils/finance';
import {
  PRIMARY_NAV_ITEMS,
  getHashForPage,
  resolvePageFromHash,
  type PageId,
} from './utils/navigation';

const SECTION_ORDER: PageId[] = [
  'home',
  'philosophy',
  'what-we-do',
  'about',
  'contact',
];

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined'
      ? resolvePageFromHash(window.location.hash)
      : 'home'
  );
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

  // Lightweight Scroll-Spy so Navbar & Footer track current chapter as user scrolls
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

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#09090B]">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      {/* Floating 3D XD CAPITAL Rocket on the right side ascending upward with scroll */}
      <ScrollRocketCompanion
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        <section id="home" className="scroll-mt-16">
          <HomePage onNavigate={handleNavigate} />
        </section>

        <section
          id="philosophy"
          className="scroll-mt-16 border-t border-black/10"
        >
          <PhilosophyPage onNavigate={handleNavigate} />
        </section>

        <section
          id="what-we-do"
          className="scroll-mt-16 border-t border-black/10"
        >
          <WhatWeDoPage onNavigate={handleNavigate} />
        </section>

        <section
          id="about"
          className="scroll-mt-16 border-t border-black/10"
        >
          <AboutPage onNavigate={handleNavigate} />
        </section>

        <section
          id="contact"
          className="scroll-mt-16 border-t border-black/10"
        >
          <ContactPage />
        </section>
      </main>

      <footer className="border-t border-black/10 bg-gradient-to-b from-[#FAFAFA] to-[#F3F4F6] py-12 text-sm text-[#3F3F46]">
        <div className="mx-auto max-w-[1220px] px-6 md:px-10 space-y-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            {/* Company Identity */}
            <div className="max-w-md space-y-3">
              <XdCapitalLogo variant="dark" size="sm" />
              <p className="text-sm font-medium text-black">
                {BRAND_STATEMENTS.coreMessage}
              </p>
              <p className="text-xs leading-relaxed text-[#52525B]">
                {BRAND_STATEMENTS.supportingStatement} · Geographical Origin:
                India
              </p>
            </div>

            {/* Navigation Links */}
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-medium text-[#3F3F46]"
            >
              {PRIMARY_NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.hash}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.id);
                  }}
                  className={`transition-colors hover:text-black ${
                    activePage === item.id ? 'text-[#9A6F18] font-semibold' : ''
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Legal Information & Copyright */}
          <div className="border-t border-black/10 pt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <p className="max-w-3xl text-[11px] leading-relaxed text-[#52525B]">
              <strong className="font-semibold text-black">
                Corporate &amp; Legal Notice:
              </strong>{' '}
              This website presents the institutional identity and intended
              strategic areas of XD CAPITAL. Information provided herein is for
              corporate informational purposes only and does not constitute
              investment advice, an offer to sell, or a solicitation of an offer
              to buy any security or financial service. All intended business
              activities remain subject to applicable regulatory approvals and
              frameworks.
            </p>
            <span className="text-xs text-[#52525B] whitespace-nowrap shrink-0">
              © 2026 XD CAPITAL. All rights reserved.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}


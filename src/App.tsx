import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { XdCapitalLogo } from './components/XdCapitalLogo';
import { HomePage } from './pages/HomePage';
import { PhilosophyPage } from './pages/PhilosophyPage';
import { WhatWeDoPage } from './pages/WhatWeDoPage';
import { AboutPage } from './pages/AboutPage';
import { PrivateAccessPage } from './pages/PrivateAccessPage';
import { BRAND_STATEMENTS } from './utils/finance';
import {
  PRIMARY_NAV_ITEMS,
  getHashForPage,
  resolvePageFromHash,
  type PageId,
} from './utils/navigation';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined'
      ? resolvePageFromHash(window.location.hash)
      : 'home'
  );

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(resolvePageFromHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    const targetHash = getHashForPage(page);
    setActivePage(page);
    if (typeof window !== 'undefined') {
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#07110B] text-white">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        <div key={activePage} className="xd-page-enter-3d">
          {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
          {activePage === 'philosophy' && (
            <PhilosophyPage onNavigate={handleNavigate} />
          )}
          {activePage === 'what-we-do' && (
            <WhatWeDoPage onNavigate={handleNavigate} />
          )}
          {activePage === 'about' && <AboutPage onNavigate={handleNavigate} />}
          {activePage === 'private-access' && <PrivateAccessPage />}
        </div>
      </main>

      <footer className="border-t border-[#E8C27A]/15 bg-gradient-to-b from-[#09160E] to-[#040B07] py-12 text-sm text-slate-300">
        <div className="mx-auto max-w-[1220px] px-6 md:px-10 space-y-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            {/* Company Identity */}
            <div className="max-w-md space-y-3">
              <XdCapitalLogo variant="light" size="sm" />
              <p className="text-sm font-medium text-white">
                {BRAND_STATEMENTS.coreMessage}
              </p>
              <p className="text-xs leading-relaxed text-slate-400">
                {BRAND_STATEMENTS.supportingStatement} · Geographical Origin:
                India
              </p>
            </div>

            {/* Navigation Links */}
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-medium text-slate-300"
            >
              {PRIMARY_NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.hash}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.id);
                  }}
                  className={`transition-colors hover:text-white ${
                    activePage === item.id ? 'text-[#E8C27A]' : ''
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Legal Information & Copyright */}
          <div className="border-t border-white/10 pt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <p className="max-w-3xl text-[11px] leading-relaxed text-slate-400">
              <strong className="font-semibold text-slate-300">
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
            <span className="text-xs text-slate-400 whitespace-nowrap shrink-0">
              © 2026 XD CAPITAL. All rights reserved.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

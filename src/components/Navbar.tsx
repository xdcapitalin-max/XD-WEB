import { ArrowRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PRIMARY_NAV_ITEMS, type PageId } from '../utils/navigation';
import { XdCapitalLogo } from './XdCapitalLogo';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelect = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  // Use crisp dark logo strictly over the bright misty upper sky of the Home hero when unscrolled.
  const useDarkLogoOnMist = activePage === 'home' && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#070509]/88 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Exact original transparent xd Capital logo (zero background box) */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          aria-label="XD CAPITAL Home"
          className="flex shrink-0 items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C88A7E]"
        >
          <XdCapitalLogo variant={useDarkLogoOnMist ? 'dark' : 'light'} size="sm" />
        </button>

        {/* Zone 2: Floating frosted pearl-white pill nav strip echoing the reference visual */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 rounded-full border border-white/60 bg-white/92 px-2.5 py-1.5 shadow-[0_8px_32px_rgba(12,8,16,0.22)] backdrop-blur-md"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-full px-4 py-1 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161318] ${
                  isActive
                    ? 'text-[#0E0B10]'
                    : 'text-[#665F6C] hover:text-[#0E0B10]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-[#161318] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single dark obsidian pill primary action matching the reference visual */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('contact')}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#161318] py-1.5 pl-4 pr-1.5 text-xs font-semibold text-[#F7F4F6] shadow-[0_8px_28px_rgba(8,6,10,0.38)] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#231D27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88A7E]"
          >
            <span>Connect</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C88A7E] text-[#09070B]">
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88A7E] ${
            useDarkLogoOnMist
              ? 'border-[#161318]/25 bg-white/70 text-[#161318] backdrop-blur-sm'
              : 'border-white/15 text-[#F7F4F6]'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/[0.08] bg-[#0B080D]/98 backdrop-blur-md px-5 py-5"
        >
          <div className="flex flex-col gap-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-base font-medium cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-white/[0.08] text-[#F7F4F6]'
                      : 'text-[#A69EAB] hover:bg-white/[0.04] hover:text-[#F7F4F6]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <ArrowRight className="h-4 w-4 text-[#C88A7E]" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

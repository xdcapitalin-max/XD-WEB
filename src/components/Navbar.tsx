import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PRIMARY_NAV_ITEMS, type PageId } from '../utils/navigation';
import { XdCapitalLogo } from './XdCapitalLogo';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

/**
 * Clean royal-sapphire minimal header matching the video chrome (`00:00–00:44`).
 * All 4 links (Home · What We Do · Calculator · Contact) remain directly visible on
 * BOTH desktop and mobile — zero hamburger or three-dot menu.
 */
export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#68A8FF]/18 bg-black/92'
          : 'border-b border-transparent bg-gradient-to-b from-black/85 to-transparent'
      }`}
    >
      {/* Desktop: clean single row */}
      <div className="mx-auto hidden h-[68px] max-w-[1380px] items-center justify-between px-8 md:flex">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          aria-label="XD CAPITAL Home"
          className="flex shrink-0 items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5CCBFF]"
        >
          <XdCapitalLogo variant="light" size="sm" />
        </button>

        <nav aria-label="Primary navigation" className="flex items-center gap-7">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5CCBFF] ${
                  isActive ? 'text-white' : 'text-[#9CB2D6] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 mx-auto h-[2px] w-full rounded-full bg-gradient-to-r from-[#2D72FF] to-[#8AE5FF]" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className="xd-pill-blue inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5CCBFF]"
          >
            <span>Calculate</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile: compact row with ALL 4 links visible (zero hamburger / three-dot menu) */}
      <div className="flex flex-col gap-2 px-3 pb-2.5 pt-2.5 md:hidden">
        <div className="flex items-center justify-between gap-2 px-1">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="XD CAPITAL Home"
            className="flex shrink-0 items-center cursor-pointer"
          >
            <XdCapitalLogo variant="light" size="sm" className="h-6" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="xd-pill-blue inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer whitespace-nowrap"
          >
            <span>Connect</span>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label="Primary navigation"
          className="flex w-full items-center justify-between rounded-full border border-[#6DAEFF]/24 bg-[#071030]/92 px-1.5 py-1"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative flex-1 rounded-full px-1 py-1 text-center text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#225BFF]/40 text-white'
                    : 'text-[#A2B8DC] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

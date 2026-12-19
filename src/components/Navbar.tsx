import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PRIMARY_NAV_ITEMS, type PageId } from '../utils/navigation';
import { XdCapitalLogo } from './XdCapitalLogo';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Crisp dark transparent logo on the bright misty upper sky of the Home hero when unscrolled.
  const useDarkLogoOnMist = activePage === 'home' && !scrolled;

  const renderPillNav = (compact: boolean) => (
    <nav
      aria-label="Primary navigation"
      className={`flex items-center justify-center rounded-full border border-white/70 bg-white/95 shadow-[0_6px_24px_rgba(12,8,16,0.2)] ${
        compact ? 'w-full max-w-[380px] gap-0.5 px-1.5 py-1' : 'gap-1 px-2.5 py-1.5'
      }`}
    >
      {PRIMARY_NAV_ITEMS.map((item) => {
        const isActive = activePage === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`relative rounded-full font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161318] ${
              compact ? 'flex-1 px-2 py-1.5 text-[11px] sm:text-xs' : 'px-4 py-1 text-sm'
            } ${
              isActive
                ? 'text-[#0E0B10] font-semibold'
                : 'text-[#665F6C] hover:text-[#0E0B10]'
            }`}
          >
            {item.label}
            <span
              aria-hidden="true"
              className={`absolute bottom-0.5 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-[#161318] transition-opacity duration-200 ${
                compact ? 'w-3.5' : 'w-4 bottom-0'
              } ${isActive ? 'opacity-100' : 'opacity-0'}`}
            />
          </button>
        );
      })}
    </nav>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#070509]/95 border-b border-white/[0.08]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Desktop: exact single-row 3-zone bar */}
      <div className="hidden md:flex mx-auto h-16 max-w-7xl items-center justify-between gap-6 px-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          aria-label="XD CAPITAL Home"
          className="flex shrink-0 items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C88A7E]"
        >
          <XdCapitalLogo variant={useDarkLogoOnMist ? 'dark' : 'light'} size="sm" />
        </button>

        {renderPillNav(false)}

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#161318] py-1.5 pl-4 pr-1.5 text-xs font-semibold text-[#F7F4F6] shadow-[0_6px_20px_rgba(8,6,10,0.34)] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#231D27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88A7E]"
          >
            <span>Connect</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C88A7E] text-[#09070B]">
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile: same logo + Connect action + visible floating pill nav bar (no hamburger menu) */}
      <div className="flex md:hidden flex-col items-center gap-2 px-3 pt-2.5 pb-2">
        <div className="flex w-full items-center justify-between gap-3 px-1">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="XD CAPITAL Home"
            className="flex shrink-0 items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C88A7E]"
          >
            <XdCapitalLogo variant={useDarkLogoOnMist ? 'dark' : 'light'} size="sm" className="h-6" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#161318] py-1 pl-3 pr-1 text-[11px] font-semibold text-[#F7F4F6] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#231D27]"
          >
            <span>Connect</span>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#C88A7E] text-[#09070B]">
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </button>
        </div>

        {renderPillNav(true)}
      </div>
    </header>
  );
}

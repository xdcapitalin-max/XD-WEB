import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  PRIMARY_NAV_ITEMS,
  type PageId,
} from '../utils/navigation';
import { XdCapitalLogo } from './XdCapitalLogo';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelectPage = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8C27A]/15 bg-[#07110B]/92 backdrop-blur-md text-white">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-6 py-3.5 md:px-10">
        {/* Zone 1: XD CAPITAL Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleSelectPage('home');
          }}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C27A]"
          aria-label="XD CAPITAL Home"
        >
          <XdCapitalLogo variant="light" size="sm" />
        </a>

        {/* Zone 2: Exact 5 Primary Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={item.hash}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectPage(item.id);
                }}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C27A] ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#E8C27A]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Waiting List Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelectPage('private-access')}
            className={`hidden sm:inline-flex items-center justify-center rounded-full border px-5 py-2 text-xs font-semibold transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C27A] ${
              activePage === 'private-access'
                ? 'border-[#E8C27A] bg-[#F3D38C] text-[#08150D]'
                : 'border-[#E8C27A]/45 bg-white/5 text-white hover:bg-[#F3D38C] hover:border-[#F3D38C] hover:text-[#08150D]'
            }`}
          >
            Apply for Waiting List
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-white/20 p-2 text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#07110B] px-6 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.hash}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectPage(item.id);
                  }}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E8C27A]/15 text-[#F3D38C]'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelectPage('private-access')}
              className="mt-2 w-full rounded-lg bg-[#F3D38C] px-4 py-2.5 text-sm font-semibold text-[#08150D] text-center cursor-pointer"
            >
              Apply for Waiting List
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

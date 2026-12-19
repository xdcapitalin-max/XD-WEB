import { buildContactMailto, CONTACT_EMAIL } from '../utils/finance';
import { PRIMARY_NAV_ITEMS, type PageId } from '../utils/navigation';
import { XdCapitalLogo } from './XdCapitalLogo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#050406] px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="Return to XD CAPITAL Home"
            className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C88A7E]"
          >
            <XdCapitalLogo variant="light" size="sm" />
          </button>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {PRIMARY_NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="text-sm text-[#A69EAB] transition-colors hover:text-[#F7F4F6] cursor-pointer whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <a
            href={buildContactMailto('General Enquiry')}
            className="text-sm font-medium text-[#C88A7E] transition-colors hover:text-[#F7F4F6] whitespace-nowrap"
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-[#7B7382] md:flex-row md:items-center">
          <p className="max-w-3xl leading-relaxed">
            XD Capital is an emerging venture currently planning to launch. All figures shown are
            illustrative assumptions only, not promised or guaranteed returns.
          </p>
          <span className="shrink-0 whitespace-nowrap">© 2026 XD CAPITAL</span>
        </div>
      </div>
    </footer>
  );
}

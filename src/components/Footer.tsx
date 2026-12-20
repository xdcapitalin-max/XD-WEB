import { PRIMARY_NAV_ITEMS, type PageId } from '../utils/navigation';
import { buildContactMailto, CONTACT_EMAIL } from '../utils/finance';
import { XdCapitalLogo } from './XdCapitalLogo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#68A8FF]/14 bg-black">
      <div className="mx-auto max-w-[1280px] px-6 py-12 md:px-10 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Return to XD CAPITAL Home"
              className="flex items-center cursor-pointer"
            >
              <XdCapitalLogo variant="light" size="sm" />
            </button>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#7E94BC]">
              XD Capital is an emerging financial venture currently planning to launch, focused on
              proprietary trading and investment management.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7AD6FF]">
              Navigate
            </h3>
            <nav aria-label="Footer navigation" className="mt-4 flex flex-col items-start gap-2.5">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="text-sm text-[#9FB4D8] transition-colors hover:text-white cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7AD6FF]">
              Contact
            </h3>
            <a
              href={buildContactMailto('General Enquiry')}
              className="mt-4 inline-block text-sm font-medium text-white transition-colors hover:text-[#7AD6FF]"
            >
              {CONTACT_EMAIL}
            </a>
            <p className="mt-3 text-xs leading-relaxed text-[#6E84AE]">
              For informational enquiries and launch updates.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/[0.08] pt-6 text-xs text-[#6B7FA6] md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl leading-relaxed">
            All figures shown in the interactive calculator are illustrative assumptions only, not
            promised or guaranteed returns.
          </p>
          <span className="shrink-0 font-mono uppercase tracking-[0.14em] text-[#8EA7D1]">
            © {new Date().getFullYear()} XD CAPITAL
          </span>
        </div>
      </div>
    </footer>
  );
}

import { ArrowRight } from 'lucide-react';
import type { PageId } from '../utils/navigation';

interface ClosingAuraCtaProps {
  headline: string;
  subtitle: string;
  ctaLabel: string;
  targetPage: PageId;
  onNavigate: (page: PageId) => void;
}

/**
 * Closing glowing perimeter halo card themed in sculpted rose-copper,
 * plum-mauve, hazy periwinkle-lavender, and deep obsidian core.
 */
export function ClosingAuraCta({
  headline,
  subtitle,
  ctaLabel,
  targetPage,
  onNavigate,
}: ClosingAuraCtaProps) {
  return (
    <section className="px-4 py-20 sm:px-8 sm:py-28">
      <div className="xd-aura-closing mx-auto flex min-h-[420px] max-w-7xl flex-col items-center justify-center rounded-[32px] px-6 py-20 text-center sm:min-h-[480px] sm:rounded-[40px] sm:px-12">
        <h2
          className="xd-display-sheen max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
          style={{ textWrap: 'balance' }}
        >
          {headline}
        </h2>
        <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#DDD6DF] sm:text-base">
          {subtitle}
        </p>
        <button
          type="button"
          onClick={() => onNavigate(targetPage)}
          className="xd-pill-cta mt-9 inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-sm font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C88A7E]"
        >
          <span>{ctaLabel}</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#161318] text-[#F7F4F6]">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </button>
      </div>
    </section>
  );
}

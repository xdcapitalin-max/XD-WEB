import { ClosingAuraCta } from '../components/ClosingAuraCta';
import { DivisionMatrixToggle } from '../components/DivisionMatrixToggle';
import { HomeAuraHero } from '../components/HomeAuraHero';
import { InteractiveBentoGrid } from '../components/InteractiveBentoGrid';
import { PinnedPortalScatter } from '../components/PinnedPortalScatter';
import type { PageId } from '../utils/navigation';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const scrollToExplore = () => {
    document.getElementById('explore-xd')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="xd-page-enter">
      <HomeAuraHero onNavigate={onNavigate} onExploreClick={scrollToExplore} />
      <PinnedPortalScatter />
      <DivisionMatrixToggle />
      <InteractiveBentoGrid />
      <ClosingAuraCta
        headline="Visualise Your Capital Growth."
        subtitle="Explore how an assumed annual return could shape your capital over time."
        ctaLabel="Open Growth Calculator"
        targetPage="calculator"
        onNavigate={onNavigate}
      />
    </div>
  );
}

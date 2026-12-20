import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollRobotCompanion } from './components/tda/ScrollRobotCompanion';
import { SinglePageExperience } from './pages/SinglePageExperience';
import { getHashForPage, resolvePageFromHash, type PageId } from './utils/navigation';

const SECTION_ORDER: PageId[] = ['home', 'what-we-do', 'calculator', 'contact'];

export function App() {
  const [activeSection, setActiveSection] = useState<PageId>(() =>
    typeof window !== 'undefined' ? resolvePageFromHash(window.location.hash) : 'home'
  );

  const scrollToSection = useCallback((page: PageId, behavior: ScrollBehavior = 'smooth') => {
    setActiveSection(page);
    const nextHash = getHashForPage(page);
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
    const target = document.getElementById(page);
    if (target) {
      target.scrollIntoView({ behavior, block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior });
    }
  }, []);

  // Scroll to initial hash once on mount
  useEffect(() => {
    const initial = resolvePageFromHash(window.location.hash);
    if (initial !== 'home') {
      const id = window.setTimeout(() => scrollToSection(initial, 'auto'), 80);
      return () => window.clearTimeout(id);
    }
  }, [scrollToSection]);

  // Track active section while scrolling down the continuous single page
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          const id = visible[0].target.id as PageId;
          if (SECTION_ORDER.includes(id)) {
            setActiveSection(id);
          }
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    SECTION_ORDER.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-black text-white">
      <Navbar activePage={activeSection} onNavigate={(page) => scrollToSection(page)} />

      <main>
        <SinglePageExperience onNavigate={(page) => scrollToSection(page)} />
      </main>

      <Footer onNavigate={(page) => scrollToSection(page)} />
      <ScrollRobotCompanion />
    </div>
  );
}

export default App;

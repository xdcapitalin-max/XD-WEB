import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { CalculatorPage } from './pages/CalculatorPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { WhatWeDoPage } from './pages/WhatWeDoPage';
import { getHashForPage, resolvePageFromHash, type PageId } from './utils/navigation';

export function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? resolvePageFromHash(window.location.hash) : 'home'
  );

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(resolvePageFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((page: PageId) => {
    setActivePage(page);
    const nextHash = getHashForPage(page);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return (
    <div className="min-h-screen bg-[#050406] text-[#F7F4F6]">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main>
        {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {activePage === 'what-we-do' && <WhatWeDoPage onNavigate={handleNavigate} />}
        {activePage === 'calculator' && <CalculatorPage />}
        {activePage === 'contact' && <ContactPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;

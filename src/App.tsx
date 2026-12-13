import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header, PageRoute } from './components/Header';
import { HomePage } from './components/HomePage';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.toLowerCase();
  const path = window.location.pathname.toLowerCase();
  if (hash.includes('privacy') || path.includes('privacy')) {
    return 'privacy';
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);

  useEffect(() => {
    const syncRoute = () => {
      setCurrentPage(getInitialRoute());
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const handleNavigate = (page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);
    if (page === 'privacy') {
      window.history.pushState(null, '', '#/privacy');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.history.pushState(null, '', '#/');
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#110E1A] text-[#F5F3FA]">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <div className="flex-1">
        {currentPage === 'privacy' ? (
          <PrivacyPolicyPage onNavigate={handleNavigate} />
        ) : (
          <HomePage onNavigate={handleNavigate} />
        )}
      </div>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

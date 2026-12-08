import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import WorkProcess from './components/WorkProcess';
import CallToAction from './components/CallToAction';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LegalPage from './components/LegalPage';

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/privacy' || clean === '/terms') {
    return clean;
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((target) => {
    const [pathPart, hashPart] = target.split('#');
    const nextRoute = normalizePath(pathPart || '/');

    if (window.location.pathname !== nextRoute || (hashPart && window.location.hash !== `#${hashPart}`)) {
      window.history.pushState({}, '', hashPart ? `${nextRoute}#${hashPart}` : nextRoute);
    }

    setRoute(nextRoute);

    if (hashPart) {
      setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0B1220] text-[#F8FAFC]">
      <Header onNavigate={navigate} />
      <main>
        {route === '/privacy' ? (
          <LegalPage type="privacy" onNavigate={navigate} />
        ) : route === '/terms' ? (
          <LegalPage type="terms" onNavigate={navigate} />
        ) : (
          <>
            <Hero />
            <About />
            <Services />
            <WhyChooseUs />
            <WorkProcess />
            <CallToAction />
            <Contact />
          </>
        )}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

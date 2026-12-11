import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import ServicePackages from './components/ServicePackages';
import WhyChooseUs from './components/WhyChooseUs';
import WorkProcess from './components/WorkProcess';
import CallToAction from './components/CallToAction';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LegalPage from './components/LegalPage';
import AdminPage from './components/AdminPage';
import CartDrawer from './components/CartDrawer';
import { trackCartEvent, trackVisit } from './utils/tracker';

const CART_STORAGE_KEY = 'pks_quote_cart';

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/privacy' || clean === '/terms' || clean === '/admin' || clean === '/staff') {
    return clean;
  }
  return '/';
}

function loadSavedCart() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    const parsed = JSON.parse(raw || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [route, setRoute] = useState(() => normalizePath(window.location.pathname));
  const [cartItems, setCartItems] = useState(loadSavedCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (route !== '/admin' && route !== '/staff') {
      trackVisit(route);
    }
  }, [route]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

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

  const handleAddToCart = (pkg) => {
    setCartItems((prev) => {
      if (prev.some((item) => item.id === pkg.id)) {
        return prev;
      }
      trackCartEvent({
        itemId: pkg.id,
        itemName: pkg.name,
        priceLabel: pkg.priceLabel,
        action: 'add',
      });
      return [...prev, pkg];
    });
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (pkg) => {
    setCartItems((prev) => prev.filter((item) => item.id !== pkg.id));
    trackCartEvent({
      itemId: pkg.id,
      itemName: pkg.name,
      priceLabel: pkg.priceLabel,
      action: 'remove',
    });
  };

  const handleClearCart = () => {
    setCartItems([]);
    trackCartEvent({
      itemId: 'all',
      itemName: 'All Cart Items',
      priceLabel: '',
      action: 'clear',
    });
  };

  return (
    <div className="min-h-screen bg-[#0B1220] text-[#F8FAFC]">
      <Header
        onNavigate={navigate}
        cartCount={cartItems.length}
        onOpenCart={() => setIsCartOpen(true)}
      />
      <main>
        {route === '/privacy' ? (
          <LegalPage type="privacy" onNavigate={navigate} />
        ) : route === '/terms' ? (
          <LegalPage type="terms" onNavigate={navigate} />
        ) : route === '/admin' || route === '/staff' ? (
          <AdminPage onNavigate={navigate} route={route} />
        ) : (
          <>
            <Hero />
            <About />
            <Services />
            <ServicePackages
              cartItems={cartItems}
              onAddToCart={handleAddToCart}
              onOpenCart={() => setIsCartOpen(true)}
            />
            <WhyChooseUs />
            <WorkProcess />
            <CallToAction />
            <Contact />
          </>
        )}
      </main>
      <Footer onNavigate={navigate} />
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />
    </div>
  );
}

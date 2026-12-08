import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight, ShoppingBag } from 'lucide-react';
import { COMPANY, NAV_LINKS } from '../data/siteContent';

export default function Header({ onNavigate, cartCount = 0, onOpenCart }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  const handleNavClick = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(`/${href}`);
    }
    closeMenu();
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B1220]/90 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20'
          : 'bg-[#0B1220]/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-lg"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#22D3EE] p-[1px] shadow-glow transition-transform duration-200 group-hover:scale-105">
            <span className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#0B1220] text-sm font-extrabold tracking-tight text-[#F8FAFC]">
              PK
            </span>
          </span>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight text-[#F8FAFC]">
              {COMPANY.name}
            </span>
            <span className="hidden text-[11px] font-medium tracking-wide text-[#22D3EE] sm:block">
              Digital Solutions
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-sm font-medium text-[#A8B3C7] transition-colors duration-200 hover:text-[#F8FAFC] focus:outline-none focus-visible:text-[#22D3EE]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open quote cart (${cartCount} items)`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#111C30] text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#22D3EE] px-1 text-[11px] font-bold text-[#0B1220]">
                  {cartCount}
                </span>
              )}
            </button>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] px-5 py-2.5 text-sm font-semibold text-[#0B1220] shadow-glow transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              Let&apos;s Talk
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>

        {/* Mobile Cart & Menu Buttons */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open quote cart (${cartCount} items)`}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#111C30] text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#22D3EE] px-1 text-[11px] font-bold text-[#0B1220]">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#111C30] text-[#F8FAFC] transition-colors hover:border-[#3B82F6]/50 hover:text-[#22D3EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-[#111C30]/95 backdrop-blur-lg lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 sm:px-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="rounded-xl px-4 py-3 text-base font-medium text-[#A8B3C7] transition-colors hover:bg-white/5 hover:text-[#F8FAFC]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] px-5 py-3.5 text-base font-semibold text-[#0B1220] shadow-glow transition-all active:scale-[0.98]"
            >
              Let&apos;s Talk
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

import { Mail } from 'lucide-react';
import { COMPANY, NAV_LINKS, SERVICES } from '../data/siteContent';

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e, target) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(target);
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#0B1220] pt-14 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '/#home')}
              className="inline-flex items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#22D3EE] p-[1px]">
                <span className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#0B1220] text-sm font-extrabold text-[#F8FAFC]">
                  PK
                </span>
              </span>
              <div>
                <span className="block font-display text-lg font-bold text-[#F8FAFC]">
                  {COMPANY.name}
                </span>
                <span className="block text-xs font-medium text-[#22D3EE]">
                  {COMPANY.tagline}
                </span>
              </div>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A8B3C7]">
              Empowering startups and small businesses with modern websites, dependable software,
              and practical digital solutions built for growth.
            </p>

            <a
              href={`mailto:${COMPANY.email}`}
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#F8FAFC] transition-colors hover:text-[#22D3EE]"
            >
              <Mail className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
              {COMPANY.email}
            </a>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F8FAFC]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, `/${link.href}`)}
                    className="text-sm text-[#A8B3C7] transition-colors hover:text-[#22D3EE]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F8FAFC]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => handleLinkClick(e, '/#services')}
                    className="text-sm text-[#A8B3C7] transition-colors hover:text-[#22D3EE]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A8B3C7] sm:flex-row">
          <p>
            &copy; {currentYear} {COMPANY.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/privacy"
              onClick={(e) => handleLinkClick(e, '/privacy')}
              className="transition-colors hover:text-[#22D3EE]"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => handleLinkClick(e, '/terms')}
              className="transition-colors hover:text-[#22D3EE]"
            >
              Terms of Service
            </a>
            <a
              href="/admin"
              onClick={(e) => handleLinkClick(e, '/admin')}
              className="transition-colors hover:text-[#22D3EE]"
            >
              Admin
            </a>
            <span className="hidden text-white/20 sm:inline">|</span>
            <p>{COMPANY.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

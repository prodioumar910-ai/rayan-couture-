import React, { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { ATELIER_CONFIG, buildWhatsAppUrl } from '../data/atelierConfig';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Présentation', href: '#presentation' },
  { label: 'Créations', href: '#creations' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    'Bonjour Rayan Couture VIP Design, je souhaite obtenir des informations sur vos créations.'
  );

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-transparent bg-transparent">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Logo & Transparent Wordmark */}
        <a
          href="#accueil"
          className="inline-flex items-center gap-2.5 font-serif text-lg sm:text-xl font-semibold tracking-[0.14em] whitespace-nowrap shrink-0 transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#243B60]"
        >
          <BrandLogo variant="crest" className="h-9 w-9 shrink-0" />
          <span className="text-[#101D35]/40 transition-colors duration-200 hover:text-[#101D35]/70">
            {ATELIER_CONFIG.brandName}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#101D35] drop-shadow-[0_1px_10px_rgba(255,255,255,0.85)]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#243B60] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#A8754F] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#243B60]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#101D35] px-4 py-2 text-xs font-semibold tracking-wide text-[#FAF7F2] whitespace-nowrap shrink-0 shadow-sm transition-colors duration-150 hover:bg-[#243B60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#E8D7C2]" aria-hidden="true" />
            WhatsApp
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#A8754F]/35 bg-[#FAF7F2]/80 text-[#101D35] backdrop-blur-md md:hidden transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Panel */}
      {mobileOpen && (
        <nav
          aria-label="Navigation mobile"
          className="border-t border-[#A8754F]/20 bg-[#FAF7F2]/95 backdrop-blur-lg px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#101D35] transition-colors hover:bg-[#E8D7C2]/35"
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#101D35] px-4 py-2.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#243B60]"
            >
              <MessageCircle className="h-4 w-4 text-[#E8D7C2]" aria-hidden="true" />
              Contacter sur WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

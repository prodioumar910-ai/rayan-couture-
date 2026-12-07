import React from 'react';
import { ATELIER_CONFIG } from '../data/atelierConfig';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#A8754F]/20 bg-white/55 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <BrandLogo variant="full" />

        <nav
          aria-label="Pied de page"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#243B60]"
        >
          <a href="#accueil" className="hover:text-[#101D35] transition-colors">
            Accueil
          </a>
          <a href="#presentation" className="hover:text-[#101D35] transition-colors">
            Présentation
          </a>
          <a href="#creations" className="hover:text-[#101D35] transition-colors">
            Créations
          </a>
          <a href="#faq" className="hover:text-[#101D35] transition-colors">
            FAQ
          </a>
          <a href="#contact" className="hover:text-[#101D35] transition-colors">
            Contact
          </a>
        </nav>

        <div className="text-xs text-[#243B60]">
          <a
            href={ATELIER_CONFIG.phoneHref}
            className="font-semibold tabular-nums text-[#101D35] hover:underline"
          >
            {ATELIER_CONFIG.phoneDisplay}
          </a>
          <span className="mx-2 text-[#A8754F]" aria-hidden="true">
            ·
          </span>
          <span>© {new Date().getFullYear()} {ATELIER_CONFIG.brandFullName}</span>
        </div>
      </div>
    </footer>
  );
};

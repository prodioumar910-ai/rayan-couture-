/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { CrystalBackdrop } from './components/CrystalBackdrop';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PresentationSection } from './components/PresentationSection';
import { CatalogSection } from './components/CatalogSection';
import { FaqSection } from './components/FaqSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { SectionBridge } from './components/SectionBridge';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { IntroSplash } from './components/IntroSplash';
import { OtherModelsPage } from './components/OtherModelsPage';
import { SeoMeta } from './components/SeoMeta';

export default function App() {
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [showOtherModels, setShowOtherModels] = useState(
    () => window.location.hash === '#autre-model'
  );

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const isOther = window.location.hash === '#autre-model';
      setShowOtherModels(isOther);
      if (isOther) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openOtherModels = useCallback(() => {
    if (window.location.hash !== '#autre-model') {
      window.history.pushState(null, '', '#autre-model');
    }
    setShowOtherModels(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateHomeSection = useCallback((href: string) => {
    const targetId = href.startsWith('#') ? href.slice(1) : href;
    setShowOtherModels(false);
    if (window.location.hash === '#autre-model') {
      window.history.pushState(null, '', href || '#accueil');
    }
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (!targetId || targetId === 'accueil') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip text-[#101D35]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <SeoMeta activeView={showOtherModels ? 'other-models' : 'home'} />
      <IntroSplash />
      <CrystalBackdrop />
      <Navbar onNavigateSection={navigateHomeSection} />

      <main>
        {showOtherModels ? (
          <OtherModelsPage onBackHome={() => navigateHomeSection('#creations')} />
        ) : (
          <>
            <HeroSection />
            <SectionBridge />
            <PresentationSection />
            <SectionBridge />
            <CatalogSection onOpenOtherModels={openOtherModels} />
            <SectionBridge />
            <FaqSection />
            <SectionBridge />
            <LocationSection />
          </>
        )}
      </main>

      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}

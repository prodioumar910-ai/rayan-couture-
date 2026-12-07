/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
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

export default function App() {
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden text-[#101D35]">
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

      <IntroSplash />
      <CrystalBackdrop />
      <Navbar />

      <main>
        <HeroSection />
        <SectionBridge />
        <PresentationSection />
        <SectionBridge />
        <CatalogSection />
        <SectionBridge />
        <FaqSection />
        <SectionBridge />
        <LocationSection />
      </main>

      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}

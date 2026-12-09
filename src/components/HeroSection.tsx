import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CoutureImage } from './CoutureImage';

interface HeroSlide {
  src: string;
  alt: string;
}

// Toutes les 5 créations de la section Collection Contemporaine Urbaine
const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/assets/aistudio/B23B707C-1840-4461-9149-33642D6CB23E_33314b8d.png',
    alt: 'Collection Contemporaine Urbaine : ensemble noir manches trois-quarts avec empiècements jacquard gris anthracite',
  },
  {
    src: '/assets/aistudio/684DFE50-1816-43E3-870D-8A0FB96E30CD_e180dd06.png',
    alt: 'Collection Contemporaine Urbaine : ensemble gris chiné avec motif géométrique noir et fermoir central',
  },
  {
    src: '/assets/aistudio/91BB8770-33ED-4387-9245-380BC1432304_2bc401c8.png',
    alt: 'Collection Contemporaine Urbaine : chemise manches courtes motif graphique noir et blanc avec empiècement épaule noir',
  },
  {
    src: '/assets/aistudio/4AD7AE05-91D7-48B0-8FD6-7DC2443F061A_e305ea5c.png',
    alt: 'Collection Contemporaine Urbaine : tunique longue noire fluide avec courbe perlée argentée sur la poitrine',
  },
  {
    src: '/assets/aistudio/9F5FE847-B28E-4DD8-B603-0E53D9025185_da353bd6.png',
    alt: 'Collection Contemporaine Urbaine : ensemble vert menthe pastel manches courtes avec patte et poche texturée',
  },
];

export const HeroSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  // Défilement simple toutes les 2 secondes
  useEffect(() => {
    if (isPaused) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 2000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    if (startX !== null && endX !== null) {
      const diff = startX - endX;
      if (Math.abs(diff) > 45) {
        if (diff > 0) {
          goToNext();
        } else {
          goToPrev();
        }
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="accueil"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-end overflow-hidden bg-[#E3E5EA]"
    >
      <h1 className="sr-only">RAYAN COUTURE VIP DESIGN</h1>

      {/* Full-Screen 5-Image Carousel with Simple 2-Second Transition */}
      <motion.div
        animate={{ scale: [1, 1.025, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={currentSlide.src}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 h-full w-full will-change-transform"
          >
            <CoutureImage
              src={currentSlide.src}
              alt={currentSlide.alt}
              fallbackTitle="RAYAN COUTURE VIP DESIGN"
              loading="eager"
              className="h-full w-full object-cover object-[50%_15%]"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Previous / Next Carousel Arrows */}
      <button
        type="button"
        onClick={goToPrev}
        aria-label="Image précédente du carrousel"
        className="absolute top-1/2 left-3 z-10 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#A8754F]/30 bg-[#FAF7F2]/75 text-[#101D35] shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35] sm:left-6 sm:h-11 sm:w-11"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={goToNext}
        aria-label="Image suivante du carrousel"
        className="absolute top-1/2 right-3 z-10 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#A8754F]/30 bg-[#FAF7F2]/75 text-[#101D35] shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35] sm:right-6 sm:h-11 sm:w-11"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Progressive Soft Blur & Pearl Fade at Bottom of Section 1 */}
      <div
        aria-hidden="true"
        className="hero-bottom-blur pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-36 sm:h-44"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-36 bg-gradient-to-b from-transparent via-[#FAF7F2]/65 to-[#FAF7F2] sm:h-44"
      />
    </section>
  );
};

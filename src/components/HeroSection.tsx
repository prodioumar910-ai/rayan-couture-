import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CoutureImage } from './CoutureImage';

interface HeroSlide {
  src: string;
  alt: string;
}

// Les 5 créations phares affichées en plein écran dans le carrousel d'accueil
const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/assets/aistudio/step_279_media_3_b28e5a33.jpg',
    alt: 'Ensemble deux pièces rayé ocre et ambre avec patte de boutonnage à motif géométrique noir au showroom Rayan Couture',
  },
  {
    src: '/assets/aistudio/step_279_media_9_b60bfa9a.jpg',
    alt: 'Tenue gris anthracite manches trois-quarts ornée d’un liseré graphique noir et blanc au col et aux poignets',
  },
  {
    src: '/assets/aistudio/step_279_media_4_4c75b551.jpg',
    alt: 'Longue tunique beige sable coupe droite rehaussée d’un passepoil brun contrastant',
  },
  {
    src: '/assets/aistudio/step_300_media_0_dda3bc6f.jpg',
    alt: 'Ensemble noir manches longues sublimé par une broderie dorée ornementale sur le plastron et les poignets',
  },
  {
    src: '/assets/aistudio/step_300_media_1_8b8f7ca3.jpg',
    alt: 'Grand boubou gris perle structuré avec médaillons brodés noirs et pantalon assorti',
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
      aria-label="RAYAN COUTURE VIP DESIGN – Couture sur-mesure à Bamako"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-end overflow-hidden bg-[#E3E5EA]"
    >
      <h1 className="sr-only">
        RAYAN COUTURE VIP DESIGN – Maison de Couture Sur-Mesure, Grands Boubous et Tenues Homme à Bamako
      </h1>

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

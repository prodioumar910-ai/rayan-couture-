import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_LOGO_SRC } from './BrandLogo';
import { ATELIER_CONFIG } from '../data/atelierConfig';

export const IntroSplash: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const durationMs = prefersReducedMotion ? 450 : 3600;

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, durationMs);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex touch-none items-center justify-center overflow-hidden bg-[#FAF7F2] will-change-transform"
          aria-label={`Chargement de ${ATELIER_CONFIG.brandFullName}`}
        >
          {/* Radiant Pearl & Champagne Ambient Glow */}
          <motion.div
            initial={{ opacity: 0.2, scale: 0.4 }}
            animate={{
              opacity: [0.2, 0.85, 0.75, 0.55],
              scale: [0.4, 1.0, 1.3, 1.6],
            }}
            transition={{
              duration: 3.6,
              times: [0, 0.25, 0.75, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-hidden="true"
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full will-change-transform"
            style={{
              background:
                'radial-gradient(circle, rgba(232,215,194,0.8) 0%, rgba(168,117,79,0.22) 45%, rgba(250,247,242,0) 72%)',
            }}
          />

          {/* Expanding Crystalline Zoom Ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.25 }}
            animate={{
              opacity: [0, 0.65, 0.35, 0],
              scale: [0.25, 1.0, 1.5, 2.1],
            }}
            transition={{
              duration: 3.6,
              times: [0, 0.25, 0.72, 1],
              ease: 'easeOut',
            }}
            aria-hidden="true"
            className="pointer-events-none absolute h-64 w-64 rounded-full border border-[#A8754F]/50 will-change-transform sm:h-80 sm:w-80"
          />

          {/* Cinematic 4-Second Zoom Brand Logo Crest */}
          <motion.div
            initial={{ opacity: 0, scale: 0.16 }}
            animate={{
              opacity: [0, 1, 1, 1],
              scale: [0.16, 0.88, 1.1, 1.32],
            }}
            exit={{
              opacity: 0,
              scale: 1.95,
              transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
            }}
            transition={{
              duration: 3.6,
              times: [0, 0.18, 0.65, 1],
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative flex flex-col items-center will-change-transform"
          >
            <div className="relative h-44 w-44 overflow-hidden rounded-full bg-[#101D35] ring-2 ring-[#A8754F]/80 shadow-[0_28px_70px_-15px_rgba(16,29,53,0.42)] sm:h-56 sm:w-56">
              <img
                src={BRAND_LOGO_SRC}
                alt={ATELIER_CONFIG.brandFullName}
                referrerPolicy="no-referrer"
                className="h-full w-full scale-[1.16] object-cover"
                style={{ objectPosition: '50% 47%' }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

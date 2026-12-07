import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_LOGO_SRC } from './BrandLogo';
import { ATELIER_CONFIG } from '../data/atelierConfig';

export const IntroSplash: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const durationMs = prefersReducedMotion ? 500 : 4400;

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
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex touch-none items-center justify-center overflow-hidden bg-[#FAF7F2]"
          aria-label={`Chargement de ${ATELIER_CONFIG.brandFullName}`}
        >
          {/* Radiant Pearl & Champagne Ambient Glow */}
          <motion.div
            initial={{ opacity: 0.35, scale: 0.85 }}
            animate={{ opacity: [0.35, 0.8, 0.6], scale: [0.85, 1.15, 1.25] }}
            transition={{ duration: 4.3, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full will-change-transform"
            style={{
              background:
                'radial-gradient(circle, rgba(232,215,194,0.75) 0%, rgba(168,117,79,0.18) 45%, rgba(250,247,242,0) 72%)',
            }}
          />

          {/* Expanding Crystalline Halo Rings */}
          <motion.div
            initial={{ opacity: 0, scale: 0.55 }}
            animate={{ opacity: [0, 0.55, 0], scale: [0.55, 1.35, 1.65] }}
            transition={{ duration: 4.2, ease: 'easeOut' }}
            aria-hidden="true"
            className="pointer-events-none absolute h-64 w-64 rounded-full border border-[#A8754F]/45 will-change-transform sm:h-80 sm:w-80"
          />

          {/* Zooming Brand Logo Crest (4.4s smooth zoom) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.52 }}
            animate={{
              opacity: [0, 1, 1, 1],
              scale: [0.52, 0.92, 1.06, 1.14],
            }}
            transition={{
              duration: 4.3,
              times: [0, 0.22, 0.75, 1],
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative flex flex-col items-center will-change-transform"
          >
            <div className="relative h-44 w-44 overflow-hidden rounded-full bg-[#101D35] ring-2 ring-[#A8754F]/75 shadow-[0_28px_70px_-15px_rgba(16,29,53,0.4)] sm:h-56 sm:w-56">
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

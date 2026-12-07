import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowDownRight } from 'lucide-react';
import { CoutureImage } from './CoutureImage';

const HERO_IMAGE_SRC =
  '/assets/aistudio/B23B707C-1840-4461-9149-33642D6CB23E_33314b8d.png';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="accueil"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-end overflow-hidden bg-gradient-to-b from-[#E5E7EC] via-[#DFE1E7] to-[#FAF7F2] pt-16 pb-12 sm:pb-16"
    >
      {/* Subtle Ambient Champagne Halo Behind Centered Silhouette */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.45, 0.78, 0.45], scale: [0.96, 1.05, 0.96] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[520px] sm:w-[520px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.75) 0%, rgba(232,215,194,0.32) 45%, rgba(229,231,236,0) 75%)',
        }}
      />

      {/* Centered Full-Height Fashion Photograph with Gentle Floating Animation */}
      <motion.div
        animate={{ y: [0, -7, 0], scale: [1, 1.015, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center px-3 pt-16 pb-20 sm:pt-16 sm:pb-24 will-change-transform"
      >
        <CoutureImage
          src={HERO_IMAGE_SRC}
          alt="Création Rayan Couture : ensemble noir à empiècements gris texturés et surpiqûres blanches"
          fallbackTitle="RAYAN COUTURE VIP DESIGN"
          loading="eager"
          className="h-full max-h-full w-full max-w-4xl object-contain object-center"
        />
      </motion.div>

      {/* Progressive Soft Blur & Pearl Fade at Bottom of Section 1 */}
      <div
        aria-hidden="true"
        className="hero-bottom-blur pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-36 sm:h-44"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-36 bg-gradient-to-b from-transparent via-[#FAF7F2]/65 to-[#FAF7F2] sm:h-44"
      />

      {/* Centered Action Button with Subtle Light Sweep */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 2.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex flex-col items-center px-4 text-center"
      >
        <h1 className="sr-only">RAYAN COUTURE VIP DESIGN</h1>

        <div className="glass-crystal inline-flex items-center justify-center rounded-2xl p-1.5 shadow-lg">
          <a
            href="#creations"
            className="relative inline-flex min-h-[40px] items-center gap-2 overflow-hidden rounded-xl bg-[#101D35] px-5 py-2 text-xs font-semibold tracking-wide text-[#FAF7F2] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#243B60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
          >
            <motion.span
              aria-hidden="true"
              animate={{ x: ['-130%', '220%'] }}
              transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 3.5, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-0 left-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />
            <span className="relative">Découvrir nos créations</span>
            <ArrowDownRight className="relative h-3.5 w-3.5 text-[#E8D7C2]" aria-hidden="true" />
          </a>
        </div>
      </motion.div>

      {/* Animated Scroll Bridge Indicator into Section 2 */}
      <motion.a
        href="#presentation"
        aria-label="Passer à la section présentation"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#A8754F]/35 bg-[#FAF7F2]/90 text-[#101D35] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
      >
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </motion.a>
    </section>
  );
};

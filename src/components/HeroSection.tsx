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
      {/* Centered Full-Height Fashion Photograph */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center px-3 pt-16 pb-20 sm:pt-16 sm:pb-24"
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

      {/* Centered Action Button */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex flex-col items-center px-4 text-center"
      >
        <h1 className="sr-only">RAYAN COUTURE VIP DESIGN</h1>

        <div className="glass-crystal inline-flex items-center justify-center rounded-2xl p-1.5 shadow-lg">
          <a
            href="#creations"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#101D35] px-5 py-2 text-xs font-semibold tracking-wide text-[#FAF7F2] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#243B60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
          >
            Découvrir nos créations
            <ArrowDownRight className="h-3.5 w-3.5 text-[#E8D7C2]" aria-hidden="true" />
          </a>
        </div>
      </motion.div>

      {/* Scroll Bridge Indicator into Section 2 */}
      <a
        href="#presentation"
        aria-label="Passer à la section présentation"
        className="relative z-10 mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#A8754F]/35 bg-[#FAF7F2]/90 text-[#101D35] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
      >
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </section>
  );
};

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowDownRight } from 'lucide-react';
import { CoutureImage } from './CoutureImage';

const HERO_IMAGE_SRC =
  '/assets/aistudio/B23B707C-1840-4461-9149-33642D6CB23E_33314b8d.png';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Smooth compositor-only micro-transition when scrolling from Section 1 to Section 2
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.72, 0.35]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="accueil"
      className="relative flex min-h-screen w-full flex-col items-center justify-end overflow-hidden bg-[#E3E5EA] pt-16 pb-16 sm:pb-20"
    >
      {/* Full-Screen Centered Fashion Photograph */}
      <motion.div
        style={{ scale: bgScale, opacity: bgOpacity }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src={HERO_IMAGE_SRC}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover object-center opacity-55 blur-2xl"
        />

        <CoutureImage
          src={HERO_IMAGE_SRC}
          alt="Création Rayan Couture : ensemble noir à empiècements gris texturés et surpiqûres blanches"
          fallbackTitle="RAYAN COUTURE VIP DESIGN"
          loading="eager"
          className="relative z-0 h-full w-full object-contain object-center"
        />

        {/* Subtle bottom transition veil into Section 2 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#FAF7F2]"
        />
      </motion.div>

      {/* Compact, Well-Positioned Action Buttons */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex flex-col items-center px-4 text-center"
      >
        <h1 className="sr-only">RAYAN COUTURE VIP DESIGN</h1>

        <div className="glass-crystal inline-flex items-center justify-center rounded-2xl p-1.5 shadow-lg">
          <a
            href="#creations"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#101D35] px-5 py-2 text-xs font-semibold tracking-wide text-[#FAF7F2] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#243B60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
          >
            Découvrir nos créations
            <ArrowDownRight className="h-3.5 w-3.5 text-[#E8D7C2]" aria-hidden="true" />
          </a>
        </div>
      </motion.div>

      {/* Smooth Scroll Bridge Indicator into Section 2 */}
      <motion.a
        href="#presentation"
        aria-label="Passer à la section présentation"
        style={{ opacity: contentOpacity }}
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="mt-4 relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#A8754F]/35 bg-[#FAF7F2]/85 text-[#101D35] backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
      >
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </motion.a>
    </section>
  );
};

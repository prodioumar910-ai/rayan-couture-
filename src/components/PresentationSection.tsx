import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { CoutureImage } from './CoutureImage';

const SAVOIR_FAIRE_TITLES = [
  'Coupe sur-mesure',
  'Broderie d’art',
  'Étoffes d’exception',
  'Finitions main',
  'Créations d’apparat',
  'Savoir-faire d’atelier',
];

export const PresentationSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });
  const galleryY = useTransform(smoothProgress, [0, 1], [28, -28]);
  const titlesY = useTransform(smoothProgress, [0, 1], [-18, 22]);

  return (
    <section
      ref={sectionRef}
      id="presentation"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div>
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2
            className="font-serif text-[clamp(2rem,4vw,3.1rem)] font-semibold tracking-[0.04em] text-[#101D35]"
            style={{ textWrap: 'balance' }}
          >
            L’UNIVERS RAYAN COUTURE
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 h-[2px] w-28 origin-left bg-gradient-to-r from-[#A8754F] via-[#D83E5C]/70 to-transparent"
          />
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <motion.div
            style={{ y: galleryY }}
            className="grid grid-cols-12 gap-4 sm:gap-5 lg:col-span-7 will-change-transform"
          >
            <motion.div
              initial={{ opacity: 0, y: 42, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="glass-crystal-subtle col-span-12 overflow-hidden rounded-2xl p-2.5"
            >
              <div className="relative aspect-[5/4] w-full overflow-hidden rounded-xl bg-[#18261B]">
                <img
                  src="/assets/aistudio/8F9B6F27-A363-46EC-A443-B0DFFDD5E011_47055ffd.png"
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-55 blur-2xl"
                />
                <CoutureImage
                  src="/assets/aistudio/8F9B6F27-A363-46EC-A443-B0DFFDD5E011_47055ffd.png"
                  alt="Trio prestige Rayan Couture : tuniques brodées crème, ivoire et blanc en studio"
                  fallbackTitle="Collection Trio Prestige"
                  className="relative z-10 h-full w-full object-contain object-center transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -32, y: 32, scale: 0.94 }}
              whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="glass-crystal-subtle col-span-7 overflow-hidden rounded-2xl p-2.5"
            >
              <div className="aspect-[2/3] w-full overflow-hidden rounded-xl bg-[#14171C]">
                <CoutureImage
                  src="/assets/aistudio/3A3AE4D6-7462-4AA7-A1DB-72B8C747352F_bd4f9b9e.png"
                  alt="Duo élégance Rayan Couture : ensemble crème brodé et grand boubou bleu royal devant miroir d’atelier"
                  fallbackTitle="Duo Crème & Bleu Royal"
                  className="h-full w-full object-contain object-center transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 32, y: 32, scale: 0.94 }}
              whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.85, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="glass-crystal-subtle col-span-5 self-end overflow-hidden rounded-2xl p-2.5"
            >
              <div className="aspect-[2/3] w-full overflow-hidden rounded-xl bg-[#14171C]">
                <CoutureImage
                  src="/assets/aistudio/AB5BE9FE-8F48-4BE2-92FA-6A0E12AF29DA_3b8bf6a5.png"
                  alt="Duo d’apparat Rayan Couture : grand boubou bleu ciel brodé corail-or et boubou ivoire à arabesques dorées"
                  fallbackTitle="Duo Azur & Blanc Or"
                  className="h-full w-full object-contain object-center transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* No subtitles below — only clean horizontally animated small titles */}
          <motion.div
            style={{ y: titlesY }}
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center overflow-hidden lg:col-span-5 will-change-transform"
          >
            <div className="relative overflow-hidden border-y border-[#A8754F]/25 py-5">
              <div className="animate-horizontal-titles flex w-max items-center gap-8 whitespace-nowrap">
                {[...SAVOIR_FAIRE_TITLES, ...SAVOIR_FAIRE_TITLES].map((title, idx) => (
                  <div key={`${title}-${idx}`} className="inline-flex items-center gap-8">
                    <span className="font-serif text-xl font-semibold tracking-wide text-[#101D35] sm:text-2xl">
                      {title}
                    </span>
                    <span className="text-sm text-[#A8754F]" aria-hidden="true">
                      ·
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-4 overflow-hidden border-b border-[#A8754F]/20 pb-5">
              <div
                className="animate-horizontal-titles flex w-max items-center gap-8 whitespace-nowrap"
                style={{ animationDirection: 'reverse', animationDuration: '28s' }}
              >
                {[...SAVOIR_FAIRE_TITLES.slice().reverse(), ...SAVOIR_FAIRE_TITLES.slice().reverse()].map(
                  (title, idx) => (
                    <div key={`rev-${title}-${idx}`} className="inline-flex items-center gap-8">
                      <span className="font-serif text-lg font-medium tracking-wide text-[#243B60] sm:text-xl">
                        {title}
                      </span>
                      <span className="text-sm text-[#D83E5C]" aria-hidden="true">
                        ·
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

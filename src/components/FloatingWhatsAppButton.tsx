import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { buildWhatsAppUrl } from '../data/atelierConfig';

export const FloatingWhatsAppButton: React.FC = () => {
  const whatsappHref = buildWhatsAppUrl(
    'Bonjour Rayan Couture VIP Design, je souhaite échanger avec votre atelier.'
  );

  const { scrollY } = useScroll();
  const smoothScroll = useSpring(scrollY, { stiffness: 140, damping: 24, mass: 0.4 });
  const gentleFloat = useTransform(smoothScroll, (v) => Math.sin(v * 0.008) * 4);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      style={{ y: gentleFloat }}
      className="fixed right-4 bottom-5 z-40 sm:right-7 sm:bottom-7 will-change-transform"
    >
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter Rayan Couture sur WhatsApp"
        className="group relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.55)] transition-transform duration-300 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-[#25D366]/45 animate-ping [animation-duration:3.2s]"
        />

        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="relative h-7 w-7"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.592 4.46 1.716 6.404L3.2 28.8l6.544-1.716a12.744 12.744 0 0 0 6.26 1.632h.005c7.055 0 12.795-5.742 12.795-12.8 0-3.418-1.33-6.632-3.748-9.05A12.72 12.72 0 0 0 16.004 3.2Zm7.454 18.215c-.315.887-1.833 1.696-2.546 1.801-.65.097-1.472.138-2.374-.148-.548-.174-1.25-.406-2.15-.794-3.784-1.634-6.256-5.442-6.444-5.692-.189-.25-1.539-2.047-1.539-3.905 0-1.857.973-2.771 1.318-3.149.345-.377.754-.472 1.005-.472.251 0 .502.002.722.013.232.011.543-.088.85.649.314.756 1.069 2.607 1.163 2.796.094.188.157.408.031.659-.125.251-.188.408-.376.628-.188.22-.396.491-.566.659-.188.188-.384.393-.165.77.22.377.977 1.612 2.098 2.612 1.442 1.287 2.658 1.686 3.035 1.874.377.189.597.157.817-.094.22-.251.943-1.099 1.194-1.476.251-.377.503-.314.849-.189.345.126 2.198 1.036 2.575 1.225.377.189.628.283.722.44.094.157.094.91-.221 1.797Z" />
        </svg>
      </a>
    </motion.div>
  );
};

import React from 'react';
import { motion } from 'motion/react';
import { CoutureImage } from './CoutureImage';

interface ClientShowcaseItem {
  src: string;
  alt: string;
  fallbackTitle: string;
}

const SATISFIED_CLIENTS: ClientShowcaseItem[] = [
  {
    src: '/assets/aistudio/07209e00-39c1-4303-bfd2-67d9c1d904be_b26d5971.jpeg',
    alt: 'Client satisfait à l’atelier Rayan Couture en ensemble beige à empiècement noir',
    fallbackTitle: 'Client Rayan Couture',
  },
  {
    src: '/assets/aistudio/d7a9cb77-ca7d-444f-8134-81d80ac510a3_55eb8e1f.jpeg',
    alt: 'Client satisfait à l’atelier en grand boubou gris perle brodé noir',
    fallbackTitle: 'Client Rayan Couture',
  },
  {
    src: '/assets/aistudio/1aa2354b-df56-46d6-aa2a-6d5215b0c216_f88bbe13.jpeg',
    alt: 'Client satisfait en ensemble bicolore sable et camel à découpes courbes',
    fallbackTitle: 'Client Rayan Couture',
  },
  {
    src: '/assets/aistudio/341ded91-69c9-40e3-99b9-cf299785cdf9_b28e5a33.jpeg',
    alt: 'Client satisfait en ensemble doré à rayures texturées et col brodé',
    fallbackTitle: 'Client Rayan Couture',
  },
  {
    src: '/assets/aistudio/15d3098e-ecbc-430a-83ac-648268c5fc97_4c75b551.jpeg',
    alt: 'Client satisfait en tunique longue beige à ganse marron',
    fallbackTitle: 'Client Rayan Couture',
  },
  {
    src: '/assets/aistudio/1a30a978-bb73-4c90-8d3d-d972ea3d846a_f93f3ae0.jpeg',
    alt: 'Client satisfait donnant son approbation à l’atelier en ensemble bicolore sable et camel',
    fallbackTitle: 'Client Rayan Couture',
  },
  {
    src: '/assets/aistudio/74634627-965c-46b8-ab01-3481c74c7b06_7f63c8c6.jpeg',
    alt: 'Client satisfait en tunique longue bleu glacier à cordon blanc',
    fallbackTitle: 'Client Rayan Couture',
  },
  {
    src: '/assets/aistudio/f626c9e1-a568-416a-91cb-b81e3c33b99e_bf7cf30d.jpeg',
    alt: 'Client satisfait en ensemble beige à empiècement bleu nuit et poche graphique',
    fallbackTitle: 'Client Rayan Couture',
  },
  {
    src: '/assets/aistudio/4b0b78a6-0840-45b0-92a8-94a2b44cda90_b79ae93a.jpeg',
    alt: 'Client satisfait devant le logo Rayan Couture en ensemble olive et crème',
    fallbackTitle: 'Client Rayan Couture',
  },
  {
    src: '/assets/aistudio/7bcfbd9a-4190-47f3-96be-65c9e7584de2_b60bfa9a.jpeg',
    alt: 'Client satisfait à l’atelier en ensemble gris anthracite à encolure brodée',
    fallbackTitle: 'Client Rayan Couture',
  },
];

export const PresentationSection: React.FC = () => {
  const trackItems = [...SATISFIED_CLIENTS, ...SATISFIED_CLIENTS];

  return (
    <section
      id="presentation"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      >
        <h2
          className="font-sans text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-tight tracking-[-0.015em] text-[#101D35]"
          style={{ textWrap: 'balance' }}
        >
          Ils sont satisfaits de nos créations
        </h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 h-[2px] w-28 origin-left bg-gradient-to-r from-[#A8754F] via-[#D83E5C]/70 to-transparent"
        />
      </motion.div>

      {/* Auto-Scrolling Horizontal Showcase of All 10 Satisfied Clients */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative mt-10 overflow-hidden"
      >
        {/* Subtle Pearl Edge Fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#FAF7F2] to-transparent sm:w-14"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#FAF7F2] to-transparent sm:w-14"
        />

        <div className="animate-horizontal-clients flex w-max gap-5 py-2 will-change-transform">
          {trackItems.map((item, idx) => (
            <div
              key={`${item.src}-${idx}`}
              className="glass-crystal-subtle w-[64vw] max-w-[260px] shrink-0 overflow-hidden rounded-2xl p-2 sm:w-[250px] lg:w-[270px]"
            >
              <div className="aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#16181D]">
                <CoutureImage
                  src={item.src}
                  alt={item.alt}
                  fallbackTitle={item.fallbackTitle}
                  loading="eager"
                  className="h-full w-full object-contain object-center transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

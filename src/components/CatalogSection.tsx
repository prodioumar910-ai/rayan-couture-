import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Expand, MessageCircle, X } from 'lucide-react';
import {
  CREATIONS_CATALOG,
  type CreationItem,
} from '../data/creations';
import { buildWhatsAppUrl } from '../data/atelierConfig';
import { CoutureImage } from './CoutureImage';

interface CategoryRowProps {
  category: string;
  items: CreationItem[];
  onSelectCreation: (creation: CreationItem) => void;
}

const CategoryHorizontalRow: React.FC<CategoryRowProps> = ({
  category,
  items,
  onSelectCreation,
}) => {
  const rowRef = useRef<HTMLDivElement | null>(null);

  const scrollRow = (direction: 'prev' | 'next') => {
    const el = rowRef.current;
    if (!el) return;
    const distance = Math.min(360, el.clientWidth * 0.75);
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 44, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-4"
    >
      <div className="flex items-center justify-between gap-4 border-b border-[#A8754F]/20 pb-3">
        <h3 className="font-serif text-2xl font-semibold tracking-wide text-[#101D35]">
          {category}
        </h3>

        {items.length > 2 && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollRow('prev')}
              aria-label={`Défiler ${category} vers la gauche`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#A8754F]/30 bg-white/70 text-[#101D35] backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRow('next')}
              aria-label={`Défiler ${category} vers la droite`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#A8754F]/30 bg-white/70 text-[#101D35] backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Horizontal Row of Creations */}
      <div
        ref={rowRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
      >
        {items.map((creation) => (
          <article
            key={creation.id}
            className="group w-[74vw] max-w-[310px] shrink-0 snap-start sm:w-[290px] lg:w-[320px]"
          >
            <button
              type="button"
              onClick={() => onSelectCreation(creation)}
              aria-label={`Agrandir ${creation.name}`}
              className="glass-crystal-subtle relative w-full overflow-hidden rounded-2xl p-2.5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#A8754F]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
            >
              <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl bg-[#141A24]">
                <CoutureImage
                  src={creation.image}
                  alt={creation.alt}
                  fallbackTitle={creation.name}
                  className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#101D35]/85 text-[#FAF7F2] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </div>

              <div className="px-1.5 pt-4 pb-1.5">
                <h4 className="font-serif text-xl font-semibold text-[#101D35]">
                  {creation.name}
                </h4>
              </div>
            </button>
          </article>
        ))}
      </div>
    </motion.div>
  );
};

interface CatalogSectionProps {
  onOpenOtherModels: () => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({ onOpenOtherModels }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const groupedRows = useMemo(() => {
    const groups: { category: string; items: CreationItem[] }[] = [];
    const seen: Record<string, number> = {};

    for (const item of CREATIONS_CATALOG) {
      if (seen[item.category] === undefined) {
        seen[item.category] = groups.length;
        groups.push({ category: item.category, items: [item] });
      } else {
        groups[seen[item.category]].items.push(item);
      }
    }
    return groups;
  }, []);

  const selectedCreation: CreationItem | null =
    selectedIndex !== null && CREATIONS_CATALOG[selectedIndex]
      ? CREATIONS_CATALOG[selectedIndex]
      : null;

  const handleSelectCreation = useCallback((creation: CreationItem) => {
    const idx = CREATIONS_CATALOG.findIndex((item) => item.id === creation.id);
    if (idx !== -1) setSelectedIndex(idx);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || CREATIONS_CATALOG.length === 0) return null;
      return (prev - 1 + CREATIONS_CATALOG.length) % CREATIONS_CATALOG.length;
    });
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || CREATIONS_CATALOG.length === 0) return null;
      return (prev + 1) % CREATIONS_CATALOG.length;
    });
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose();
      if (event.key === 'ArrowLeft') handlePrev();
      if (event.key === 'ArrowRight') handleNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  return (
    <section
      id="creations"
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
            NOS CRÉATIONS
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 h-[2px] w-28 origin-left bg-gradient-to-r from-[#A8754F] via-[#D83E5C]/70 to-transparent"
          />
        </motion.div>

        {/* Different horizontal rows organized by category */}
        <div className="mt-10 space-y-12">
          {groupedRows.map((group) => (
            <React.Fragment key={group.category}>
              <CategoryHorizontalRow
                category={group.category}
                items={group.items}
                onSelectCreation={handleSelectCreation}
              />

              {group.category === 'Collection Contemporaine Urbaine' && (
                <div className="flex justify-center pt-4">
                  <div className="relative inline-flex items-center justify-center">
                    {/* Expanding Bronze & Crimson Glow Halo */}
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: [1, 1.16, 1.24], opacity: [0.55, 0.22, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                      className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#A8754F]/75"
                    />

                    <button
                      type="button"
                      onClick={onOpenOtherModels}
                      className="btn-autre-model-vibrate group relative inline-flex min-h-[54px] items-center gap-3.5 overflow-hidden rounded-2xl border border-[#A8754F]/85 bg-gradient-to-r from-[#101D35] via-[#243B60] to-[#101D35] px-9 py-3.5 text-base font-semibold tracking-[0.06em] text-[#FAF7F2] shadow-[0_16px_38px_-10px_rgba(16,29,53,0.55),0_0_24px_-4px_rgba(168,117,79,0.4)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#101D35] will-change-transform"
                    >
                      {/* Light Sweep Shimmer */}
                      <motion.span
                        aria-hidden="true"
                        animate={{ x: ['-140%', '240%'] }}
                        transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1.4, ease: 'easeInOut' }}
                        className="pointer-events-none absolute inset-y-0 left-0 w-20 -skew-x-12 bg-gradient-to-r from-transparent via-[#E8D7C2]/35 to-transparent"
                      />

                      <span className="relative h-2 w-2 rounded-full bg-[#D83E5C] shadow-[0_0_10px_rgba(216,62,92,0.95)]" aria-hidden="true" />
                      <span className="relative">Autre Model</span>
                      <motion.span
                        aria-hidden="true"
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                        className="relative inline-flex"
                      >
                        <ArrowRight className="h-4 w-4 text-[#E8D7C2]" />
                      </motion.span>
                    </button>
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedCreation && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCreation.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101D35]/80 p-4 backdrop-blur-md sm:p-6"
          onClick={handleClose}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#E8D7C2]/35 bg-[#FAF7F2] shadow-2xl md:grid md:grid-cols-12"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Fermer l’aperçu"
              className="absolute top-4 right-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#101D35]/85 text-[#FAF7F2] transition-colors hover:bg-[#D83E5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex items-center justify-center bg-[#101D35]/5 md:col-span-7">
              <div className="h-[48vh] w-full md:h-[78vh]">
                <CoutureImage
                  src={selectedCreation.image}
                  alt={selectedCreation.alt}
                  fallbackTitle={selectedCreation.name}
                  loading="eager"
                  className="h-full w-full object-contain p-3 sm:p-5"
                />
              </div>

              {CREATIONS_CATALOG.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Création précédente"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/85 text-[#101D35] shadow-md backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Création suivante"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/85 text-[#101D35] shadow-md backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between overflow-y-auto p-6 sm:p-8 md:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#A8754F]">
                  <span>{selectedCreation.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {selectedIndex + 1} / {CREATIONS_CATALOG.length}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#101D35]">
                  {selectedCreation.name}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#243B60] sm:text-base">
                  {selectedCreation.description}
                </p>

                {selectedCreation.fabricNote && (
                  <p className="mt-5 border-t border-[#A8754F]/20 pt-4 text-xs font-medium text-[#243B60]">
                    {selectedCreation.fabricNote}
                  </p>
                )}
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Bonjour Rayan Couture VIP Design, je souhaite des informations sur la création « ${selectedCreation.name} ».`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl bg-[#101D35] px-5 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#243B60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
                >
                  <MessageCircle className="h-4 w-4 text-[#E8D7C2]" aria-hidden="true" />
                  Demander sur WhatsApp
                </a>

                {CREATIONS_CATALOG.length > 1 && (
                  <div className="flex items-center justify-between pt-2 text-xs font-medium text-[#243B60]">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-lg px-2 py-1 hover:text-[#101D35]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Précédente
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-lg px-2 py-1 hover:text-[#101D35]"
                    >
                      Suivante
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

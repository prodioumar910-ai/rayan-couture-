import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ChevronLeft, ChevronRight, Expand, MessageCircle, X } from 'lucide-react';
import {
  ALL_OTHER_MODEL_ITEMS,
  OTHER_MODEL_ROWS,
  type OtherModelItem,
} from '../data/otherModels';
import { buildWhatsAppUrl } from '../data/atelierConfig';
import { CoutureImage } from './CoutureImage';

interface OtherModelsPageProps {
  onBackHome: () => void;
}

export const OtherModelsPage: React.FC<OtherModelsPageProps> = ({ onBackHome }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem: OtherModelItem | null =
    selectedIndex !== null && ALL_OTHER_MODEL_ITEMS[selectedIndex]
      ? ALL_OTHER_MODEL_ITEMS[selectedIndex]
      : null;

  const handleSelectItem = useCallback((item: OtherModelItem) => {
    const idx = ALL_OTHER_MODEL_ITEMS.findIndex((entry) => entry.id === item.id);
    if (idx !== -1) setSelectedIndex(idx);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || ALL_OTHER_MODEL_ITEMS.length === 0) return null;
      return (prev - 1 + ALL_OTHER_MODEL_ITEMS.length) % ALL_OTHER_MODEL_ITEMS.length;
    });
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || ALL_OTHER_MODEL_ITEMS.length === 0) return null;
      return (prev + 1) % ALL_OTHER_MODEL_ITEMS.length;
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
    <section className="mx-auto max-w-7xl px-4 pt-24 pb-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#A8754F]/35 bg-white/80 px-4 py-2 text-xs font-semibold tracking-wide text-[#101D35] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
            >
              <ArrowLeft className="h-4 w-4 text-[#A8754F]" aria-hidden="true" />
              Retour aux créations
            </button>

            <h1
              className="mt-5 font-serif text-[clamp(2rem,4vw,3.1rem)] font-semibold tracking-[0.04em] text-[#101D35]"
              style={{ textWrap: 'balance' }}
            >
              AUTRE MODEL
              <span className="sr-only">
                {' '}– Galerie de tenues sur-mesure, ensembles et grands boubous par Rayan Couture VIP Design à Bamako
              </span>
            </h1>
            <div className="mt-3 h-[2px] w-28 bg-gradient-to-r from-[#A8754F] via-[#D83E5C]/70 to-transparent" />
          </div>
        </div>

        {/* 5 Horizontal Alternating Auto-Scrolling Rows (7 images per row) */}
        <div className="mt-10 space-y-8">
          {OTHER_MODEL_ROWS.map((row) => {
            const loopItems = [...row.items, ...row.items];
            const animClass =
              row.direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right';

            return (
              <div key={row.id} className="relative overflow-hidden py-1">
                {/* Soft Pearl Left & Right Fades */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[#FAF7F2] to-transparent sm:w-12"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[#FAF7F2] to-transparent sm:w-12"
                />

                <div
                  className={`${animClass} flex w-max gap-4 sm:gap-5 will-change-transform`}
                  style={{ animationDuration: `${row.durationSec}s` }}
                >
                  {loopItems.map((item, idx) => (
                    <article
                      key={`${row.id}-${item.id}-${idx}`}
                      className="group w-[58vw] max-w-[235px] shrink-0 sm:w-[230px] lg:w-[250px]"
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectItem(item)}
                        aria-label={`Agrandir ${item.name}`}
                        className="glass-crystal-subtle relative w-full overflow-hidden rounded-2xl p-2 text-left transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
                      >
                        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#16181D]">
                          <CoutureImage
                            src={item.image}
                            alt={item.alt}
                            fallbackTitle={item.name}
                            loading="eager"
                            className="h-full w-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute right-2.5 bottom-2.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#101D35]/85 text-[#FAF7F2] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                          >
                            <Expand className="h-4 w-4" />
                          </span>
                        </div>
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Fullscreen Lightbox Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101D35]/80 p-4 backdrop-blur-md sm:p-6"
          onClick={handleClose}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#E8D7C2]/35 bg-[#FAF7F2] shadow-2xl md:grid md:grid-cols-12"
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
              <div className="h-[50vh] w-full md:h-[76vh]">
                <CoutureImage
                  src={selectedItem.image}
                  alt={selectedItem.alt}
                  fallbackTitle={selectedItem.name}
                  loading="eager"
                  className="h-full w-full object-contain p-3 sm:p-5"
                />
              </div>

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Modèle précédent"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/85 text-[#101D35] shadow-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Modèle suivant"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/85 text-[#101D35] shadow-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col justify-between overflow-y-auto p-6 sm:p-8 md:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#A8754F]">
                  <span>Autre Model</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {selectedIndex + 1} / {ALL_OTHER_MODEL_ITEMS.length}
                  </span>
                </div>

                <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#101D35]">
                  {selectedItem.name}
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-[#243B60] sm:text-base">
                  {selectedItem.alt}. Confection sur-mesure disponible à l’atelier Rayan Couture VIP Design.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Bonjour Rayan Couture VIP Design, je souhaite des informations sur le modèle « ${selectedItem.name} ».`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl bg-[#101D35] px-5 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#243B60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
                >
                  <MessageCircle className="h-4 w-4 text-[#E8D7C2]" aria-hidden="true" />
                  Demander sur WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

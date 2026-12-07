import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';

export const FaqSection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const [isPaused, setIsPaused] = useState(false);

  const toggleQuestion = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const scrollTrack = (direction: 'prev' | 'next') => {
    const container = trackRef.current;
    if (!container) return;
    const step = Math.min(380, container.clientWidth * 0.8);
    container.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  // Smooth gentle horizontal glide that pauses when hovered, focused, or while reading an open answer
  useEffect(() => {
    const container = trackRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || isPaused || openId !== null) return;

    let animationId: number;
    let lastTime = performance.now();

    const step = (now: number) => {
      const delta = now - lastTime;
      lastTime = now;

      if (container.scrollWidth > container.clientWidth) {
        const nextScroll = container.scrollLeft + delta * 0.025;
        if (nextScroll >= container.scrollWidth - container.clientWidth - 1) {
          container.scrollLeft = 0;
        } else {
          container.scrollLeft = nextScroll;
        }
      }
      animationId = requestAnimationFrame(step);
    };

    animationId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused, openId]);

  return (
    <section
      id="faq"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 42, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              className="font-serif text-[clamp(2rem,4vw,3.1rem)] font-semibold tracking-[0.04em] text-[#101D35]"
              style={{ textWrap: 'balance' }}
            >
              VOS QUESTIONS, NOS RÉPONSES
            </h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 h-[2px] w-28 origin-left bg-gradient-to-r from-[#A8754F] via-[#D83E5C]/70 to-transparent"
            />
          </div>

          {/* Manual Horizontal Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              aria-label="Questions précédentes"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#A8754F]/30 bg-white/75 text-[#101D35] backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              aria-label="Questions suivantes"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#A8754F]/30 bg-white/75 text-[#101D35] backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Glass Card Track */}
        <motion.div
          ref={trackRef}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="glass-crystal w-[85vw] max-w-[360px] shrink-0 snap-start rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5 sm:w-[350px]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleQuestion(item.id)}
                  className="flex w-full items-start justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#101D35]"
                >
                  <div>
                    <span className="text-xs font-medium tracking-wider text-[#A8754F]">
                      {item.topic}
                    </span>
                    <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#101D35]">
                      {item.question}
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150 ${
                      isOpen
                        ? 'border-[#101D35] bg-[#101D35] text-[#FAF7F2]'
                        : 'border-[#A8754F]/35 bg-white/70 text-[#101D35]'
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                {isOpen && (
                  <p className="mt-4 border-t border-[#A8754F]/20 pt-4 text-sm leading-relaxed text-[#243B60]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
};

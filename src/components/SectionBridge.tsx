import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

export const SectionBridge: React.FC = () => {
  const bridgeRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: bridgeRef,
    offset: ['start 92%', 'end 12%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 22,
    mass: 0.45,
  });

  // Dramatic expanding golden/bronze couture lines & ambient wash
  const lineScaleX = useTransform(smoothProgress, [0.05, 0.52, 0.95], [0.05, 1, 0.35]);
  const lineOpacity = useTransform(smoothProgress, [0, 0.35, 0.65, 1], [0.15, 1, 1, 0.25]);
  const sweepX = useTransform(smoothProgress, [0.1, 0.9], ['-120%', '120%']);

  // Outer & inner counter-rotating crystal prisms
  const outerRotate = useTransform(smoothProgress, [0, 1], [0, 180]);
  const innerRotate = useTransform(smoothProgress, [0, 1], [45, -135]);
  const medallionScale = useTransform(smoothProgress, [0, 0.5, 1], [0.55, 1.25, 0.65]);

  // Flanking crystal facets converging toward the center prism
  const leftFacetX = useTransform(smoothProgress, [0.05, 0.5, 0.95], [-72, 0, -40]);
  const rightFacetX = useTransform(smoothProgress, [0.05, 0.5, 0.95], [72, 0, 40]);
  const auraScale = useTransform(smoothProgress, [0, 0.5, 1], [0.6, 1.35, 0.7]);
  const auraOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.08, 0.55, 0.1]);

  return (
    <div
      ref={bridgeRef}
      aria-hidden="true"
      className="relative mx-auto flex max-w-6xl items-center justify-center overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
    >
      {/* Ambient Pearl & Bronze Radial Bloom */}
      <motion.div
        style={{ scale: auraScale, opacity: auraOpacity }}
        className="pointer-events-none absolute h-24 w-72 rounded-full bg-gradient-to-r from-[#E8D7C2]/55 via-[#A8754F]/30 to-[#243B60]/20 blur-2xl will-change-transform"
      />

      <div className="relative flex w-full items-center gap-3 sm:gap-5">
        {/* Left Expanding Luminous Line */}
        <motion.div
          style={{ scaleX: lineScaleX, opacity: lineOpacity }}
          className="relative h-[1.5px] flex-1 origin-right overflow-hidden bg-gradient-to-r from-transparent via-[#A8754F]/55 to-[#101D35]/70 will-change-transform"
        >
          <motion.span
            style={{ x: sweepX }}
            className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white to-transparent opacity-90 will-change-transform"
          />
        </motion.div>

        {/* Left Converging Facet */}
        <motion.span
          style={{ x: leftFacetX, opacity: lineOpacity }}
          className="h-2 w-2 shrink-0 rotate-45 border border-[#A8754F] bg-[#FAF7F2] shadow-[0_0_10px_rgba(168,117,79,0.5)] will-change-transform"
        />

        {/* Central Counter-Rotating Double Crystal Prism */}
        <motion.div
          style={{ scale: medallionScale, opacity: lineOpacity }}
          className="relative flex h-11 w-11 shrink-0 items-center justify-center will-change-transform"
        >
          <motion.span
            style={{ rotate: outerRotate }}
            className="absolute h-8 w-8 rounded-[4px] border border-[#A8754F]/85 bg-white/45 backdrop-blur-sm shadow-[0_0_24px_rgba(168,117,79,0.38)] will-change-transform"
          />
          <motion.span
            style={{ rotate: innerRotate }}
            className="absolute h-5 w-5 rounded-[2px] border border-[#101D35]/75 bg-gradient-to-br from-[#E8D7C2] via-[#FAF7F2] to-[#A8754F]/55 shadow-sm will-change-transform"
          />
          <span className="relative h-1.5 w-1.5 rounded-full bg-[#D83E5C] shadow-[0_0_8px_rgba(216,62,92,0.8)]" />
        </motion.div>

        {/* Right Converging Facet */}
        <motion.span
          style={{ x: rightFacetX, opacity: lineOpacity }}
          className="h-2 w-2 shrink-0 rotate-45 border border-[#A8754F] bg-[#FAF7F2] shadow-[0_0_10px_rgba(168,117,79,0.5)] will-change-transform"
        />

        {/* Right Expanding Luminous Line */}
        <motion.div
          style={{ scaleX: lineScaleX, opacity: lineOpacity }}
          className="relative h-[1.5px] flex-1 origin-left overflow-hidden bg-gradient-to-l from-transparent via-[#A8754F]/55 to-[#101D35]/70 will-change-transform"
        >
          <motion.span
            style={{ x: sweepX }}
            className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white to-transparent opacity-90 will-change-transform"
          />
        </motion.div>
      </div>
    </div>
  );
};

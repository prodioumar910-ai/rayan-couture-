import React from 'react';
import { motion } from 'motion/react';

export const SectionBridge: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex max-w-6xl items-center justify-center overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
    >
      {/* Ambient Pearl & Bronze Radial Bloom */}
      <motion.div
        initial={{ opacity: 0, scale: 0.65 }}
        whileInView={{ opacity: 0.45, scale: 1.15 }}
        viewport={{ once: false, amount: 0.35 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute h-20 w-64 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(232,215,194,0.75) 0%, rgba(168,117,79,0.28) 45%, rgba(250,247,242,0) 75%)',
        }}
      />

      <div className="relative flex w-full items-center gap-3 sm:gap-5">
        {/* Left Expanding Luminous Line */}
        <motion.div
          initial={{ scaleX: 0.1, opacity: 0.2 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="h-[1.5px] flex-1 origin-right bg-gradient-to-r from-transparent via-[#A8754F]/55 to-[#101D35]/70"
        />

        {/* Left Converging Facet */}
        <motion.span
          initial={{ x: -32, opacity: 0, rotate: 0 }}
          whileInView={{ x: 0, opacity: 1, rotate: 45 }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="h-2 w-2 shrink-0 border border-[#A8754F] bg-[#FAF7F2] shadow-[0_0_10px_rgba(168,117,79,0.45)]"
        />

        {/* Central Counter-Rotating Double Crystal Prism */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0.25 }}
          whileInView={{ scale: 1.1, opacity: 1 }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex h-11 w-11 shrink-0 items-center justify-center"
        >
          <motion.span
            initial={{ rotate: 0 }}
            whileInView={{ rotate: 135 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="absolute h-8 w-8 rounded-[4px] border border-[#A8754F]/85 bg-white/55 shadow-[0_0_20px_rgba(168,117,79,0.3)]"
          />
          <motion.span
            initial={{ rotate: 45 }}
            whileInView={{ rotate: -90 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="absolute h-5 w-5 rounded-[2px] border border-[#101D35]/75 bg-gradient-to-br from-[#E8D7C2] via-[#FAF7F2] to-[#A8754F]/55 shadow-sm"
          />
          <span className="relative h-1.5 w-1.5 rounded-full bg-[#D83E5C] shadow-[0_0_8px_rgba(216,62,92,0.8)]" />
        </motion.div>

        {/* Right Converging Facet */}
        <motion.span
          initial={{ x: 32, opacity: 0, rotate: 0 }}
          whileInView={{ x: 0, opacity: 1, rotate: 45 }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="h-2 w-2 shrink-0 border border-[#A8754F] bg-[#FAF7F2] shadow-[0_0_10px_rgba(168,117,79,0.45)]"
        />

        {/* Right Expanding Luminous Line */}
        <motion.div
          initial={{ scaleX: 0.1, opacity: 0.2 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="h-[1.5px] flex-1 origin-left bg-gradient-to-l from-transparent via-[#A8754F]/55 to-[#101D35]/70"
        />
      </div>
    </div>
  );
};

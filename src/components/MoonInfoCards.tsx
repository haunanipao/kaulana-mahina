import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from './Button';

interface Moon {
  id: number;
  name: string;
  traditional: string;
  historicalContext: string;
}

interface MoonInfoCardsProps {
  moon: Moon;
}

export const MoonInfoCards = ({ moon }: MoonInfoCardsProps) => {
  return (
    <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10 px-5 md:px-10 mt-10 md:-mt-10">
      {/* Traditional Meaning */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`desc-${moon.id}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden liquid-glass border-white/10 rounded-3xl p-5 md:p-10 group"
          >
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[var(--color-accent-soft)]/50 to-transparent opacity-50" />
          <h3 className="relative z-10 flex items-center gap-3 text-xl md:text-2xl font-body text-white font-semibold mb-5">
            Traditional Time Keeping
          </h3>
          <p className="relative z-10 text-white/80 text-base md:text-lg font-light leading-relaxed">
            {moon.traditional}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Historical Context */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`context-${moon.id}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative overflow-hidden liquid-glass border-[var(--color-accent-soft)]/30 rounded-3xl p-5 md:p-10"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[var(--color-accent-soft)]/50 to-transparent opacity-50" />
          <h3 className="relative z-10 flex items-center gap-3 text-xl md:text-2xl font-body text-white font-semibold mb-5">
            This Moon in History
          </h3>
          <p className="relative z-10 text-white/90 text-base md:text-lg leading-relaxed whitespace-pre-wrap">
            {moon.historicalContext}
          </p>
          {/* <Button
            label={moon.linkText}
            href={moon.link}
            icon="arrow"
            variant="ghost"
            size="sm"          
            className="mt-5 shadow-orb-hover "
          /> */}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
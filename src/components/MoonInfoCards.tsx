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
    <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10 px-5 md:px-10 mt-10 md:-mt-10">
      {/* Traditional Meaning */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`desc-${moon.id}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden liquid-glass border-white/10 rounded-3xl p-6 md:p-10 group min-h-[350px] flex flex-col"
          >
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[var(--color-accent-soft)]/20 to-transparent opacity-50" />
          <h3 className="relative z-10 flex items-center gap-3 text-xl md:text-2xl font-body text-white font-semibold mb-5">
            Traditional Time Keeping
          </h3>
          <div className="relative z-10 flex-1 overflow-y-auto pr-2 custom-scrollbar">
            <p className="text-white/80 text-base md:text-lg font-body font-light leading-relaxed">
              {moon.traditional}
            </p>
          </div>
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
          className="relative overflow-hidden liquid-glass border-[var(--color-accent-soft)]/30 rounded-3xl p-6 md:p-10 min-h-[350px] flex flex-col"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[var(--color-accent-soft)]/20 to-transparent opacity-50" />
          <h3 className="relative z-10 flex items-center gap-3 text-xl md:text-2xl font-body text-white font-semibold mb-5">
            This Moon in History
          </h3>
          <div className="relative z-10 flex-1 overflow-y-auto pr-2 custom-scrollbar">
            <p className="text-white/90 text-base md:text-lg font-body font-light leading-relaxed whitespace-pre-wrap">
              {moon.historicalContext}
            </p>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-[#0a0514]/40 to-transparent pointer-events-none z-20" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
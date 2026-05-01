import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Info } from "lucide-react";

interface Moon {
  id: number;
  name: string;
  description: string;
  modernContext: string;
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
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[var(--color-accent-soft)]/5 to-transparent opacity-50" />
          <h3 className="relative z-10 flex items-center gap-3 text-xl md:text-2xl font-['Montserrat_Alternates',sans-serif] text-white font-semibold mb-5">
            <span className="w-10 h-[2px] bg-white"></span>
            Traditional Meaning
          </h3>
          <p className="relative z-10 text-white/80 text-base md:text-lg font-light leading-relaxed">
            {moon.description}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Modern Context */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`context-${moon.id}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative overflow-hidden liquid-glass border-[var(--color-accent-soft)]/30 rounded-3xl p-5 md:p-10"
        >
          <div className="absolute top-0 right-0 w-25 h-25 rounded-full bg-[var(--color-accent-soft)]/10 blur-[50px]" />
          <h3 className="relative z-10 flex items-center gap-3 text-xl md:text-2xl font-['Montserrat_Alternates',sans-serif] text-white font-semibold mb-5">
            <Info className="text-[var(--color-accent-soft)]" size={24} strokeWidth={2} />
            Modern Context
          </h3>
          <p className="relative z-10 text-white/90 text-base md:text-lg leading-relaxed">
            {moon.modernContext}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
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
    <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 px-6 z-10 relative mt-8 md:-mt-12">
      {/* Traditional Meaning */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`desc-${moon.id}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="liquid-glass border-white/10 rounded-3xl p-6 md:p-8 relative overflow-hidden group"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[var(--color-accent-soft)]/5 to-transparent opacity-50" />
          <h3 className="text-xl md:text-2xl font-['Montserrat_Alternates',sans-serif] text-white font-semibold mb-4 flex items-center gap-3 relative z-10">
            <span className="w-8 h-[2px] bg-white"></span>
            Traditional Meaning
          </h3>
          <p className="text-white/80 leading-relaxed text-base md:text-lg font-light relative z-10">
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
          className="liquid-glass border-[var(--color-accent-soft)]/30 rounded-3xl p-6 md:p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent-soft)]/10 blur-[60px] rounded-full" />
          <h3 className="text-xl md:text-2xl font-['Montserrat_Alternates',sans-serif] text-white font-semibold mb-4 flex items-center gap-3 relative z-10">
            <Info className="text-[var(--color-accent-soft)]" size={24} strokeWidth={2} />
            Modern Context
          </h3>
          <p className="text-white/90 leading-relaxed text-base md:text-lg relative z-10">
            {moon.modernContext}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
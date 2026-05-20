import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ChevronUp } from 'lucide-react';

interface Moon {
  id: number;
  name: string;
  traditional: string;
  historicalContext: string | string[];
}

interface MoonInfoCardsProps {
  moon: Moon;
}

export const MoonInfoCards = ({ moon }: MoonInfoCardsProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Normalize historicalContext to a single string for length checking and display
  const fullContext = Array.isArray(moon.historicalContext) 
    ? moon.historicalContext.join("") 
    : moon.historicalContext;

  const isLongContent = fullContext.length > 250;
  const displayContent = isExpanded || !isLongContent 
    ? fullContext 
    : fullContext.slice(0, 250) + "...";

  return (
    <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10 px-5 md:px-10 mt-10 md:-mt-10 items-start">
      {/* Traditional Meaning */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`desc-${moon.id}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden liquid-glass border-white/10 rounded-3xl p-6 md:p-10 group flex flex-col"
          >
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[var(--color-accent-soft)]/20 to-transparent opacity-50" />
          <h3 className="relative z-10 flex items-center gap-3 text-xl md:text-2xl font-body text-white font-semibold mb-5">
            Traditional Time Keeping
          </h3>
          <p className="relative z-10 text-white/80 text-base md:text-lg font-body font-light leading-relaxed whitespace-pre-wrap">
            {moon.traditional}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Historical Context with Progressive Disclosure */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`context-${moon.id}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative overflow-hidden liquid-glass border-[var(--color-accent-soft)]/30 rounded-3xl p-6 md:p-10 flex flex-col"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[var(--color-accent-soft)]/20 to-transparent opacity-50" />
          <h3 className="relative z-10 flex items-center gap-3 text-xl md:text-2xl font-body text-white font-semibold mb-5">
            This Moon in History
          </h3>
          
          <div className="relative z-10 flex-1">
            <motion.p 
              layout
              className="text-white/90 text-base md:text-lg font-body font-light leading-relaxed whitespace-pre-wrap"
            >
              {displayContent}
            </motion.p>
            
            {isLongContent && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="relative z-20 mt-4 flex items-center gap-2 text-[var(--color-accent-soft)] hover:text-white transition-colors font-body text-sm font-semibold uppercase tracking-widest group"
              >
                {isExpanded ? (
                  <>Show Less <ChevronUp size={16} className="group-hover:-translate-y-1 transition-transform" /></>
                ) : (
                  <>Read More <ChevronDown size={16} className="group-hover:translate-y-1 transition-transform" /></>
                )}
              </button>
            )}
          </div>
          
          {!isExpanded && isLongContent && (
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#0a0514]/60 to-transparent pointer-events-none z-10" />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

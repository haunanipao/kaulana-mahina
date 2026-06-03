import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ChevronUp } from 'lucide-react';
import { AutoHighlight } from "../utils/hawaiianUtils";
import { formatTime } from "../utils/timeUtils";
import MoonRiseIcon from "../assets/icon-moon-rise.svg";
import MoonSetIcon from "../assets/icon-moon-set.svg";

interface Moon {
  id: number;
  name: string;
  traditional: string;
  historicalContext: string | string[];
}

interface MoonInfoCardsProps {
  moon: Moon;
  moonriseTime?: string | null;
  moonsetTime?: string | null;
  location?: {
    city: string;
    country: string;
  } | null;
}

export const MoonInfoCards = ({ 
  moon, 
  moonriseTime, 
  moonsetTime, 
  location 
}: MoonInfoCardsProps) => {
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
    <div className="relative z-10 w-full max-w-6xl px-5 md:px-10 mt-10 md:-mt-10 flex flex-col gap-10">
      
      {/* Historical Context with Progressive Disclosure */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`context-${moon.id}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden liquid-glass border-[var(--color-accent-soft)]/30 rounded-3xl p-6 md:p-12 flex flex-col w-full"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[var(--color-accent-soft)]/20 to-transparent opacity-50" />
          
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <h3 className="text-2xl md:text-3xl font-body text-white font-semibold">
              This Moon in History
            </h3>
          </div>
          
          <div className="relative z-10 flex-1">
            <AnimatePresence mode="wait">
              <motion.div 
                key={isExpanded ? "expanded" : "collapsed"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="text-white/90 text-lg md:text-xl font-body font-light leading-relaxed whitespace-pre-wrap"
              >
                <AutoHighlight text={displayContent} />
              </motion.div>
            </AnimatePresence>
            
            {isLongContent && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="relative z-20 mt-8 flex items-center gap-2 text-[var(--color-accent-soft)] hover:text-white transition-colors font-body text-base font-semibold uppercase tracking-widest group"
              >
                {isExpanded ? (
                  <>Show Less <ChevronUp size={20} className="group-hover:-translate-y-1 transition-transform" /></>
                ) : (
                  <>Read More <ChevronDown size={20} className="group-hover:translate-y-1 transition-transform" /></>
                )}
              </button>
            )}
          </div>
          
          {!isExpanded && isLongContent && (
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0a0514]/80 to-transparent pointer-events-none z-10" />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};


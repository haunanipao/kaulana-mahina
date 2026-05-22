import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ChevronUp, MapPin } from 'lucide-react';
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

export const MoonInfoCards = ({ moon, moonriseTime, moonsetTime, location }: MoonInfoCardsProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Helper to format 24h to 12h AM/PM
  const formatTime = (timeStr: string | null | undefined) => {
    if (!timeStr || timeStr === "--:--") return "--:--";
    try {
      const [hours, minutes] = timeStr.split(':');
      const h = parseInt(hours);
      const ampm = h >= 12 ? 'PM' : 'AM';
      const h12 = h % 12 || 12;
      return `${h12}:${minutes} ${ampm}`;
    } catch (e) {
      return timeStr;
    }
  };

  const displayRise = formatTime(moonriseTime);
  const displaySet = formatTime(moonsetTime);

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
          <p className="relative z-10 text-white/80 text-base md:text-lg font-body font-light leading-relaxed whitespace-pre-wrap mb-8">
            {moon.traditional}
          </p>

          {/* CELESTIAL TIMING BLOCK */}
          <div className="relative z-10 mt-auto pt-6 border-t border-white/10 flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3 text-[var(--color-accent-soft)]/80">
                  <div 
                    className="w-8 h-8 bg-[var(--color-accent-soft)] transition-all duration-300"
                    style={{ 
                      maskImage: `url(${MoonRiseIcon})`,
                      WebkitMaskImage: `url(${MoonRiseIcon})`,
                      maskRepeat: 'no-repeat',
                      WebkitMaskRepeat: 'no-repeat',
                      maskPosition: 'center',
                      WebkitMaskPosition: 'center',
                      maskSize: 'contain',
                      WebkitMaskSize: 'contain',
                      filter: 'drop-shadow(0 0 10px rgba(212, 80, 150, 0.6))'
                    }}
                  />
                  <span className="text-sm uppercase tracking-[0.3em] font-bold">Moonrise</span>
                </div>
                <span className="text-3xl text-white font-light tabular-nums">
                  {displayRise}
                </span>
              </div>

              <div className="h-16 w-px bg-white/10" />

              <div className="flex flex-col gap-2 items-end text-right">
                <div className="flex items-center gap-3 text-[var(--color-accent-soft)]/80">
                  <span className="text-sm uppercase tracking-[0.3em] font-bold">Moonset</span>
                  <div 
                    className="w-8 h-8 bg-[var(--color-accent-soft)] transition-all duration-300"
                    style={{ 
                      maskImage: `url(${MoonSetIcon})`,
                      WebkitMaskImage: `url(${MoonSetIcon})`,
                      maskRepeat: 'no-repeat',
                      WebkitMaskRepeat: 'no-repeat',
                      maskPosition: 'center',
                      WebkitMaskPosition: 'center',
                      maskSize: 'contain',
                      WebkitMaskSize: 'contain',
                      filter: 'drop-shadow(0 0 10px rgba(212, 80, 150, 0.6))'
                    }}
                  />
                </div>
                <span className="text-3xl text-white font-light tabular-nums">
                  {displaySet}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 text-sm text-white/60 uppercase tracking-[0.2em] font-medium py-3 bg-white/5 rounded-full">
              <MapPin size={20} className="text-[var(--color-accent-soft)]" />
              <span>{location ? `${location.city}, ${location.country}` : "Detecting Location..."}</span>
            </div>
          </div>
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
            <AnimatePresence mode="wait">
              <motion.p 
                key={isExpanded ? "expanded" : "collapsed"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="text-white/90 text-base md:text-lg font-body font-light leading-relaxed whitespace-pre-wrap"
              >
                {displayContent}
              </motion.p>
            </AnimatePresence>
            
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

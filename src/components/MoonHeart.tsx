// MoonHeart.tsx
// This component displays the heart of the moon dial, showing the active moon's image and details.

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { HawaiianTerm } from "./HawaiianTerm";
import { formatTime } from "../utils/timeUtils";
import MoonRiseIcon from "../assets/icon-moon-rise.svg";
import MoonSetIcon from "../assets/icon-moon-set.svg";

interface MoonHeartProps {
  activeMoon: {
    id: number;
    name: string;
    image: string;
    anahulu: string;
  };
  isSouthernHemisphere: boolean;
  location: {
    city: string;
    country: string;
  } | null;
  moonriseTime?: string | null;
  moonsetTime?: string | null;
}

export const MoonHeart = ({ 
  activeMoon, 
  isSouthernHemisphere, 
  location,
  moonriseTime,
  moonsetTime 
}: MoonHeartProps) => {
  const displayRise = formatTime(moonriseTime);
  const displaySet = formatTime(moonsetTime);

  // Split anahulu to handle potential highlight (e.g., "Hoʻonui/Growing")
  const anahuluTerm = activeMoon.anahulu.split('/')[0].toLowerCase();

  return (
    <div className="absolute z-5 flex flex-col items-center justify-center text-center w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] md:w-[450px] md:h-[450px] p-10 rounded-full border border-white/10 bg-black/30 backdrop-blur-2xl shadow-[0_0_80px_rgba(0,0,0,0.6)] pointer-events-none">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeMoon.id}-${isSouthernHemisphere}`}
          initial={{ opacity: 0, scale: 0.95, filter: "blur(15px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 1.05, filter: "blur(15px)" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="flex flex-col items-center pointer-events-auto"
        >
          <img
            src={activeMoon.image}
            alt={activeMoon.name}
            className={`w-25 h-25 sm:w-40 sm:h-40 md:w-60 md:h-60 object-cover 
              ${isSouthernHemisphere ? "rotate-180" : "rotate-0"}`} 
          />
          
          <div className="flex flex-col mt-5 gap-1 md:gap-2">
            <span className="text-[var(--color-accent-soft)] text-[10px] sm:text-xs md:text-sm font-body font-bold uppercase tracking-[0.4em]">
              Moon {activeMoon.id} of 30 <br /> 
              <HawaiianTerm term={anahuluTerm}>{activeMoon.anahulu}</HawaiianTerm>
            </span>
            <h2 className="text-xl sm:text-3xl md:text-5xl font-body font-bold text-white tracking-tight">
              <HawaiianTerm 
                term={activeMoon.name.toLowerCase()} 
                definition={activeMoon.traditional}
                source="David Malo, Hawaiian Antiquities"
              >
                {activeMoon.name}
              </HawaiianTerm>
            </h2>
            
            {location && (
              <div className="mt-1 text-[9px] md:text-[11px] uppercase tracking-[0.4em] text-white/60 font-body font-bold">
               {location.city}{location.country ? `, ${location.country}` : ""}
              </div>
            )}

            {/* CELESTIAL TIMING MINI-BLOCK */}
            <div className="mt-4 flex items-center justify-center gap-6 border-t border-white/10 pt-4">
              <div className="flex items-center gap-2">
                <div 
                  className="w-4 h-4 md:w-5 md:h-5 bg-[var(--color-accent-soft)]/60"
                  style={{ 
                    maskImage: `url(${MoonRiseIcon})`,
                    WebkitMaskImage: `url(${MoonRiseIcon})`,
                    maskRepeat: 'no-repeat',
                    WebkitMaskRepeat: 'no-repeat',
                    maskPosition: 'center',
                    WebkitMaskPosition: 'center',
                    maskSize: 'contain',
                    WebkitMaskSize: 'contain',
                  }}
                />
                <span className="text-xs md:text-sm text-white font-light tabular-nums">
                  {displayRise}
                </span>
              </div>
              
              <div className="w-px h-3 bg-white/20" />

              <div className="flex items-center gap-2">
                <span className="text-xs md:text-sm text-white font-light tabular-nums">
                  {displaySet}
                </span>
                <div 
                  className="w-4 h-4 md:w-5 md:h-5 bg-[var(--color-accent-soft)]/60"
                  style={{ 
                    maskImage: `url(${MoonSetIcon})`,
                    WebkitMaskImage: `url(${MoonSetIcon})`,
                    maskRepeat: 'no-repeat',
                    WebkitMaskRepeat: 'no-repeat',
                    maskPosition: 'center',
                    WebkitMaskPosition: 'center',
                    maskSize: 'contain',
                    WebkitMaskSize: 'contain',
                  }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
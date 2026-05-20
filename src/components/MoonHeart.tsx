// MoonHeart.tsx
// This component displays the heart of the moon dial, showing the active moon's image and details.

import React from "react";
import { motion, AnimatePresence } from "motion/react";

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
}

export const MoonHeart = ({ activeMoon, isSouthernHemisphere, location }: MoonHeartProps) => {
  return (
    <div className="absolute z-5 flex flex-col items-center justify-center text-center w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] md:w-[450px] md:h-[450px] p-10 rounded-full border border-white/10 bg-black/30 backdrop-blur-2xl shadow-[0_0_80px_rgba(0,0,0,0.6)] pointer-events-none">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeMoon.id}-${isSouthernHemisphere}`}
          initial={{ opacity: 0, scale: 0.95, filter: "blur(15px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 1.05, filter: "blur(15px)" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <img
            src={activeMoon.image}
            alt={activeMoon.name}
            className={`w-25 h-25 sm:w-40 sm:h-40 md:w-60 md:h-60 object-cover 
              ${isSouthernHemisphere ? "rotate-180" : "rotate-0"}`} 
          />
          
          <div className="flex flex-col mt-5 gap-2">
            <span className="text-[var(--color-accent-soft)] text-[10px] sm:text-xs md:text-sm font-body font-bold uppercase tracking-[0.4em]">
              Moon {activeMoon.id} of 30 <br /> {activeMoon.anahulu}
            </span>
            <h2 className="text-xl sm:text-3xl md:text-5xl font-body font-bold text-white tracking-tight">
              {activeMoon.name}
            </h2>
            {location && (
              <div className="mt-2 text-[10px] md:text-[12px] uppercase tracking-[0.5em] text-white opacity-80 font-body font-bold">
               {location.city}{location.country ? `, ${location.country}` : ""}
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
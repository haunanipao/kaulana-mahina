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
}

export const MoonHeart = ({ activeMoon, isSouthernHemisphere }: MoonHeartProps) => {
  return (
    <div className="absolute z-10 flex flex-col items-center justify-center text-center p-8 bg-black/30 backdrop-blur-2xl rounded-full border border-white/10 w-[280px] h-[280px] md:w-[420px] md:h-[420px] shadow-[0_0_80px_rgba(0,0,0,0.6)] pointer-events-none">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeMoon.id}
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center"
        >
          <img
            src={activeMoon.image}
            alt={activeMoon.name}
            className={`w-28 h-28 md:w-56 md:h-56 object-cover transition-transform duration-700 
              ${isSouthernHemisphere ? "rotate-180" : "rotate-0"}`} 
          />
          
          <div className="flex flex-col gap-2 mt-2 md:mt-4">
            <span className="text-[var(--color-accent-soft)] text-[12px] md:text-[14px] uppercase tracking-[0.4em] font-bold">
              Moon Phase {activeMoon.id} of 30 <br /> {activeMoon.anahulu}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight font-['Montserrat_Alternates',sans-serif]">
              {activeMoon.name}
            </h2>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
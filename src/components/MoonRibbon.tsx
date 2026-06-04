import React, { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { MOON_DATA } from "../data/moons";

interface MoonRibbonProps {
  activeMoonId: number;
  isSouthernHemisphere: boolean;
  onMoonClick: (id: number) => void;
}

export const MoonRibbon = ({ activeMoonId, isSouthernHemisphere, onMoonClick }: MoonRibbonProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to active moon on load/change
  useEffect(() => {
    if (scrollRef.current) {
      const activeEl = scrollRef.current.querySelector(`[data-id="${activeMoonId}"]`);
      if (activeEl) {
        activeEl.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
    }
  }, [activeMoonId]);

  return (
    <div className="w-full max-w-md px-4 mt-10">
      <div 
        ref={scrollRef}
        className="flex items-center gap-6 overflow-x-auto pb-8 snap-x no-scrollbar"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {MOON_DATA.map((moon) => (
          <button
            key={moon.id}
            data-id={moon.id}
            onClick={() => onMoonClick(moon.id)}
            className="flex-shrink-0 flex flex-col items-center gap-3 snap-center group outline-none"
          >
            <div className="relative">
              {moon.id === activeMoonId && (
                <motion.div
                  layoutId="activeGlow"
                  className="absolute inset-[-8px] rounded-full bg-[var(--color-accent-soft)]/30 blur-md pointer-events-none"
                />
              )}
              <div className={`relative w-16 h-16 rounded-full overflow-hidden transition-all duration-300 
                ${moon.id === activeMoonId 
                  ? "ring-2 ring-[var(--color-accent-soft)] scale-110 shadow-[0_0_20px_rgba(212,80,150,0.4)]" 
                  : "grayscale-[60%] opacity-50 hover:grayscale-0 hover:opacity-100 scale-90"}`}
              >
                <img
                  src={moon.image}
                  alt={moon.name}
                  className={`w-full h-full object-cover transition-transform duration-500
                    ${isSouthernHemisphere ? "rotate-180" : "rotate-0"}`}
                />
              </div>
            </div>
            
            <span className={`text-[10px] font-bold uppercase tracking-widest transition-colors
              ${moon.id === activeMoonId ? "text-white" : "text-white/30"}`}
            >
              {moon.id}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

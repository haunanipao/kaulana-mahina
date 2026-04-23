// MoonLei.tsx - Just a lei of moons around the neck of Hina, the Moon goddess. 
// This is where the magic happens - the circular layout of 30 moon phases, the click interactions, the hover tooltips. 
// It's a bit of trigonometry to place each moon along a responsive radius and a lot of love.

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MOON_DATA } from "../data/moons";

interface MoonLeiProps {
  activeMoonId: number;
  isSouthernHemisphere: boolean;
  onMoonClick: (id: number) => void;
  radius: number; // Responsive radius passed from MoonDial.tsx
}

export const MoonLei = ({ activeMoonId, isSouthernHemisphere, onMoonClick, radius }: MoonLeiProps) => {
  const [hoveredMoonId, setHoveredMoonId] = useState<number | null>(null);

  return (
    <>
      {MOON_DATA.map((moon) => {
        const angleDeg = 90 + moon.id * 12;
        const angleRad = (angleDeg * Math.PI) / 180;
        const x = radius * Math.cos(angleRad);
        const y = radius * Math.sin(angleRad);

        const isActive = moon.id === activeMoonId;
        const isHovered = moon.id === hoveredMoonId;

        return (
          <motion.div
            key={moon.id}
            className="absolute origin-center flex items-center justify-center" // Center the button inside the div
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
              width: "60px",  // Give the moon a defined "slot"
              height: "60px", // Keep it square
              x: "-50%",
              y: "-50%",
            }}
          >
            <button
              onMouseEnter={() => setHoveredMoonId(moon.id)}
              onMouseLeave={() => setHoveredMoonId(null)}
              onClick={() => onMoonClick(moon.id)}
              className={`relative group rounded-full transition-all duration-500 ease-out focus:outline-none cursor-pointer
                ${isActive 
                  ? "scale-150 ring-2 ring-[var(--color-accent-soft)] ring-offset-4 ring-offset-[#0a0514] shadow-[0_0_30px_rgba(212,80,150,0.5)]" 
                  : isHovered
                    ? "scale-125 ring-2 ring-white/30 opacity-100 shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                    : "opacity-40"
                }`}
            >
              <img
                src={moon.image}
                alt={moon.name}
                className={`w-8 h-8 md:w-14 md:h-14 rounded-full object-cover transition-transform duration-700
                  ${isSouthernHemisphere ? "rotate-180" : "rotate-0"}`}
              />

              {/* TOOLTIP FOR HOVER */}
              <AnimatePresence>
                {isHovered && !isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9,}}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 5, scale: 0.9 }}
                    className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/90 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider text-[var(--color-accent-soft)] border border-[var(--color-accent-soft)]/20 pointer-events-none drop-shadow-xl z-50"
                  >
                    {moon.id}. {moon.name}
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </motion.div>
        );
      })}
    </>
  );
};
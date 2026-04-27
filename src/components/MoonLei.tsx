// MoonLei.tsx - Just a lei of moons around the neck of Hina, the Moon goddess. 
// This is where the magic happens - the circular layout of 30 moon phases, the click interactions, the hover tooltips. 
// It's a bit of trigonometry to place each moon along a responsive radius.

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MOON_DATA } from "../data/moons";

// The glow component to ensure clean mounting/unmounting of glow based on user selection of another moon.
const MoonGlow = ({ id }: { id: number }) => (
  <motion.div
    key={`glow-${id}`}
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ 
      opacity: [0.5, 0.6, 0.5], 
      scale: [1, 1.2, 1] 
    }}
    exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.3 } }}
    transition={{ 
      opacity: { duration: 5, repeat: Infinity, ease: "easeInOut" },
      scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
      default: { duration: 0.5 } 
    }}
    className="absolute inset-0 rounded-full bg-[var(--color-accent-soft)] blur-2xl mix-blend-screen"
  />
);

export const MoonLei = ({ activeMoonId, isSouthernHemisphere, onMoonClick, radius }: MoonLeiProps) => {
  const [hoveredMoonId, setHoveredMoonId] = useState<number | null>(null);

  const isSmallScale = radius < 160;
  const slotSize = isSmallScale ? 48 : 64;
  const moonImgSize = isSmallScale ? "w-9 h-9" : "md:w-14 md:h-14 w-10 h-10";

  const moonsWithPositions = useMemo(() => {
    return MOON_DATA.map((moon) => {
      const angleDeg = 90 + moon.id * 12;
      const angleRad = (angleDeg * Math.PI) / 180;
      const x = radius * Math.cos(angleRad);
      const y = radius * Math.sin(angleRad);
      return { ...moon, x, y };
    });
  }, [radius]);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {moonsWithPositions.map((moon) => {
        const isActive = moon.id === activeMoonId;
        const isHovered = moon.id === hoveredMoonId;
        const tooltipInward = moon.y > 0;

        return (
          <div
            key={moon.id}
            className="absolute origin-center flex items-center justify-center pointer-events-auto z-60 mt-12"
            style={{
              left: `calc(50% + ${moon.x}px)`,
              top: `calc(50% + ${moon.y}px)`,
              width: `${slotSize}px`,
              height: `${slotSize}px`,
              transform: "translate(-50%, -50%)",
              zIndex: isActive ? 50 : isHovered ? 40 : 10,
            }}
          >
            {/* THE GLOW - Wrapped in AnimatePresence per-moon */}
            <AnimatePresence>
              {isActive && <MoonGlow id={moon.id} />}
            </AnimatePresence>

            <button
              onMouseEnter={() => setHoveredMoonId(moon.id)}
              onMouseLeave={() => setHoveredMoonId(null)}
              onClick={() => onMoonClick(moon.id)}
              className={`relative group rounded-full transition-all duration-700 ease-in-out focus:outline-none flex items-center justify-center
                ${isActive 
                  ? "scale-110 md:scale-125 shadow-orb" 
                  : `opacity-50 grayscale-[40%] hover:grayscale-0 hover:opacity-100 ${isHovered ? "scale-110 shadow-orb-hover" : ""}`
                }`}
            >
              {/* THE CORONA (Static Ring) */}
              {isActive && (
                <div className="absolute inset-[-4px] rounded-full border-2 border-[var(--color-accent-soft)]/30 mix-blend-plus-lighter" />
              )}

              <img
                src={moon.image}
                alt={moon.name}
                className={`${moonImgSize} rounded-full object-cover transition-transform duration-700 relative z-10
                  ${isSouthernHemisphere ? "rotate-180" : "rotate-0"}
                  ${isActive ? "brightness-125" : "brightness-75 hover:brightness-100"}`}
              />

              <AnimatePresence>
                {isHovered && !isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: tooltipInward ? -5 : 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`absolute whitespace-nowrap bg-[#0a0514]/95 px-3 py-1 text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] text-[var(--color-accent-soft)] border-b border-[var(--color-accent-soft)]/40 pointer-events-none z-50
                      ${tooltipInward ? "-top-10" : "-bottom-10"}
                    `}
                  >
                    {moon.name}
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        );
      })}
    </div>
  );
};
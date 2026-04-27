// MoonLei.tsx - Just a lei of moons around the neck of Hina, the Moon goddess. 
// This is where the magic happens - the circular layout of 30 moon phases, the click interactions, the hover tooltips. 
// It's a bit of trigonometry to place each moon along a responsive radius.

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MOON_DATA } from "../data/moons";

interface MoonLeiProps {
  activeMoonId: number;
  isSouthernHemisphere: boolean;
  onMoonClick: (id: number) => void;
  radius: number;
}

// 1. Sub-component for the Pulsing Glow 
const MoonGlow = ({ id }: { id: number }) => (
  <motion.div
    key={`glow-${id}`}
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ 
      opacity: [0.3, 0.6, 0.3], 
      scale: [1, 1.2, 1] 
    }}
    exit={{ opacity: 0, scale: 0.5 }}
    transition={{ 
      opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" },
      scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
      default: { duration: 0.5 } 
    }}
    className="absolute inset-0 rounded-full bg-[var(--color-accent-soft)] blur-2xl mix-blend-screen"
  />
);

export const MoonLei = ({ activeMoonId, isSouthernHemisphere, onMoonClick, radius }: MoonLeiProps) => {
  const [hoveredMoonId, setHoveredMoonId] = useState<number | null>(null);

  // Responsive sizing constants
  const isSmallScale = radius < 160;
  const slotSize = isSmallScale ? 48 : 64;
  const moonImgSize = isSmallScale ? "w-9 h-9" : "md:w-14 md:h-14 w-10 h-10";

  // Position calculations
  const moonsWithPositions = useMemo(() => {
    return MOON_DATA.map((moon) => {
      // Logic for coordinates
      const angleDeg = 90 + moon.id * 12;
      const angleRad = (angleDeg * Math.PI) / 180;
      const x = radius * Math.cos(angleRad);
      const y = radius * Math.sin(angleRad);
      return { ...moon, x, y };
    });
  }, [radius]);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* 2. Global Fade Transition for Hemisphere Toggle */}
      <AnimatePresence mode="wait">
        <motion.div
          key={isSouthernHemisphere ? "south-mode" : "north-mode"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 pointer-events-none"
        >
          {moonsWithPositions.map((moon) => {
            const isActive = moon.id === activeMoonId;
            const isHovered = moon.id === hoveredMoonId;
            const tooltipInward = moon.y > 0;

            return (
              <div
                key={moon.id}
                className="absolute origin-center flex items-center justify-center pointer-events-auto"
                style={{
                  left: `calc(50% + ${moon.x}px)`,
                  top: `calc(50% + ${moon.y}px)`,
                  width: `${slotSize}px`,
                  height: `${slotSize}px`,
                  transform: "translate(-50%, -50%)",
                  zIndex: isHovered ? 100 : isActive ? 50 : 10,
                }}
              >
                {/* Active Moon Pulse */}
                <AnimatePresence>
                  {isActive && <MoonGlow id={moon.id} />}
                </AnimatePresence>

                <button
                  onMouseEnter={() => setHoveredMoonId(moon.id)}
                  onMouseLeave={() => setHoveredMoonId(null)}
                  onClick={() => onMoonClick(moon.id)}
                  className={`relative group rounded-full transition-all duration-500 ease-in-out focus:outline-none flex items-center justify-center
                    ${isActive 
                      ? "scale-110 md:scale-125 shadow-orb" 
                      : `opacity-30 grayscale-[40%] hover:grayscale-0 hover:opacity-100 ${isHovered ? "scale-110 shadow-orb-hover" : ""}`
                    }`}
                >
                  {/* The Corona Ring */}
                  {isActive && (
                    <div className="absolute inset-[-4px] rounded-full border-2 border-[var(--color-accent-soft)]/30 mix-blend-plus-lighter" />
                  )}

                  <img
                    src={moon.image}
                    alt="{moon.name}"
                    // Note: No transition classes here to ensure the flip is instant during the parent's fade
                    className={`${moonImgSize} rounded-full object-cover relative z-10
                      ${isSouthernHemisphere ? "rotate-180" : "rotate-0"}
                      ${isActive ? "brightness-125" : "brightness-75 hover:brightness-100"}`}
                  />

                  {/* Moon Name on Hover */}
                  <AnimatePresence>
                    {isHovered && !isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: tooltipInward ? -5 : 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        style={{ zIndex: 110 }}
                        className={`absolute whitespace-nowrap bg-[#0a0514] px-3 py-1 text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] text-[var(--color-accent-soft)] border border-[var(--color-accent-soft)]/40 pointer-events-none shadow-2xl rounded-sm
                          ${tooltipInward ? "-top-12" : "-bottom-12"}
                        `}
                      >
                        {moon.id}. {moon.name}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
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
      {/* LEAVING THE FADE HERE FOR THE N/S SWITCH
         But we are making the internal logic bone-simple.
      */}
      <AnimatePresence mode="wait">
        <motion.div
          key={isSouthernHemisphere ? "south" : "north"}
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
                {/* THE ORIGINAL GLOW FIX: 
                    No AnimatePresence here. Just a raw motion.div.
                    When isActive becomes false, React destroys this immediately.
                */}
                {isActive && (
                  <motion.div
                    animate={{ 
                      opacity: [0.2, 0.5, 0.2], 
                      scale: [1, 1.2, 1] 
                    }}
                    transition={{ 
                      duration: 4, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                    className="absolute inset-0 rounded-full bg-[var(--color-accent-soft)] blur-2xl mix-blend-screen"
                  />
                )}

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
                  {isActive && (
                    <div className="absolute inset-[-4px] rounded-full border-2 border-[var(--color-accent-soft)]/30 mix-blend-plus-lighter" />
                  )}

                  <img
                    src={moon.image}
                    alt=""
                    className={`${moonImgSize} rounded-full object-cover relative z-10
                      ${isSouthernHemisphere ? "rotate-180" : "rotate-0"}
                      ${isActive ? "brightness-125" : "brightness-75 hover:brightness-100"}`}
                  />

                  {/* Tooltips - Only use AnimatePresence for the text labels */}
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
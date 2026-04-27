// MoonLei.tsx - Just a lei of moons around the neck of Hina, the Moon goddess. 
// This is where the magic happens - the circular layout of 30 moon phases, the click interactions, the hover tooltips. 
// It's a bit of trigonometry to place each moon along a responsive radius.
// MoonLei.tsx
import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MOON_DATA } from "../data/moons";

interface MoonLeiProps {
  activeMoonId: number;
  isSouthernHemisphere: boolean;
  onMoonClick: (id: number) => void;
  radius: number; // Responsive radius from parent
}

export const MoonLei = ({ activeMoonId, isSouthernHemisphere, onMoonClick, radius }: MoonLeiProps) => {
  const [hoveredMoonId, setHoveredMoonId] = useState<number | null>(null);

  // 1. Dynamic sizing based on radius to prevent overlapping on mobile
  const isSmallScale = radius < 160;
  const slotSize = isSmallScale ? 44 : 64; // The clickable area
  const moonImgSize = isSmallScale ? "w-8 h-8" : "md:w-14 md:h-14 w-10 h-10";

  // 2. Memoize positions so trig doesn't run on every hover state change
  const moonsWithPositions = useMemo(() => {
    return MOON_DATA.map((moon) => {
      // 90deg offset starts the cycle at the top
      const angleDeg = 90 + moon.id * 12;
      const angleRad = (angleDeg * Math.PI) / 180;
      const x = radius * Math.cos(angleRad);
      const y = radius * Math.sin(angleRad);
      
      return { ...moon, x, y, angleDeg };
    });
  }, [radius]);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {moonsWithPositions.map((moon) => {
        const isActive = moon.id === activeMoonId;
        const isHovered = moon.id === hoveredMoonId;
        
        // 3. Smart Tooltip Positioning
        // If moon is in the bottom half (angle between 0-180 relative to start), 
        // show tooltip above. Otherwise show below.
        const tooltipInward = moon.y > 0; 

        return (
          <motion.div
            key={moon.id}
            className="absolute origin-center flex items-center justify-center pointer-events-auto"
            style={{
              left: `calc(50% + ${moon.x}px)`,
              top: `calc(50% + ${moon.y}px)`,
              width: `${slotSize}px`,
              height: `${slotSize}px`,
              x: "-50%",
              y: "-50%",
              zIndex: isActive ? 40 : isHovered ? 30 : 10,
            }}
          >
            <button
              onMouseEnter={() => setHoveredMoonId(moon.id)}
              onMouseLeave={() => setHoveredMoonId(null)}
              onClick={() => onMoonClick(moon.id)}
              aria-label={`Moon Phase ${moon.id}: ${moon.name}`}
              aria-pressed={isActive}
              className={`relative group rounded-full transition-all duration-500 ease-out focus:outline-none cursor-pointer flex items-center justify-center
                ${isActive 
                  ? "scale-125 md:scale-150 ring-2 ring-[var(--color-accent-soft)] ring-offset-2 md:ring-offset-4 ring-offset-[#0a0514] shadow-[0_0_30px_rgba(212,80,150,0.6)]" 
                  : isHovered
                    ? "scale-110 md:scale-125 ring-2 ring-white/30 opacity-100 shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                    : "opacity-40 hover:opacity-80"
                }`}
            >
              <img
                src={moon.image}
                alt="" // Decorative since button has aria-label
                className={`${moonImgSize} rounded-full object-cover transition-transform duration-700
                  ${isSouthernHemisphere ? "rotate-180" : "rotate-0"}`}
              />

              {/* TOOLTIP */}
              <AnimatePresence>
                {isHovered && !isActive && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: tooltipInward ? -10 : 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className={`absolute whitespace-nowrap bg-black/95 px-3 py-1.5 rounded-md text-[10px] md:text-xs font-bold uppercase tracking-wider text-[var(--color-accent-soft)] border border-[var(--color-accent-soft)]/30 pointer-events-none drop-shadow-2xl z-50
                      ${tooltipInward ? "-top-12" : "-bottom-12"}
                    `}
                  >
                    {moon.id}. {moon.name}
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </motion.div>
        );
      })}
    </div>
  );
};
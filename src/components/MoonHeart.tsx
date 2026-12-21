import { motion, AnimatePresence } from "motion/react";
import type { Moon } from "../data/moons";
import type { getCalendarMoonAppearance } from "../utils/lunarMath";
import { MoonArtwork } from "./MoonArtwork";

interface MoonHeartProps {
  children: React.ReactNode;
  activeMoon: Moon;
  appearance: ReturnType<typeof getCalendarMoonAppearance>;
  isSouthernHemisphere: boolean;
}

export function MoonHeart({ children, activeMoon, appearance, isSouthernHemisphere }: MoonHeartProps) {
  const illumination = Math.round(appearance.illuminatedFraction * 100);
  return (
    <div className="absolute z-5 flex flex-col items-center justify-center text-center w-[360px] h-[360px] sm:w-[380px] sm:h-[380px] md:w-[450px] md:h-[450px] p-6 md:p-10 rounded-full border moon-heart-surface pointer-events-none">
      
      {/* 1. ANIMATED MOON & NAME (INSTANT UPDATE) */}
      <div className="relative flex-1 w-full flex items-center justify-center pt-[10px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeMoon.id}-${isSouthernHemisphere}`}
            initial={{ opacity: 0, scale: 0.95, filter: "blur(15px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(15px)" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="flex flex-col items-center pointer-events-auto"
          >
            <div className="relative flex flex-col items-center group">
              <MoonArtwork
                night={activeMoon.id}
                appearance={appearance}
                alt={`Moon, ${illumination}% illuminated`}
                className={`heart-art w-[150px] h-[150px] sm:w-[200px] sm:h-[200px] md:w-[240px] md:h-[240px] object-cover transition-transform duration-300 group-hover:scale-105
                  ${isSouthernHemisphere ? "rotate-180" : "rotate-0"}`}
              />

              <div className="heart-caption flex flex-col mt-[20px] gap-[10px]">
                <span className="text-[var(--color-accent-soft)] text-xs sm:text-sm md:text-xs font-body font-bold uppercase tracking-[0.5em]">
                  Night {activeMoon.id} of 30
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-body font-bold text-[var(--color-accent-soft)] tracking-tight transition-colors leading-tight">
                  {activeMoon.name}
                </h2>
              </div>
              <a href="#night-details" aria-label={`Read about ${activeMoon.name}`}
                className="absolute inset-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      {children}
    </div>
  );
}

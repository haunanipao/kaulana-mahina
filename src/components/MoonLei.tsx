// MoonLei.tsx - Just a lei of moons around the neck of Hina, the Moon goddess. 
// This is where the magic happens - the circular layout of 30 moon phases, the click interactions, the hover tooltips. 
// It's a bit of trigonometry to place each moon along a responsive radius.
import React, { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "motion/react";
import { MOON_DATA } from "../data/moons";
import type { getMoonAppearance } from "../utils/lunarMath";
import { MoonArtwork } from "./MoonArtwork";

type MoonAppearance = ReturnType<typeof getMoonAppearance>;

interface MoonLeiProps {
  activeMoonId: number;
  activeAppearance: MoonAppearance;
  previews?: ReadonlyMap<number, { appearance: MoonAppearance }>;
  isSouthernHemisphere: boolean;
  onMoonClick: (id: number) => void;
  radius: number;
}

// Proximity Component to isolate the math for each moon
const ProximityMoon = ({ 
  moon,
  appearance,
  mouseX, 
  mouseY, 
  isActive, 
  isTabStop,
  isSouthernHemisphere, 
  onMoonClick, 
  moonImgSize,
  slotSize
}: any) => {
  const [isHovered, setIsHovered] = useState(false);
  const [hasVisibleFocus, setHasVisibleFocus] = useState(false);
  const showLabel = isHovered || hasVisibleFocus;
  
  // Calculate distance from this specific moon to the mouse
  const distance = useTransform([mouseX, mouseY], ([x, y]: any) => {
    const dx = x - moon.x;
    const dy = y - moon.y;
    return Math.sqrt(dx * dx + dy * dy);
  });

  // Map distance to scale and other properties
  // When distance is 0, scale is 1.4. When distance is 150px, scale is 1.
  const proximityScale = useTransform(distance, [0, 150], [1.4, 1], { clamp: true });
  const proximityBrightness = useTransform(distance, [0, 150], [1.3, 0.95], { clamp: true });
  const proximityGlow = useTransform(distance, [0, 150], [1, 0], { clamp: true });

  // Use springs for that "liquid" feel
  const springConfig = { damping: 25, stiffness: 200 };
  const scale = useSpring(proximityScale, springConfig);
  const brightness = useSpring(proximityBrightness, springConfig);
  const glowOpacity = useSpring(proximityGlow, springConfig);

  const tooltipInward = moon.y > 0;

  return (
    <motion.div
      className="absolute origin-center flex items-center justify-center pointer-events-auto"
      style={{
        left: `calc(50% + ${moon.x}px)`,
        top: `calc(50% + ${moon.y}px)`,
        width: `${slotSize}px`,
        height: `${slotSize}px`,
        x: "-50%",
        y: "-50%",
        zIndex: showLabel ? 100 : isActive ? 50 : 10,
        scale: isActive ? 1.25 : scale,
      }}
    >
      {/* ACTIVE GLOW */}
      {isActive && (
        <div
          className="moon-ring-active-glow absolute inset-0 rounded-full bg-[var(--color-accent-soft)] blur-2xl mix-blend-screen"
        />
      )}

      {/* PROXIMITY GLOW (Dynamic) */}
      {!isActive && (
        <motion.div
          style={{ opacity: glowOpacity }}
          className="absolute inset-0 rounded-full bg-[var(--color-accent-soft)]/20 blur-xl mix-blend-screen"
        />
      )}

      <button
        type="button"
        data-moon-id={moon.id}
        tabIndex={isTabStop ? 0 : -1}
        aria-label={`${moon.id}. ${moon.name || moon.englishName}`}
        aria-current={isActive ? "true" : undefined}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={(event) => setHasVisibleFocus(event.currentTarget.matches(":focus-visible"))}
        onBlur={() => setHasVisibleFocus(false)}
        onClick={() => onMoonClick(moon.id)}
        className={`relative flex items-center justify-center rounded-full group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white focus-visible:grayscale-0 transition-all duration-500 ease-in-out
          ${isActive 
            ? "shadow-orb" 
            : `grayscale-[40%] hover:grayscale-0 ${isHovered ? "shadow-orb-hover" : ""}`
          }`}
      >
        {isActive && (
          <div className="absolute inset-[-5px] rounded-full border-2 border-[var(--color-accent-soft)]/30 mix-blend-plus-lighter" />
        )}

        <MoonArtwork
          night={moon.id}
          appearance={appearance}
          transparentShadow={moon.id !== 30}
          alt=""
          style={{ 
            filter: isActive ? "brightness(1.18)" : `brightness(${brightness.get()})`,
            WebkitFilter: isActive ? "brightness(1.18)" : `brightness(${brightness.get()})`
          }}
          className={`${moonImgSize} relative z-10 rounded-full object-cover
            ${isSouthernHemisphere ? "rotate-180" : "rotate-0"}
            ${isActive ? "" : "opacity-80 hover:opacity-100"}`}
        />

        <AnimatePresence>
          {showLabel && (!isActive || hasVisibleFocus) && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, y: tooltipInward ? -5 : 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{ zIndex: 110 }}
              className={`absolute whitespace-nowrap px-3 py-1 text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] text-[var(--color-accent-soft)] bg-[#0a0514] border border-[var(--color-accent-soft)]/40 shadow-2xl rounded-sm pointer-events-none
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
};

export const MoonLei = ({ activeMoonId, activeAppearance, previews, isSouthernHemisphere, onMoonClick, radius }: MoonLeiProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [focusedMoonId, setFocusedMoonId] = useState<number | null>(null);
  const tabStopId = focusedMoonId ?? activeMoonId;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const previous = event.key === "ArrowLeft" || event.key === "ArrowUp";
    const next = event.key === "ArrowRight" || event.key === "ArrowDown";
    if ((!previous && !next) || !(event.target instanceof HTMLButtonElement)) return;

    const id = Number(event.target.dataset.moonId);
    if (!id) return;
    event.preventDefault();
    const count = MOON_DATA.length;
    const targetId = (id - 1 + (previous ? -1 : 1) + count) % count + 1;
    containerRef.current?.querySelector<HTMLButtonElement>(`[data-moon-id="${targetId}"]`)?.focus();
  };
  
  // Design Engineering: Proximity Values
  const mouseX = useMotionValue(9999);
  const mouseY = useMotionValue(9999);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    // Move mouse far away to reset scales
    mouseX.set(9999);
    mouseY.set(9999);
  };

  const isSmallScale = radius < 200;
  const slotSize = isSmallScale ? 50 : 70;
  const moonImgSize = isSmallScale ? "w-8 h-8" : "sm:w-[50px] sm:h-[50px] md:w-[60px] md:h-[60px]";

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
    <div 
      ref={containerRef}
      role="group"
      aria-label="Moon ring"
      aria-describedby="moon-ring-keyboard-help"
      onKeyDown={handleKeyDown}
      onFocus={(event) => {
        if (event.target instanceof HTMLButtonElement) {
          setFocusedMoonId(Number(event.target.dataset.moonId));
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocusedMoonId(null);
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="absolute inset-0 mt-5 pointer-events-auto"
    >
      <span id="moon-ring-keyboard-help" className="sr-only">
        Use the arrow keys to move around the ring and Enter to select a moon.
      </span>
      <AnimatePresence mode="wait">
        <motion.div
          key={isSouthernHemisphere ? "south" : "north"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 pointer-events-none"
        >
          {moonsWithPositions.map((moon) => (
            <ProximityMoon
              key={moon.id}
              moon={moon}
              appearance={moon.id === activeMoonId ? activeAppearance : previews?.get(moon.id)?.appearance}
              mouseX={mouseX}
              mouseY={mouseY}
              isActive={moon.id === activeMoonId}
              isTabStop={moon.id === tabStopId}
              isSouthernHemisphere={isSouthernHemisphere}
              onMoonClick={onMoonClick}
              moonImgSize={moonImgSize}
              slotSize={slotSize}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

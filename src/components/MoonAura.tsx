// MoonAura.tsx
import React, { useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MOON_DATA } from "../data/moons";

interface MoonAuraProps {
  activeMoonId: number;
  radius: number;
}

export const MoonAura = ({ activeMoonId, radius }: MoonAuraProps) => {
  
  // Calculate the coordinate for the background bloom
  const activePosition = useMemo(() => {
    const moon = MOON_DATA.find((m) => m.id === activeMoonId);
    if (!moon) return { x: 0, y: 0 };
    
    const angleDeg = 90 + moon.id * 12;
    const angleRad = (angleDeg * Math.PI) / 180;
    
    // We keep the math identical to the Lei so they line up perfectly
    const x = radius * Math.cos(angleRad);
    const y = radius * Math.sin(angleRad);
    return { x, y };
  }, [activeMoonId, radius]);

  return (
    <div className="fixed inset-0 z-[1] pointer-events-none overflow-hidden">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={`aura-${activeMoonId}`}
          initial={{ opacity: 0, scale: 0.8, filter: "blur(40px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(80px)" }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(40px)" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-1/2 left-1/2 w-[500px] h-[500px] rounded-full"
          style={{
            x: `calc(-50% + ${activePosition.x}px)`,
            y: `calc(-50% + ${activePosition.y}px)`,
            background: 'radial-gradient(circle, var(--color-accent-soft) 0%, transparent 75%)',
            opacity: 0.12, // Subtle, ethereal glow
          }}
        >
          {/* Internal slow-breath pulse */}
          <motion.div 
            animate={{ 
              opacity: [0.3, 0.8, 0.3],
              scale: [0.95, 1.05, 0.95] 
            }}
            transition={{ 
              duration: 8, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="w-full h-full rounded-full bg-[var(--color-accent-soft)]/10 blur-3xl"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
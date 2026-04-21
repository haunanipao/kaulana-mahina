import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MOON_DATA } from "../data/moons";
import { calculateLunarIndex } from "../utils/lunarMath";

export const MoonDial = () => {
  const [activeMoonId, setActiveMoonId] = useState(() => 
    calculateLunarIndex(new Date())
  );
  
  const radius = 320; 
  const activeMoon = MOON_DATA.find((m) => m.id === activeMoonId) || MOON_DATA[0];

  return (
    <section className="relative w-full  flex flex-col items-center justify-center overflow-hidden">

      <div 
        className="relative flex items-center justify-center"
        style={{ width: radius * 2.5, height: radius * 2.5 }}
      >
        <div className="absolute inset-0 rounded-full border border-white/5 shadow-[inset_0_0_100px_rgba(212,80,150,0.05)]" />

        <div className="absolute z-10 flex flex-col items-center justify-center text-center p-8 bg-black/30 backdrop-blur-2xl rounded-full border border-white/10 w-[320px] h-[320px] shadow-[0_0_80px_rgba(0,0,0,0.6)]">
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
                className="w-50 h-50 object-contain mb-6 drop-shadow-[0_0_40px_rgba(212,80,150,0.3)]"
              />
              <div className="flex flex-col gap-1">
                <span className="text-[var(--color-accent-soft)] text-[14px] uppercase tracking-[0.4em] font-bold">
                  Night {activeMoon.id} • {activeMoon.anahulu}
                </span>
                <h2 className="text-5xl font-bold text-white tracking-tight font-['Montserrat_Alternates',sans-serif]">
                  {activeMoon.name}
                </h2>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ORBITING MOONS (The mathematical wheel) */}
        {MOON_DATA.map((moon, index) => {
          /**
           * CALIBRATION LOGIC:
           * index * 12: Each of the 30 moons gets a 12-degree slot.
           * + 102: This is the rotation offset.
           * - At index 29 (Muku), the math is (29 * 12) + 102 = 450 degrees.
           * - 450 degrees is exactly 90 degrees (Dead Bottom).
           * - This keeps your 30th moon anchored at the base.
           */
          const angleDeg = (index * 12) + 102; 
          const angleRad = (angleDeg * Math.PI) / 180;

          const x = radius * Math.cos(angleRad);
          const y = radius * Math.sin(angleRad);
          
          const isActive = moon.id === activeMoonId;

          return (
            <motion.div
              key={moon.id}
              className="absolute"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                x: "-50%",
                y: "-50%",
              }}
              animate={{ 
                opacity: isActive ? 1 : 0.4, 
                scale: isActive ? 1.4 : 1 
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <button
                onClick={() => setActiveMoonId(moon.id)}
                className="relative group outline-none"
              >

                {isActive && (
                  <motion.div 
                    layoutId="activeGlow"
                    className="absolute inset-[-6px] rounded-full border border-[var(--color-accent-soft)] shadow-[0_0_15px_rgba(212,80,150,0.5)]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                <img
                  src={moon.image}
                  alt={moon.name}
                  className="w-10 h-10 md:w-12 md:h-12 object-contain rounded-full transition-opacity group-hover:opacity-100"
                />
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
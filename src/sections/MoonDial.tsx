import React, { useState, useEffect } from "react";
// Ensure this import matches your other files (motion/react vs framer-motion)
import { motion, AnimatePresence } from "motion/react"; 
import { MOON_DATA } from "../data/moons";
import { calculateLunarIndex } from "../utils/lunarMath";
import { MoonInfoCards } from "../components/MoonInfoCards";
import { MoonHeader } from "../components/MoonHeader";
import { MoonLei } from "../components/MoonLei";

export const MoonDial = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isSouthernHemisphere, setIsSouthernHemisphere] = useState(false);
  const [activeMoonId, setActiveMoonId] = useState<number>(1);

  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

   // RESPONSIVE RADIUS
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // CALCULATED RADIUS
  const dynamicRadius = windowWidth < 768 ? windowWidth / 2 - 50 : 360;

  const activeMoon = MOON_DATA.find((m) => m.id === activeMoonId) || MOON_DATA[0];

  useEffect(() => {
    const index = calculateLunarIndex(selectedDate);
    setActiveMoonId(index);
  }, [selectedDate]);

  return (
    <section className="relative w-full flex flex-col items-center justify-center overflow-hidden">
      <div>
        <MoonHeader 
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          isSouthernHemisphere={isSouthernHemisphere}
          setIsSouthernHemisphere={setIsSouthernHemisphere}
        />
      </div>

      <div 
        className="relative flex items-center justify-center"
        style={{ width: dynamicRadius * 2.5, height: dynamicRadius * 2.5 }}
      >
        <MoonLei 
          activeMoonId={activeMoonId}
          isSouthernHemisphere={isSouthernHemisphere}
          onMoonClick={setActiveMoonId}
          radius={dynamicRadius} 
        />

        {/* BACKGROUND GLOW */}
        <div className="absolute inset-0 rounded-full border border-white/5 shadow-[inset_0_0_100px_rgba(212,80,150,0.05)] pointer-events-none" />

        {/* CENTER ACTIVE MOON INFO */}
        <div className="absolute z-10 flex flex-col items-center justify-center text-center p-8 bg-black/30 backdrop-blur-2xl rounded-full border border-white/10 w-[280px] h-[280px] md:w-[420px] md:h-[420px] shadow-[0_0_80px_rgba(0,0,0,0.6)] pointer-events-none">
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
                className={`w-28 h-28 md:w-56 md:h-56 object-cover transition-transform duration-700 
                  ${isSouthernHemisphere ? "rotate-180" : "rotate-0"}`} 
              />
              
              <div className="flex flex-col gap-2 mt-2 md:mt-4">
                <span className="text-[var(--color-accent-soft)] text-[12px] md:text-[14px] uppercase tracking-[0.4em] font-bold">
                  Night {activeMoon.id} of 30 <br /> {activeMoon.anahulu}
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight font-['Montserrat_Alternates',sans-serif]">
                  {activeMoon.name}
                </h2>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      
      {/* MOON INFO CARDS (Currently Commented Out) */}
      {/* <div className="mt-4 md:mt-8">
        <MoonInfoCards moon={activeMoon} />
      </div> */}
    </section>
  );
};
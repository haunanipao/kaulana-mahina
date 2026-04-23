import React, { useState, useEffect } from "react";
// Ensure this import matches your other files (motion/react vs framer-motion)
import { motion, AnimatePresence } from "motion/react"; 
import { MOON_DATA } from "../data/moons";
import { calculateLunarIndex } from "../utils/lunarMath";
import { MoonHeader } from "../components/MoonHeader";
import { MoonLei } from "../components/MoonLei";
import { MoonHeart } from "../components/MoonHeart";

export const MoonDial = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isSouthernHemisphere, setIsSouthernHemisphere] = useState(false);
  const [activeMoonId, setActiveMoonId] = useState<number>(1);

  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );
  const [windowHeight, setWindowHeight] = useState(
  typeof window !== "undefined" ? window.innerHeight : 800
);

   // RESPONSIVE RADIUS
useEffect(() => {
  const handleResize = () => {
    setWindowWidth(window.innerWidth);
    setWindowHeight(window.innerHeight);
  };
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);

  // CALCULATED RADIUS
const dynamicRadius = windowWidth < 768 
  ? Math.min(windowWidth / 2 - 60, windowHeight / 3.5) // Mobile constraint
  : Math.min(360, windowHeight / 2.8);
  const activeMoon = MOON_DATA.find((m) => m.id === activeMoonId) || MOON_DATA[0];

  useEffect(() => {
    const index = calculateLunarIndex(selectedDate);
    setActiveMoonId(index);
  }, [selectedDate]);

  return (
    <section className="relative w-full flex flex-col items-center pt-20 md:pt-28 pb-12 min-h-screen">
      <div className="z-30 scale-90 md:scale-100">
        <MoonHeader 
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          isSouthernHemisphere={isSouthernHemisphere}
          setIsSouthernHemisphere={setIsSouthernHemisphere}
        />
      </div>
      {/* Container for the Moon Dial */}
      <div 
      className="relative flex items-center justify-center mt-[-20px] md:mt-[-40px]" 
      style={{ width: dynamicRadius * 2.2, height: dynamicRadius * 2.2 }}
    >
      
        <MoonLei 
          activeMoonId={activeMoonId}
          isSouthernHemisphere={isSouthernHemisphere}
          onMoonClick={setActiveMoonId}
          radius={dynamicRadius} 
        />
        <MoonHeart 
          activeMoon={activeMoon}
          isSouthernHemisphere={isSouthernHemisphere}
        />
        {/* BACKGROUND GLOW */}
        {/* BACKGROUND GLOW - CSS focused, no hard container lines */}
<div className="absolute inset-[-50%] rounded-full bg-[radial-gradient(circle,var(--color-accent-soft)_0%,transparent_70%)] opacity-10 blur-[120px] pointer-events-none z-0" />
      </div>
    </section>
  );
};
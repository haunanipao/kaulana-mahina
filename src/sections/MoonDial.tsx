import React, { useState, useEffect } from "react";
// Ensure this import matches your other files (motion/react vs framer-motion)
import { motion, AnimatePresence } from "motion/react"; 
import { MOON_DATA } from "../data/moons";
import { calculateLunarIndex } from "../utils/lunarMath";
import { MoonInfoCards } from "../components/MoonInfoCards";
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
      {/* Container for the moon dial */}
      <div className="relative flex items-center justify-center"
        style={{ width: dynamicRadius * 2.5, height: dynamicRadius * 2.5 }}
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
        <div className="absolute inset-0 rounded-full border border-white/10 shadow-[inset_0_0_100px_rgba(212,80,150,0.05)] pointer-events-none" />
      </div>
    </section>
  );
};
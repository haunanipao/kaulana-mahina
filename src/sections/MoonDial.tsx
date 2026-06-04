import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react"; 
import { MOON_DATA } from "../data/moons";
import { calculateLunarIndex, getNearestDateForIndex } from "../utils/lunarMath";
import { MoonHeader } from "../components/MoonHeader";
import { MoonLei } from "../components/MoonLei";
import { MoonRibbon } from "../components/MoonRibbon";
import { MoonHeart } from "../components/MoonHeart";
import { MoonInfoCards } from '../components/MoonInfoCards';
import { useLunarEngine } from "../hooks/useLunarEngine";

export const MoonDial = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const { index, isDetectedSouthern, location, moonriseTime, moonsetTime } = useLunarEngine(selectedDate);
  const [isSouthernHemisphere, setIsSouthernHemisphere] = useState(false);
  const [activeMoonId, setActiveMoonId] = useState<number>(1);

  // Update activeMoonId when the engine's index changes
  useEffect(() => {
    if (index !== null) {
      setActiveMoonId(index);
    }
  }, [index]);

  // Auto-detect hemisphere on initial load
  useEffect(() => {
    if (isDetectedSouthern !== undefined) {
      setIsSouthernHemisphere(isDetectedSouthern);
    }
  }, [isDetectedSouthern]);

  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );
  const [windowHeight, setWindowHeight] = useState(
  typeof window !== "undefined" ? window.innerHeight : 800
);

  const isMobile = windowWidth < 768;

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
  const dynamicRadius = isMobile 
  ? Math.min(windowWidth / 2 - 60, windowHeight / 3.5) // Mobile constraint
  : Math.min(360, windowHeight / 2.8);
  const activeMoon = MOON_DATA.find((m) => m.id === activeMoonId) || MOON_DATA[0];

  const handleMoonClick = (id: number) => {
    // Synchronize the date when a moon is clicked on the dial
    const newDate = getNearestDateForIndex(id, selectedDate);
    setSelectedDate(newDate);
  };

  return (
    <section id="moondial" className="relative flex flex-col items-center w-full min-h-screen pt-20 md:pt-30 pb-10 gap-5 overflow-hidden">
      <h1 className="sr-only">Kaulana Mahina: Hawaiian Lunar Calendar</h1>
      
      <div className="z-30 scale-90 md:scale-100">
        <MoonHeader 
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          isSouthernHemisphere={isSouthernHemisphere}
          setIsSouthernHemisphere={setIsSouthernHemisphere}
        />
      </div>

      {/* Main Content Area */}
      <div className={`relative flex flex-col items-center w-full ${isMobile ? 'gap-10' : 'justify-center'}`}>
        
        {/* The Heart of the Moon (Always centered/visible) */}
        <div 
          className="relative flex items-center justify-center" 
          style={{ 
            width: isMobile ? '100%' : dynamicRadius * 2.2, 
            height: isMobile ? 300 : dynamicRadius * 2.2 
          }}
        >      
          {!isMobile && (
            <MoonLei 
              activeMoonId={activeMoonId}
              isSouthernHemisphere={isSouthernHemisphere}
              onMoonClick={handleMoonClick}
              radius={dynamicRadius} 
            />
          )}

          <MoonHeart 
            activeMoon={activeMoon}
            isSouthernHemisphere={isSouthernHemisphere}
            location={location}
            moonriseTime={moonriseTime}
            moonsetTime={moonsetTime}
          />
          
          {/* BACKGROUND GLOW */}
          <div className="absolute inset-[-50%] z-0 rounded-full bg-[radial-gradient(circle,var(--color-accent-soft)_0%,transparent_70%)] opacity-10 blur-[120px] pointer-events-none" />
        </div>

        {/* The Ribbon of Moons (Mobile Only) */}
        {isMobile && (
          <MoonRibbon 
            activeMoonId={activeMoonId}
            isSouthernHemisphere={isSouthernHemisphere}
            onMoonClick={handleMoonClick}
          />
        )}
      </div>

      {/* Moon Info Cards */}
      <div className="flex justify-center w-full mt-10 md:mt-20">
        <MoonInfoCards 
          moon={activeMoon} 
          moonriseTime={moonriseTime}
          moonsetTime={moonsetTime}
          location={location}
        />
      </div>
    </section>
  );
};
        {/* <MoonJournal moon={activeMoon} /> */}
      </div>
    </section>
  );
};

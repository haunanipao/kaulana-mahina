/* ======================================================== */
// MoonDial.tsx - the main section of the app that renders the interactive moon dial and related information. It integrates:
// - MoonHeader: for date navigation and hemisphere toggling
// - MoonLei: the circular arrangement of moon phases that users can interact with
// - MoonHeart: the central display showing detailed info about the selected moon phase
// - MoonInfoCards: Stories
/* ======================================================== */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react"; 
import { MOON_DATA } from "../data/moons";
import { calculateLunarIndex, getNearestDateForIndex } from "../utils/lunarMath";
import { MoonHeader } from "../components/MoonHeader2";
import { MoonLei } from "../components/MoonLei";
import { MoonHeart } from "../components/MoonHeart";
import { MoonInfoCards } from '../components/MoonInfoCards';
import { useLunarEngine } from "../hooks/useLunarEngine";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { addDays, subDays } from "date-fns";
import { useSearchParams } from "react-router";

export const MoonDial = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedDate, setSelectedDate] = useState<Date>(() => {
    const dateParam = searchParams.get("date");
    if (dateParam) {
      const [year, month, day] = dateParam.split("-").map(Number);
      if (year && month && day) {
        // Initialize at Noon (12:00 PM) so we don't accidentally trigger the 12 AM - 6 AM Midnight Shield.
        return new Date(year, month - 1, day, 12, 0, 0);
      }
    }
    return new Date();
  });
  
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

  // Sync selectedDate to URL
  useEffect(() => {
    const year = selectedDate.getFullYear();
    const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const day = String(selectedDate.getDate()).padStart(2, '0');
    const formattedDate = `${year}-${month}-${day}`;
    
    if (searchParams.get("date") !== formattedDate) {
      setSearchParams({ date: formattedDate }, { replace: true });
    }
  }, [selectedDate, searchParams, setSearchParams]);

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
    // Set the active moon ID directly so PREV/NEXT always lands on the correct story,
    // regardless of what the lunar engine computes for the synced date.
    setActiveMoonId(id);
    // Also synchronize the date so the rest of the UI (dial, times) stays in sync.
    const newDate = getNearestDateForIndex(id, selectedDate);
    setSelectedDate(newDate);
  };

  const nextDay = () => setSelectedDate(addDays(selectedDate, 1));
  const prevDay = () => setSelectedDate(subDays(selectedDate, 1));

  return (
    <section id="moondial" className="relative flex flex-col items-center w-full min-h-screen pt-28 md:pt-32 pb-16 px-5 md:px-10 gap-4 md:gap-8 overflow-hidden">
      <h1 className="sr-only">Kaulana Mahina: Hawaiian Lunar Calendar</h1>
      
      {/* SCREEN READER ANNOUNCER FOR DYNAMIC UPDATES */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {`Current selected moon phase: ${activeMoon.name || activeMoon.englishName}. Selected date: ${selectedDate.toLocaleDateString()}`}
      </div>
      
      <div className="z-30 scale-95 md:scale-100 w-full flex justify-center">
        <MoonHeader 
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          isSouthernHemisphere={isSouthernHemisphere}
          setIsSouthernHemisphere={setIsSouthernHemisphere}
        />
      </div>

      {/* Main Content Area */}
      <div className={`relative flex flex-col items-center w-full ${isMobile ? 'gap-[50px] mt-[80px]' : 'justify-center'}`}>
        
        {/* The Heart of the Moon (Always centered/visible) */}
        <motion.div 
          className="relative flex items-center justify-center" 
          style={{ 
            width: isMobile ? '100%' : dynamicRadius * 2.2, 
            height: isMobile ? 360 : dynamicRadius * 2.2 
          }}
          // Swipe Gestures for Mobile
          drag={isMobile ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(_, info) => {
            if (info.offset.x < -50) nextDay();
            if (info.offset.x > 50) prevDay();
          }}
        >      
          {/* NAVIGATION ARROWS (Mobile Only) */}
          {isMobile && (
            <>
              <button 
                type="button"
                aria-label="Previous day"
                onClick={prevDay}
                className="absolute left-[-15px] z-40 p-3 rounded-full text-[var(--color-accent-soft)] transition-colors hover:bg-white/10 active:scale-90"
              >
                <ChevronLeft size={32} aria-hidden="true" />
              </button>
              <button 
                type="button"
                aria-label="Next day"
                onClick={nextDay}
                className="absolute right-[-15px] z-40 p-3 rounded-full text-[var(--color-accent-soft)] transition-colors hover:bg-white/10 active:scale-90"
              >
                <ChevronRight size={32} aria-hidden="true" />
              </button>
            </>
          )}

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
        </motion.div>
      </div>

      {/* Moon Info Cards */}
      {/* <div className="flex justify-center w-full mt-10 md:mt-20">
        <MoonInfoCards 
          moon={activeMoon} 
          moonriseTime={moonriseTime}
          moonsetTime={moonsetTime}
          location={location}
          onNavigate={handleMoonClick}
        />
      </div> */}
    </section>
  );
};

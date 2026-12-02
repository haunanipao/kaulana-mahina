/* ======================================================== */
// MoonDial.tsx - the main section of the app that renders the interactive moon dial and related information. It integrates:
// - MoonHeader: for date navigation and hemisphere toggling
// - MoonLei: the circular arrangement of moon phases that users can interact with
// - MoonHeart: the central display showing detailed info about the selected moon phase
// - MoonInfoCards: Stories
/* ======================================================== */

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react"; 
import { MOON_DATA } from "../data/moons";
import { getCalendarMoonAppearance, getCurrentNightDate, getMajorMoonPhase, getMoonAppearance, getNearestDatesByIndex, parseCalendarDate, parseSharedMoonIndex } from "../utils/lunarMath";
import { MoonHeader } from "../components/MoonHeader2";
import { MoonLei } from "../components/MoonLei";
import { MoonHeart } from "../components/MoonHeart";
// import { MoonInfoCards } from '../components/MoonInfoCards';
import { useLunarEngine } from "../hooks/useLunarEngine";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { addDays, format, isSameDay, startOfDay, subDays } from "date-fns";
import { useSearchParams } from "react-router";

const phaseDateFormat = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" });
const phaseTimeFormat = new Intl.DateTimeFormat(undefined, {
  hour: "numeric",
  minute: "2-digit",
  timeZoneName: "short",
});

const getLiveDates = () => {
  const now = new Date();
  return { now, civil: startOfDay(now), night: getCurrentNightDate(now) };
};

export const MoonDial = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const dateParam = searchParams.get("date");
  const browsedDate = useMemo(() => parseCalendarDate(dateParam), [dateParam]);
  const [liveDates, setLiveDates] = useState(() => getLiveDates());
  const selectedDate = browsedDate ?? liveDates.night;
  const differentCivilDate = browsedDate === null && !isSameDay(liveDates.civil, liveDates.night);
  const formattedDate = format(selectedDate, "yyyy-MM-dd");

  const {
    index: calendarIndex, isDetectedSouthern, location, moonriseTime, moonsetTime,
    hasObservationData, observationsLoading, observationsFailed, requestObservations,
  } = useLunarEngine(selectedDate, browsedDate === null);
  const index = browsedDate
    ? parseSharedMoonIndex(searchParams.get("moon")) ?? calendarIndex
    : calendarIndex;

  useEffect(() => {
    if (browsedDate) return;
    const refresh = () => {
      const dates = getLiveDates();
      setLiveDates((previous) => ({
        ...dates,
        night: isSameDay(previous.night, dates.night) ? previous.night : dates.night,
      }));
    };
    refresh();
    const timer = window.setInterval(refresh, 15_000);
    return () => window.clearInterval(timer);
  }, [browsedDate]);

  const goToTonight = () => {
    setLiveDates(getLiveDates());
    if (!searchParams.has("date") && !searchParams.has("moon")) return;
    const params = new URLSearchParams(searchParams);
    params.delete("date");
    params.delete("moon");
    setSearchParams(params);
  };
  
  const [isSouthernHemisphere, setIsSouthernHemisphere] = useState(false);

  // Auto-detect hemisphere on initial load
  useEffect(() => {
    if (isDetectedSouthern !== undefined) {
      setIsSouthernHemisphere(isDetectedSouthern);
    }
  }, [isDetectedSouthern]);

  const setSelectedDate = (date: Date) => {
    const nextDate = format(date, "yyyy-MM-dd");
    if (!parseCalendarDate(nextDate)) return;
    if (nextDate === dateParam && !searchParams.has("moon")) return;
    const params = new URLSearchParams(searchParams);
    params.set("date", nextDate);
    params.delete("moon");
    setSearchParams(params);
  };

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
  const activeMoon = MOON_DATA.find((moon) => moon.id === index) || MOON_DATA[0];
  const majorPhase = useMemo(() => getMajorMoonPhase(selectedDate), [selectedDate]);
  const appearance = useMemo(() => browsedDate
    ? getCalendarMoonAppearance(browsedDate, majorPhase)
    : getMoonAppearance(liveDates.now), [browsedDate, liveDates.now, majorPhase]);
  const moonPreviews = useMemo(() => {
    if (isMobile) return undefined;
    return new Map(Array.from(getNearestDatesByIndex(selectedDate), ([id, date]) =>
      [id, { date, appearance: getCalendarMoonAppearance(date) }] as const));
  }, [isMobile, selectedDate]);
  const phaseDate = !differentCivilDate && isSameDay(selectedDate, majorPhase.date)
    ? ""
    : `on ${phaseDateFormat.format(majorPhase.date)} `;

  const handleMoonClick = (id: number) => {
    if (id === index) return;
    const newDate = moonPreviews?.get(id)?.date;
    if (newDate) setSelectedDate(newDate);
  };

  const nextDay = () => setSelectedDate(addDays(selectedDate, 1));
  const prevDay = () => setSelectedDate(subDays(selectedDate, 1));

  return (
    <section id="moondial" className="relative flex flex-col items-center w-full min-h-screen pt-28 md:pt-32 pb-16 px-5 md:px-10 gap-4 md:gap-8 overflow-hidden">
      <h1 className="sr-only">Kaulana Mahina: Hawaiian Lunar Calendar</h1>
      
      {/* SCREEN READER ANNOUNCER FOR DYNAMIC UPDATES */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {`Current selected moon phase: ${activeMoon.name || activeMoon.englishName}. Night of ${format(selectedDate, "d MMMM yyyy")}.`}
      </div>
      
      <div className="z-30 flex w-full scale-95 flex-col items-center gap-3 md:scale-100">
        <MoonHeader 
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          onTonight={goToTonight}
          isSouthernHemisphere={isSouthernHemisphere}
          setIsSouthernHemisphere={setIsSouthernHemisphere}
        />
        <p className="max-w-full rounded-2xl border border-white/15 bg-[#0a0514] px-4 py-2 text-center font-body text-xs leading-relaxed text-white/85 sm:text-sm">
          <span className="font-semibold">{majorPhase.name}</span>{" "}
          <time dateTime={majorPhase.date.toISOString()}>
            {phaseDate}around {phaseTimeFormat.format(majorPhase.date)}
          </time>
        </p>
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
              activeMoonId={activeMoon.id}
              activeAppearance={appearance}
              previews={moonPreviews}
              isSouthernHemisphere={isSouthernHemisphere}
              onMoonClick={handleMoonClick}
              radius={dynamicRadius} 
            />
          )}

          <MoonHeart 
            activeMoon={activeMoon}
            appearance={appearance}
            dateParam={formattedDate}
            isSouthernHemisphere={isSouthernHemisphere}
            location={location}
            moonriseTime={moonriseTime}
            moonsetTime={moonsetTime}
            showObservationTimes={browsedDate === null || hasObservationData}
            observationsLoading={observationsLoading}
            observationsFailed={observationsFailed}
            onRequestObservations={requestObservations}
          />
          
          {/* BACKGROUND GLOW */}
          <div className="absolute inset-[-50%] z-0 rounded-full bg-[radial-gradient(circle,var(--color-accent-soft)_0%,transparent_70%)] opacity-10 blur-[120px] pointer-events-none" />
        </motion.div>
      </div>

      {/* Moʻolelo stories are paused while we validate the calendar. */}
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

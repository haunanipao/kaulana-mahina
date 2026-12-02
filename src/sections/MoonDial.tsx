/* ======================================================== */
// MoonDial.tsx - the main section of the app that renders the interactive moon dial and related information. It integrates:
// - MoonHeader: for date navigation and hemisphere toggling
// - MoonLei: the circular arrangement of moon phases that users can interact with
// - MoonHeart: the central display showing detailed info about the selected moon phase
// - MoonInfoCards: Stories
/* ======================================================== */

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { MOON_DATA } from "../data/moons";
import { getCalendarMoonAppearance, getCurrentNightDate, getMajorMoonPhase, getMajorMoonPhasesForMonth, getMoonAppearance, getNearestDatesByIndex, parseCalendarDate, parseSharedMoonIndex } from "../utils/lunarMath";
import { MoonHeader } from "../components/MoonHeader2";
import { MoonLei } from "../components/MoonLei";
import { MoonArtwork } from "../components/MoonArtwork";
import { MoonHeart } from "../components/MoonHeart";
// import { MoonInfoCards } from '../components/MoonInfoCards';
import { useLunarEngine } from "../hooks/useLunarEngine";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { addDays, format, isSameDay, subDays } from "date-fns";
import { useSearchParams } from "react-router";

const shortcutDateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
const shortcutAccessibleDateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "long", year: "numeric",
});
const getLiveDates = () => {
  const now = new Date();
  return { now, night: getCurrentNightDate(now) };
};

export const MoonDial = () => {
  const reduceMotion = useReducedMotion();
  const [searchParams, setSearchParams] = useSearchParams();
  const dateParam = searchParams.get("date");
  const browsedDate = useMemo(() => parseCalendarDate(dateParam), [dateParam]);
  const [liveDates, setLiveDates] = useState(() => getLiveDates());
  const selectedDate = browsedDate ?? liveDates.night;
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
  const month = selectedDate.getMonth();
  const year = selectedDate.getFullYear();
  const monthPhases = useMemo(() => getMajorMoonPhasesForMonth(new Date(year, month, 1)), [year, month]);
  const appearance = useMemo(() => browsedDate
    ? getCalendarMoonAppearance(browsedDate, majorPhase)
    : getMoonAppearance(liveDates.now), [browsedDate, liveDates.now, majorPhase]);
  const moonPreviews = useMemo(() => {
    if (isMobile) return undefined;
    return new Map(Array.from(getNearestDatesByIndex(selectedDate), ([id, date]) =>
      [id, { date, appearance: getCalendarMoonAppearance(date) }] as const));
  }, [isMobile, selectedDate]);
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
        <div role="group" aria-label="Major phases this month" className="flex w-full flex-wrap justify-center gap-2 sm:gap-3">
          {monthPhases.map(({ name, shortName, date, appearance }) => {
            const active = isSameDay(selectedDate, date);
            return (
              <button
                key={date.toISOString()}
                type="button"
                aria-label={`${name}, ${shortcutAccessibleDateFormat.format(date)}`}
                aria-current={active ? "date" : undefined}
                onClick={() => setSelectedDate(date)}
                className={`flex min-w-[3.25rem] flex-col items-center gap-1 rounded-xl border px-2 py-2
                  font-body text-xs leading-tight text-white sm:min-w-[4.5rem] sm:text-sm
                  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white
                  ${active
                    ? "border-[var(--color-accent-soft)] bg-[var(--color-accent-soft)]/20 shadow-[0_0_15px_rgba(212,80,150,0.4)]"
                    : "border-white/25 bg-white/5 hover:border-white/60 hover:bg-white/10"}`}
              >
                <span>{shortName}</span>
                <span className="size-8 sm:size-10" aria-hidden="true">
                  <AnimatePresence initial={false} mode="wait">
                    <motion.span
                      key={isSouthernHemisphere ? "south" : "north"}
                      className="block"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.25 }}
                    >
                      <MoonArtwork
                        night={15}
                        appearance={appearance}
                        alt=""
                        className={`size-8 sm:size-10 ${isSouthernHemisphere ? "rotate-180" : "rotate-0"}`}
                      />
                    </motion.span>
                  </AnimatePresence>
                </span>
                <time dateTime={format(date, "yyyy-MM-dd")}>{shortcutDateFormat.format(date)}</time>
              </button>
            );
          })}
        </div>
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

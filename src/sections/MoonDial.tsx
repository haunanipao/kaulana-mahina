/* ======================================================== */
// MoonDial.tsx - the main section of the app that renders the interactive moon dial and related information. It integrates:
// - MoonHeader: date navigation
// - MoonLei: the circular arrangement of moon phases that users can interact with
// - MoonHeart: the central display showing detailed info about the selected moon phase
// - MoonInfoCards: Stories
/* ======================================================== */

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MOON_DATA } from "../data/moons";
import { getCalendarMoonAppearance, getCurrentNightDate, getMajorMoonPhase, getMajorMoonPhasesForMonth, getMoonAppearance, getNearestDatesByIndex, getPinnedLunarIndex, parseCalendarDate, parseSharedMoonIndex } from "../utils/lunarMath";
import { Background } from "../components/Background";
import type { PaletteControls } from "../components/CalendarMenu";
import { Navigation } from "../components/Navigation";
import { MoonHeader } from "../components/MoonHeader";
import { MoonLei } from "../components/MoonLei";
import { MajorPhaseShortcuts } from "../components/MajorPhaseShortcuts";
import { MoonObservations } from "../components/MoonObservations";
import { NightDetails } from "../components/NightDetails";
import { MoonHeart } from "../components/MoonHeart";
// import { MoonInfoCards } from "../components/MoonInfoCards";
import { usePreference } from "../hooks/usePreference";
import { useMoonObservations, useObserver } from "../hooks/useMoonObservations";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { addDays, format, isSameDay, subDays } from "date-fns";
import { useSearchParams } from "react-router";

export const MoonDial = ({floating, ...paletteControls}: {floating: boolean} & PaletteControls) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const dateParam = searchParams.get("date");
  const browsedDate = useMemo(() => parseCalendarDate(dateParam), [dateParam]);
  const [timeFormat, setTimeFormat] = usePreference(
    "localStorage", "kaulana.timeFormat", ["12", "24"] as const, "12",
  );
  const observer = useObserver();
  const { place, zone } = observer;
  const [now, setNow] = useState(() => new Date());
  const liveKey = format(getCurrentNightDate(now, zone), 'yyyy-MM-dd');
  const selectedDate = useMemo(() => browsedDate ?? parseCalendarDate(liveKey)!, [browsedDate, liveKey]);
  const formattedDate = format(selectedDate, 'yyyy-MM-dd');
  const times = useMoonObservations(selectedDate, place);
  const calendarIndex = useMemo(() => getPinnedLunarIndex(selectedDate, zone), [selectedDate, zone]);
  const index = browsedDate
    ? parseSharedMoonIndex(searchParams.get("moon")) ?? calendarIndex
    : calendarIndex;

  useEffect(() => {
    if (browsedDate) return;
    const refresh = () => setNow(new Date());
    refresh();
    const timer = window.setInterval(refresh, 15_000);
    return () => window.clearInterval(timer);
  }, [browsedDate]);

  const goToTonight = () => {
    setNow(new Date());
    if (!searchParams.has("date") && !searchParams.has("moon")) return;
    const params = new URLSearchParams(searchParams);
    params.delete("date");
    params.delete("moon");
    setSearchParams(params);
  };
  
  // Manual orientation lasts until the observer changes place.
  const [hemisphereOverride, setHemisphere] = useState<boolean>();
  const isSouthernHemisphere = hemisphereOverride ?? ((place?.lat ?? 0) < 0);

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
  const variant = import.meta.env.DEV && !isMobile ? searchParams.get("header") : null;
  const study = isMobile ? undefined : variant === "a" || variant === "b" ? variant : "c";

   // RESPONSIVE RADIUS
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      setWindowHeight(window.innerHeight);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Reserve space for the controls and Papa without compressing the lei into the heart.
  const headerHeight = {
    a: 214,
    b: windowWidth >= 1100 ? 144 : 214,
    c: windowHeight <= 900 ? 227 : 279,
  };
  const dynamicRadius = study
    ? Math.min(400, windowWidth / 2 - 54, Math.max(310, (windowHeight * .9 - headerHeight[study]) / 2.2))
    : 0; // Mobile uses Orbit instead of a lei.
  const activeMoon = MOON_DATA.find((moon) => moon.id === index) || MOON_DATA[0];
  // Animate the short arc across the night 30 to 1 boundary.
  const angle = (activeMoon.id - 15) * 12;
  const [orbitAngle, setOrbitAngle] = useState(angle);
  useEffect(() => {
    setOrbitAngle(previous => angle + 360 * Math.round((previous - angle) / 360));
  }, [angle]);
  const majorPhase = useMemo(() => getMajorMoonPhase(selectedDate, zone), [selectedDate, zone]);
  const month = selectedDate.getMonth();
  const year = selectedDate.getFullYear();
  const monthPhases = useMemo(() => getMajorMoonPhasesForMonth(new Date(year, month, 1), zone), [year, month, zone]);
  const appearance = useMemo(() => browsedDate
    ? getCalendarMoonAppearance(browsedDate, majorPhase, zone)
    : getMoonAppearance(now), [browsedDate, now, majorPhase, zone]);
  const moonPreviews = useMemo(() => {
    if (isMobile) return undefined;
    return new Map(Array.from(getNearestDatesByIndex(selectedDate, zone), ([id, date]) =>
      [id, { date, appearance: getCalendarMoonAppearance(date, undefined, zone) }] as const));
  }, [isMobile, selectedDate, zone]);
  const handleMoonClick = (id: number) => {
    if (id === index) return;
    const newDate = moonPreviews
      ? moonPreviews.get(id)?.date
      : getNearestDatesByIndex(selectedDate, zone).get(id);
    if (newDate) setSelectedDate(newDate);
  };

  const nextDay = () => setSelectedDate(addDays(selectedDate, 1));
  const prevDay = () => setSelectedDate(subDays(selectedDate, 1));

  return (
    <>
    <Navigation
      {...paletteControls}
      mobile={isMobile}
      south={isSouthernHemisphere}
      onHemisphere={setHemisphere}
      timeFormat={timeFormat}
      onTimeFormat={setTimeFormat}
      date={selectedDate}
      moon={activeMoon}
      angle={angle}
      appearance={appearance}
    />
    <section data-floating={floating && isMobile || undefined} data-study={study} id="moondial" data-hemisphere={isSouthernHemisphere ? "south" : "north"} className="calendar-hero relative flex flex-col items-center min-h-screen pt-28 md:pt-32 pb-16 px-5 md:px-10 gap-4 md:gap-8 overflow-hidden">
      <Background />
      {import.meta.env.DEV && variant && study && (
        <div className="study-switch" role="group" aria-label="Compare headers">
          {(["a", "b", "c"] as const).map(id => (
            <button key={id} aria-pressed={study === id} onClick={() => {
              const params = new URLSearchParams(searchParams);
              params.set("header", id);
              setSearchParams(params, { replace: true });
            }}>{id === "a" ? "A · Floating" : id === "b" ? "B · Minimal" : "C · Hybrid"}</button>
          ))}
        </div>
      )}
      <h1 className="sr-only">Kaulana Mahina: Hawaiian Lunar Calendar</h1>
      
      {/* SCREEN READER ANNOUNCER FOR DYNAMIC UPDATES */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {`Current selected moon phase: ${activeMoon.name || activeMoon.englishName}. Night of ${format(selectedDate, "d MMMM yyyy")}.`}
      </div>
      
      <div className="calendar-stack z-30 flex w-full scale-95 flex-col items-center gap-3 md:scale-100">
        <MoonHeader
          floating={floating && isMobile}
          study={study}
          browsing={!!browsedDate || searchParams.has("moon")}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          onTonight={goToTonight}
        >
          <MajorPhaseShortcuts
            phases={monthPhases}
            timeFormat={timeFormat}
            selectedDate={selectedDate}
            isSouthernHemisphere={isSouthernHemisphere}
            onSelectDate={setSelectedDate}
          />
        </MoonHeader>
      </div>

      {/* Main Content Area */}
      <div className={`relative flex flex-col items-center w-full ${isMobile ? 'mobile-orbit' : 'justify-center'}`}>
        
        {/* The Heart of the Moon (Always centered/visible) */}
        <motion.div 
          className="relative flex items-center justify-center" 
          style={{ 
            width: isMobile ? '100%' : dynamicRadius * 2.2, 
            height: isMobile ? "auto" : dynamicRadius * 2.2,
            ...(!isMobile && { "--heart-scale": dynamicRadius / 360 }),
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
              <div className="orbit-marker" aria-hidden="true"
                style={{ transform: `rotate(${orbitAngle}deg)` }} />
              <button
                type="button"
                aria-label="Previous day"
                onClick={prevDay}
                className="orbit-step absolute left-0 z-40 rounded-full text-[var(--color-accent-soft)] transition-colors hover:bg-white/10 active:scale-95"
              >
                <ArrowLeft size={36} strokeWidth={1.4} aria-hidden="true" />
              </button>
              <button 
                type="button"
                aria-label="Next day"
                onClick={nextDay}
                className="orbit-step absolute right-0 z-40 rounded-full text-[var(--color-accent-soft)] transition-colors hover:bg-white/10 active:scale-95"
              >
                <ArrowRight size={36} strokeWidth={1.4} aria-hidden="true" />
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

          <MoonHeart activeMoon={activeMoon} appearance={appearance} isSouthernHemisphere={isSouthernHemisphere}>
            <MoonObservations
              activeMoon={activeMoon}
              dateParam={formattedDate}
              place={place}
              remembered={observer.remembered}
              times={times}
              timeFormat={timeFormat}
              onChoose={(next, remember) => {
                observer.choose(next, remember);
                setHemisphere(undefined);
                if (searchParams.has('moon')) {
                  const params = new URLSearchParams(searchParams);
                  params.delete('moon');
                  setSearchParams(params);
                }
              }}
            />
          </MoonHeart>
        </motion.div>
      </div>
      <p className="sky-verse">
        Observe above
        <span lang="haw">Kilo i luna</span>
      </p>
      <p className="papa-verse">
        <span lang="haw">ʻIke i lalo</span>
        Discover below
      </p>
    </section>
    <NightDetails activeMoon={activeMoon} appearance={appearance} isSouthernHemisphere={isSouthernHemisphere} />
    </>
  );
};

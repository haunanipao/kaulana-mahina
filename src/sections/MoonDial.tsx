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
import { getCurrentNightDate, rolloverHour, getCalendarMoonAppearance, getMajorMoonPhase, getMajorMoonPhasesForMonth, getMoonAppearance, getNearestDatesByIndex, getPinnedLunarIndex, parseCalendarDate, parseSharedMoonIndex } from "../utils/lunarMath";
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
import { fromZonedTime, toZonedTime } from "date-fns-tz";
import { placeLabel, places } from "../services/observations";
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
  const preview = import.meta.env.DEV && searchParams.has("clock");
  const place = observer.place ?? (preview ? places.find(p => p.name === "Honolulu")! : null);
  const zone = place?.zone ?? observer.zone;
  const [realNow, setNow] = useState(() => new Date());
  const [savedTradition, setTradition] = usePreference(
    "localStorage", "kaulana.tradition", ["Hawaiian", "Gregorian"] as const, "Hawaiian",
  );
  const [trial, setTrial] = useState<"Hawaiian" | "Gregorian">("Hawaiian");
  const tradition = preview ? trial : savedTradition;
  const [step, setStep] = useState(0);
  const anchor = format(toZonedTime(realNow, zone), "yyyy-MM-dd");
  const moments = useMemo(() => {
    if (!preview || !place) return null;
    const day = parseCalendarDate(anchor)!;
    return [rolloverHour.Gregorian, rolloverHour.Hawaiian].flatMap(hour => {
      day.setHours(hour, 0, 0, 0);
      const boundary = fromZonedTime(day, zone);
      return [new Date(+boundary - 60000), boundary];
    });
  }, [preview, place, anchor, zone]);
  const now = moments?.[step] ?? realNow;
  // The civil date always changes at midnight. Only the named moon follows
  // the selected timekeeping tradition. Browsed dates remain explicit.
  const liveKey = format(toZonedTime(now, zone), "yyyy-MM-dd");
  const phaseKey = format(getCurrentNightDate(now, zone, tradition), "yyyy-MM-dd");
  const selectedDate = useMemo(() => browsedDate ?? parseCalendarDate(liveKey)!, [browsedDate, liveKey]);
  const formattedDate = format(selectedDate, 'yyyy-MM-dd');
  const times = useMoonObservations(selectedDate, place);
  const calendarIndex = useMemo(
    () => getPinnedLunarIndex(browsedDate ?? parseCalendarDate(phaseKey)!, zone),
    [browsedDate, phaseKey, zone],
  );
  const index = browsedDate
    ? parseSharedMoonIndex(searchParams.get("moon")) ?? calendarIndex
    : calendarIndex;

  useEffect(() => {
    if (preview || browsedDate) return;
    const refresh = () => setNow(new Date());
    refresh();
    const timer = window.setInterval(refresh, 15_000);
    // Wake at midnight for the header, then again at 6 am if the moon
    // still belongs to the previous night.
    const day = parseCalendarDate(liveKey)!;
    const phasePending = phaseKey !== liveKey;
    const next = phasePending ? day : addDays(day, 1);
    next.setHours(phasePending ? rolloverHour[tradition] : 0, 0, 0, 0);
    const boundary = fromZonedTime(next, zone);
    const rollover = window.setTimeout(refresh, Math.max(0, +boundary - Date.now() + 1));
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(rollover);
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [preview, browsedDate, liveKey, phaseKey, tradition, zone]);

  const goToTonight = () => {
    setNow(new Date());
    if (!searchParams.has("date") && !searchParams.has("moon")) return;
    const params = new URLSearchParams(searchParams);
    params.delete("date");
    params.delete("moon");
    setSearchParams(params);
  };
  
  const [perspective, setPerspective] = usePreference(
    "localStorage", "kaulana.hemisphere", ["auto", "north", "south"] as const, "auto",
  );
  const hemisphere = perspective === "auto"
    ? (observer.automatic ? observer.automatic.lat < 0 : undefined)
    : perspective === "south";
  const isSouthernHemisphere = hemisphere ?? false;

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
    {preview && moments && (
      <aside aria-label="Preview clock" style={{position:"fixed",bottom:12,left:"50%",transform:"translateX(-50%)",
        zIndex:50,width:"min(96vw, 470px)",padding:12,background:"#211635",color:"white",
        border:"1px solid #a98ace",borderRadius:16,font:"14px/1.5 system-ui",textAlign:"center"}}>
        <div aria-live="polite">{place && placeLabel(place)} · {format(toZonedTime(now, zone), timeFormat === "12" ? "MMM d, h:mm a" : "MMM d, HH:mm")} · {tradition}</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:4,margin:"8px 0"}}>
          {(timeFormat === "12" ? ["11:59 pm", "12:00 am", "5:59 am", "6:00 am"] : ["23:59", "00:00", "05:59", "06:00"]).map((label,i) => (
            <button key={label} aria-pressed={moments[i] === now}
              style={{padding:"8px 0",borderRadius:8,background:moments[i] === now ? "#7849aa" : "#392952"}}
              onClick={() => { setStep(i); setSearchParams({clock:"1"}, {replace:true}); }}>{label}</button>
          ))}
        </div>
        <button style={{textDecoration:"underline"}} onClick={() => setTrial(trial === "Hawaiian" ? "Gregorian" : "Hawaiian")}>
          Try {trial === "Hawaiian" ? "Gregorian" : "Hawaiian"}
        </button> · <a href="/" style={{textDecoration:"underline"}}>Return to live calendar</a>
      </aside>
    )}
    <Navigation
      {...paletteControls}
      onReset={tradition !== "Hawaiian" || perspective !== "auto" || timeFormat !== "12" ||
        paletteControls.palette !== "deep-night" ? () => {
          (preview ? setTrial : setTradition)("Hawaiian");
          setPerspective("auto");
          setTimeFormat("12");
          paletteControls.onPalette("deep-night");
        } : undefined}
      mobile={isMobile}
      south={hemisphere}
      onHemisphere={south => setPerspective(south ? "south" : "north")}
      tradition={tradition}
      onTradition={preview ? setTrial : setTradition}
      timeFormat={timeFormat}
      onTimeFormat={setTimeFormat}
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

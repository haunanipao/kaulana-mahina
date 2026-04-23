import React, { useState, useEffect, useRef } from "react";
import { format, addDays, subDays, isValid, parse,} from "date-fns";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Info, Globe2, Moon as MoonIcon,} from "lucide-react";
import { MOON_DATA } from "../data/../data/moons";
import { calculateLunarIndex } from "../utils/lunarMath";
// import { LunarJournal } from "./LunarJournal";
import "../styles/theme-moon.css";

export const MoonDial = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(
    new Date(),
  );
  const [activeMoonId, setActiveMoonId] = useState<number>(1);
  const [isHoveredMoon, setIsHoveredMoon] = useState< number | null >(null);
  const [isSouthernHemisphere, setIsSouthernHemisphere] =
    useState(false);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200,
  );

  const dateInputRef = useRef<HTMLInputElement>(null);

  // Responsive radius
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () =>
      window.removeEventListener("resize", handleResize);
  }, []);

  const radius = windowWidth < 768 ? windowWidth / 2 - 30 : 360;

  // When date changes, calculate the new moon
  useEffect(() => {
    const index = calculateLunarIndex(selectedDate);
    setActiveMoonId(index);
  }, [selectedDate]);

  const activeMoon =
    MOON_DATA.find((m) => m.id === activeMoonId) ||
    MOON_DATA[0];

  const handlePrevDay = () => setSelectedDate(subDays(selectedDate, 1));
  const handleNextDay = () => setSelectedDate(addDays(selectedDate, 1));
  const setToday = () => setSelectedDate(new Date());

  const handleDateChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const newDate = new Date(e.target.value);
    // ensure we don't pick up time zone bugs
    const cleanDate = new Date(newDate.getTime() + newDate.getTimezoneOffset() * 60000,
    );
    if (isValid(cleanDate)) {
      setSelectedDate(cleanDate);
    }
  };

  return (
    <div className="relative w-full flex flex-col items-center justify-center min-h-[100vh] py-12 font-['Nunito',sans-serif]">

      {/* Controls Container */}
      <div className="relative z-30 flex flex-col items-center gap-4 w-full max-w-lg mb-8 md:mb-16 px-4">
        <div className="flex items-center justify-between w-full liquid-glass rounded-full shadow-2xl p-2 border border-white/10 relative">
          <button
            onClick={handlePrevDay}
            className="p-3 hover:bg-[var(--color-accent-soft)]/20 rounded-full transition-colors text-[var(--color-accent-soft)] hover:text-white"
          >
            <ChevronLeft size={24} strokeWidth={2.5} />
          </button>

          <div
            className="flex flex-col items-center min-w-[180px] md:min-w-[220px] cursor-pointer relative group"
            onClick={() => dateInputRef.current?.showPicker?.()}
          >
            <span className="text-xs text-[var(--color-accent-soft)]/80 tracking-widest uppercase font-bold group-hover:text-[var(--color-accent-soft)] transition-colors">
              {format(selectedDate, "MMM yyyy")}
            </span>
            <span className="text-lg md:text-2xl font-['Montserrat_Alternates',sans-serif] text-white font-bold tracking-wider relative flex items-center gap-2">
              {format(selectedDate, "d, EEEE")}
              <CalendarIcon
                size={24}
                className="opacity-50 group-hover:opacity-100 transition-opacity"
              />
            </span>
            <input
              ref={dateInputRef}
              type="date"
              className="absolute inset-0 opacity-0 cursor-pointer text-white/0 select-none pointer-events-none"
              value={format(selectedDate, "yyyy-MM-dd")}
              onChange={handleDateChange}
            />
          </div>

          <button
            onClick={handleNextDay}
            className="p-3 hover:bg-[var(--color-accent-soft)]/20 rounded-full transition-colors text-[var(--color-accent-soft)] hover:text-white"
          >
            <ChevronRight size={24} strokeWidth={2.5} />
          </button>
        </div>

        <div className="flex items-center justify-between w-full px-4 text-xs font-bold uppercase tracking-widest text-white/50">
          <button
            onClick={() =>
              setIsSouthernHemisphere(!isSouthernHemisphere)
            }
            className="flex items-center gap-2 hover:text-[var(--color-accent-soft)] transition-colors bg-white/5 px-3 py-1.5 rounded-full border border-white/5"
          >
            <Globe2 size={14} strokeWidth={2} />
            {isSouthernHemisphere
              ? "Southern Hemisphere"
              : "Northern Hemisphere"}
          </button>

          <button
            onClick={setToday}
            className="flex items-center gap-2 hover:text-[var(--color-accent-soft)] transition-colors bg-white/5 px-3 py-1.5 rounded-full border border-white/5"
          >
            <MoonIcon size={14} strokeWidth={2} />
            Return to Today
          </button>
        </div>
      </div>

      {/* Moom Dial Layout */}
      <div
        className="relative mt-8 md:mt-24 mb-16 md:mb-32 flex items-center justify-center pointer-events-none"
        style={{ width: radius * 2.5, height: radius * 2.5 }}
      >
        {/* Background Decor */}
        <div className="absolute inset-0 rounded-full border border-white/5 shadow-[0_0_150px_rgba(212,80,150,0.15)]" />
        <div className="absolute inset-8 rounded-full border border-[var(--color-accent-soft)]/20 border-dashed opacity-50" />
        <div className="absolute inset-16 rounded-full border border-white/5" />

        {/* Center Active Moon Info */}
        <div className="absolute z-10 flex flex-col items-center justify-center w-[250px] h-[250px] md:w-[500px] md:h-[500px] text-center p-4 md:p-8 bg-[#0a0514]/60 backdrop-blur-md rounded-full border border-[var(--color-accent-soft)]/20 shadow-[0_0_80px_rgba(0,0,0,0.8)] pointer-events-auto liquid-glass">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMoon.id}
              initial={{
                opacity: 0,
                scale: 0.9,
                filter: "blur(4px)",
              }}
              animate={{
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
              }}
              exit={{
                opacity: 0,
                scale: 1.1,
                filter: "blur(4px)",
              }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="flex flex-col items-center w-full">
              <img
                src={activeMoon.image}
                alt={activeMoon.name}
                className={`w-28 h-28 md:w-56 md:h-56 object-cover mb-4 md:mb-8 drop-shadow-[0_0_40px_rgba(212,80,150,0.3)] transition-transform duration-1000 ${isSouthernHemisphere ? "rotate-180" : ""}`}
              />
              <span className="text-[10px] md:text-sm uppercase tracking-[0.2em] md:tracking-[0.4em] text-[var(--color-accent-soft)] font-bold mb-2">
                Night {activeMoon.id} out of 30 • {activeMoon.anahulu}
              </span>
              <h2 className="text-3xl md:text-5xl font-['Montserrat_Alternates',sans-serif] text-white font-bold tracking-tight">
                {activeMoon.name}
              </h2>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Orbiting Moons */}
        {MOON_DATA.map((moon) => {
          // Calculate position
          // Muku (30) at bottom (90 deg), Hoku (15) at top (270 deg)
          // Left side ascending (1-14), Right side descending (16-29)
          const angleDeg = 90 + moon.id * 12;
          const angleRad = (angleDeg * Math.PI) / 180;

          const x = radius * Math.cos(angleRad);
          const y = radius * Math.sin(angleRad);

          const isActive = moon.id === activeMoonId;
          const isHovered = moon.id === isHoveredMoon;

          return (
            <motion.div
              key={moon.id}
              className="absolute origin-center pointer-events-auto"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                x: "-50%",
                y: "-50%",
                zIndex: isActive ? 30 : 10,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: moon.id * 0.02 }}
            >
              <button
                onMouseEnter={() => setIsHoveredMoon(moon.id)}
                onMouseLeave={() => setIsHoveredMoon(null)}
                onClick={() => setActiveMoonId(moon.id)}
                className={`relative group rounded-full transition-all duration-700 ease-out focus:outline-none ${
                  isActive
                    ? "ring-2 ring-[var(--color-accent-soft)] ring-offset-8 ring-offset-[#0a0514] scale-150 shadow-[0_0_30px_rgba(212,80,150,0.5)] z-40"
                    : "hover:scale-125 hover:ring-2 hover:ring-white/40 hover:z-30"
                }`}
              >
                <img
                  src={moon.image}
                  alt={moon.name}
                  className={`w-8 h-8 md:w-14 md:h-14 rounded-full object-cover transition-all duration-700 ${
                    isActive
                      ? "opacity-100"
                      : "opacity-50 hover:opacity-100"
                  } ${isSouthernHemisphere ? "rotate-180" : ""}`}
                />

                {/* Tooltip for hover */}
                <AnimatePresence>
                  {isHovered && !isActive && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        y: 10,
                        scale: 0.9,
                      }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 5, scale: 0.9 }}
                      className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/90 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider text-[var(--color-accent-soft)] border border-[var(--color-accent-soft)]/20 pointer-events-none drop-shadow-xl"
                    >
                      {moon.id}. {moon.name}
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Description, Modern Context & Journal Panel */}
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 px-6 z-10 relative mt-8 md:-mt-12">
        {/* Deep Meaning */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`desc-${activeMoon.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="liquid-glass border-white/10 rounded-3xl p-6 md:p-8 relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[var(--color-accent-soft)]/5 to-transparent opacity-50" />
            <h3 className="text-xl md:text-2xl font-['Montserrat_Alternates',sans-serif] text-white font-semibold mb-4 flex items-center gap-3 relative z-10">
              <span className="w-8 h-[2px] bg-white"></span>
              Traditional Meaning
            </h3>
            <p className="text-white/80 leading-relaxed text-base md:text-lg font-light relative z-10">
              {activeMoon.description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Modern Context */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`context-${activeMoon.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="liquid-glass border-[var(--color-accent-soft)]/30 rounded-3xl p-6 md:p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent-soft)]/10 blur-[60px] rounded-full" />
            <h3 className="text-xl md:text-2xl font-['Montserrat_Alternates',sans-serif] text-white font-semibold mb-4 flex items-center gap-3 relative z-10">
              <Info
                className="text-[var(--color-accent-soft)]"
                size={24}
                strokeWidth={2}
              />
              Modern Context
            </h3>
            <p className="text-white/90 leading-relaxed text-base md:text-lg relative z-10">
              {activeMoon.modernContext}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Lunar Journal Appears across both columns below */}
        {/* <LunarJournal
          moonId={activeMoon.id}
          moonName={activeMoon.name}
        /> */}
      </div>
    </div>
  );
};
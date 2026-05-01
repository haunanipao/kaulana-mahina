/* ============================================================================= */
// MoonHeader.tsx
// This component is responsible for rendering the header section of the Moon Dial, which includes:
// - Date navigation (previous/next day)
// - A date picker for direct selection
// - A toggle for switching between Northern and Southern Hemisphere views
// - A "Today" button to quickly jump to the current date
/* ============================================================================= */

import React, { useRef } from "react";
import { format, addDays, subDays, isValid } from "date-fns";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import { Button } from './Button';

interface MoonHeaderProps {
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  isSouthernHemisphere: boolean;
  setIsSouthernHemisphere: (val: boolean) => void;
}

export const MoonHeader = ({
  selectedDate,
  setSelectedDate,
  isSouthernHemisphere,
  setIsSouthernHemisphere,
}: MoonHeaderProps) => {
  const dateInputRef = useRef<HTMLInputElement>(null);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = new Date(e.target.value);
    const cleanDate = new Date(newDate.getTime() + newDate.getTimezoneOffset() * 60000);
    if (isValid(cleanDate)) setSelectedDate(cleanDate);
  };

  return (
    <div className="relative z-30 flex flex-col items-center w-full max-w-3xl mb-10 px-5 pt-20 md:pt-10 gap-10 transition-all">

      <div className="flex flex-col md:flex-row items-stretch w-full gap-5">
        {/* DATE NAVIGATION */}
        <div className="relative flex-[2] flex items-center justify-between w-full rounded-2xl px-2 py-2 gap-2 transition-all ui-glass-base text-highlight">
          <button
            onClick={() => setSelectedDate(subDays(selectedDate, 1))}
            className="p-3 rounded-full text-[var(--color-accent-soft)] transition-colors hover:bg-white/10 active:scale-90">
            <ChevronLeft size={24} />
          </button>
        
          <div 
            className="relative flex flex-col items-center group cursor-pointer"
            onClick={() => dateInputRef.current?.showPicker?.()}>

            <span className="day-name-glow text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] mb-1">
              {format(selectedDate, "EEEE")}
            </span>

            <div className="flex items-center text-lg md:text-2xl font-light text-white gap-3">
              {format(selectedDate, "d MMMM yyyy")}
              {/* <CalendarIcon size={22} className="text-[var(--color-accent-soft)] opacity-60 transition-opacity group-hover:opacity-100" 
              /> */}
            </div>

            <input
              ref={dateInputRef}
              type="date"
              className="absolute inset-0 opacity-0 cursor-pointer"
              value={format(selectedDate, "yyyy-MM-dd")}
              onChange={handleDateChange}
            />
          </div>

          <button
            onClick={() => setSelectedDate(addDays(selectedDate, 1))}
            className="p-3 rounded-full text-[var(--color-accent-soft)] transition-colors hover:bg-white/10 active:scale-90">
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Today Button */}
        <div className="flex-1 flex">
          <Button 
            label="Tonight's Moon" 
            onClick={() => setSelectedDate(new Date())} 
            icon="target" 
            variant="ghost" 
            size="md"
            className="w-full h-full min-h-[60px] !rounded-2xl border border-white/20 whitespace-nowrap shadow-orb-hover cursor-pointer ui-glass-base text-highlight"
          />
        </div>
      </div>

      {/* ROW 2: Hemisphere Toggle */}
      <div className="relative flex items-center w-full h-15 p-1 rounded-full border border-white/10 bg-white/5 cursor-pointer">
      <motion.div
        /* Added pointer-events-none so it doesn't block the cursor */
        className="absolute top-1 bottom-1 left-1 rounded-full border border-[var(--color-accent-soft)]/40 bg-[var(--color-accent-soft)]/20 shadow-[0_0_15px_rgba(212,80,150,0.4)] pointer-events-none "
        animate={{ x: isSouthernHemisphere ? "100%" : "0%", width: "calc(50% - 4px)" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      />
      
      <Button
        variant="toggle"
        label="North"
        icon="moon"
        size="sm"
        className={!isSouthernHemisphere ? "text-white drop-shadow-[0_0_8px_rgba(212,80,150,0.8)]" : "text-white/30 text-highlight"}
        onClick={() => setIsSouthernHemisphere(false)}
      />
      
      <Button
        variant="toggle"
        label="South"
        icon="moon"
        iconClassName="rotate-270"
        size="sm"
        className={isSouthernHemisphere ? "text-white drop-shadow-[0_0_8px_rgba(212,80,150,0.8)]" : "text-white/30"}
        onClick={() => setIsSouthernHemisphere(true)}
      />
      </div>
    </div>
  );
};
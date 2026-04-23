// MoonHeader.tsx
// This component is responsible for rendering the header section of the Moon Dial, which includes:
// - Date navigation (previous/next day)
// - A date picker for direct selection
// - A toggle for switching between Northern and Southern Hemisphere views
// - A "Today" button to quickly jump to the current date

import React, { useState, useEffect, useRef } from "react";
import { format, addDays, subDays, isValid } from "date-fns";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Moon as MoonIcon } from "lucide-react";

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
    <div className="relative z-30 flex flex-col items-center gap-4 w-full max-w-lg mb-8 md:mb-16 px-4 pt-0">
      {/* Date Navigation Bar */}
      <div className="flex items-center justify-between w-full liquid-glass rounded-full shadow-2xl p-2 border border-white/50 relative">
        <button
          onClick={() => setSelectedDate(subDays(selectedDate, 1))}
          className="p-3 hover:bg-white/20 rounded-full transition-colors text-[var(--color-accent-soft)]"
        >
          <ChevronLeft size={24} />
        </button>

        <div 
          className="flex flex-col items-center min-w-[180px] cursor-pointer group"
          onClick={() => dateInputRef.current?.showPicker?.()}
        >
          <span className="text-base text-[var(--color-accent-soft)]/90 tracking-widest uppercase font-bold">
            {/* {format(selectedDate, "EEEE")} */}
          </span>
          <span className="text-lg md:text-2xl font-regular text-white flex items-center gap-4">
            {format(selectedDate, "EEEE")}  {format(selectedDate, "d, MMMM yyyy")}
            <button
            onClick={() => setSelectedDate(subDays(selectedDate, 1))}
              className="p-3 hover:bg-white/20 rounded-full transition-colors text-[var(--color-accent-soft)]">
            <CalendarIcon size={24} />
            </button>
          </span>
          <input
            ref={dateInputRef}
            type="date"
            className="absolute inset-0 opacity-0 pointer-events-none"
            value={format(selectedDate, "yyyy-MM-dd")}
            onChange={handleDateChange}
          />
        </div>

        <button
          onClick={() => setSelectedDate(addDays(selectedDate, 1))}
          className="p-3 hover:bg-white/20 rounded-full transition-colors text-[var(--color-accent-soft)]"
        >
          <ChevronRight size={24} />
        </button>

      </div>
      {/* "Today's Moon" Button */}
      <div className="w-full flex justify-center mb-2">
        <button
          onClick={() => setSelectedDate(new Date())}
          className="flex items-center gap-2 px-6 py-2 rounded-full bg-white/5 border border-white/10 text-[11px] font-bold uppercase tracking-widest text-white/50 hover:text-[var(--color-accent-soft)] hover:bg-white/10 transition-all"
        >
          <MoonIcon size={14} />
          Today's Moon
        </button>
      </div>
      {/* The Sliding Hemisphere Toggle */}
      <div className="flex items-center justify-between w-full px-2">
        <div className="relative flex items-center bg-white/5 p-1 rounded-full border border-white/10 w-96 h-10">
          {/* The Sliding Pill */}
          <motion.div
            className="absolute top-1 bottom-1 left-1 bg-[var(--color-accent-soft)]/40 rounded-full border border-[var(--color-accent-soft)]/60"
            initial={false}
            animate={{ 
              x: isSouthernHemisphere ? "100%" : "0%",
              width: "calc(50% - 4px)" 
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
          <button
            onClick={() => setIsSouthernHemisphere(false)}
            className={`relative z-10 flex-1 text-[12px] font-bold uppercase transition-colors ${!isSouthernHemisphere ? "text-white" : "text-white/50"}`}
          >
            Northern Hemisphere
          </button>
          <button
            onClick={() => setIsSouthernHemisphere(true)}
            className={`relative z-10 flex-1 text-[12px] font-bold uppercase transition-colors ${isSouthernHemisphere ? "text-white" : "text-white/50"}`}
          >
            Southern Hemisphere
          </button>
        </div>
      </div>
    </div>
  );
};
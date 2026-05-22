/* ======================================================== */
// MoonHeader.tsx
// This component renders the header section of the Moon Dial:
// - Date navigation (previous/next day)
// - A date picker for direct selection
// - A toggle for switching between Northern and Southern Hemisphere views which matches the user IP
// - A "Today" button to quickly jump to the current date
/* ======================================================== */

import React, { useRef } from "react";
import { format, addDays, subDays, isValid } from "date-fns";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Moon } from "lucide-react";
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
    <div className="relative z-30 flex flex-col items-center w-full max-w-4xl mb-10 px-5 pt-20 md:pt-10 gap-5 transition-all">

      <div className="flex flex-col md:flex-row items-stretch w-full gap-5">
        {/* DATE NAVIGATION */}
        <div className="relative flex-[2.5] flex items-center justify-between w-full rounded-2xl px-2 py-2 gap-2 transition-all ui-glass-base text-highlight">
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

        {/* ROW 1.2: Today Button and Hemisphere Switcher */}
        <div className="flex flex-1 gap-5">
          {/* Today Button */}
          <div className="flex-1 flex">
            <Button 
              label="Tonight" 
              onClick={() => setSelectedDate(new Date())} 
              icon="target" 
              variant="ghost" 
              size="md"
              className="w-full h-full min-h-[60px] !rounded-2xl border border-white/20 whitespace-nowrap shadow-orb-hover cursor-pointer ui-glass-base text-highlight"
            />
          </div>

          {/* Hemisphere Toggle */}
          <div className="flex-1 relative flex items-center h-full p-1.5 rounded-2xl border border-white/10 ui-glass-base overflow-hidden gap-1">
            <motion.div
              className="absolute top-1.5 bottom-1.5 left-1.5 rounded-xl border border-[var(--color-accent-soft)]/40 bg-[var(--color-accent-soft)]/20 shadow-[0_0_15px_rgba(212,80,150,0.4)] pointer-events-none"
              animate={{ x: isSouthernHemisphere ? "100%" : "0%", width: "calc(50% - 6px)" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
            
            <button
              onClick={() => setIsSouthernHemisphere(false)}
              className={`flex-1 z-10 flex flex-col items-center justify-center py-2 transition-all group ${!isSouthernHemisphere ? 'text-white' : 'text-white/30 hover:text-white/60'}`}
            >
              <Moon size={18} className={`rotate-90 scale-x-[-1] ${!isSouthernHemisphere ? "drop-shadow-[0_0_15px_rgba(212,80,150,0.8)]" : ""}`} />
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold mt-2">North</span>
            </button>
            
            <button
              onClick={() => setIsSouthernHemisphere(true)}
              className={`flex-1 z-10 flex flex-col items-center justify-center py-2 transition-all group ${isSouthernHemisphere ? 'text-white' : 'text-white/30 hover:text-white/60'}`}
            >
              <Moon size={18} className={`-rotate-90 ${isSouthernHemisphere ? "drop-shadow-[0_0_15px_rgba(212,80,150,0.8)]" : ""}`} />
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold mt-2">South</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

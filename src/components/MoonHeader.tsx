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
    <div className="relative z-30 flex flex-col items-center w-full max-w-7xl mb-8 px-6 pt-10 md:pt-10 gap-4 md:gap-6 transition-all">

      <div className="flex flex-col md:flex-row items-stretch w-full max-w-4xl gap-4 md:gap-6">
        
        {/* 1. TONIGHT BUTTON (Left) */}
        <div className="flex-1 flex order-2 md:order-1">
          <Button 
            label="Tonight" 
            onClick={() => setSelectedDate(new Date())} 
            icon="target" 
            variant="ghost" 
            size="md"
            className="w-full h-full min-h-[70px] !rounded-2xl border border-white/20 whitespace-nowrap cursor-pointer ui-glass-base text-highlight text-sm md:text-base font-bold tracking-widest"
          />
        </div>

        {/* 2. DATE NAVIGATION (Center - Primary Focus) */}
        <div className="relative flex-[1.5] md:flex-[1.5] flex items-center justify-between w-full rounded-2xl px-4 py-3 md:px-6 md:py-2 gap-4 transition-all ui-glass-base text-highlight order-1 md:order-2">
          <button
            onClick={() => setSelectedDate(subDays(selectedDate, 1))}
            className="p-2 rounded-full text-[var(--color-accent-soft)] transition-colors hover:bg-white/10 active:scale-90">
            <ChevronLeft size={28} />
          </button>
        
          <div 
            className="relative flex flex-col items-center group cursor-pointer"
            onClick={() => dateInputRef.current?.showPicker?.()}>

            <span className="day-name-glow text-xs font-bold uppercase tracking-[0.4em] mb-1">
              {format(selectedDate, "EEEE")}
            </span>

            <div className="flex items-center text-lg md:text-xl font-semibold text-white gap-3 whitespace-nowrap">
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
            className="p-2 rounded-full text-[var(--color-accent-soft)] transition-colors hover:bg-white/10 active:scale-90">
            <ChevronRight size={28} />
          </button>
        </div>

        {/* 3. HEMISPHERE TOGGLE (Right) */}
        <div className="flex-1 md:flex-1 flex order-3">
          <div className="relative flex items-center w-full h-full min-h-[70px] p-1.5 rounded-2xl border border-white/10 ui-glass-base overflow-hidden gap-[5px]">
            <motion.div
              className="absolute top-1.5 bottom-1.5 left-1.5 rounded-xl border border-[var(--color-accent-soft)]/40 bg-[var(--color-accent-soft)]/20 shadow-[0_0_15px_rgba(212,80,150,0.4)] pointer-events-none"
              animate={{ 
                x: isSouthernHemisphere ? "calc(100% + 5px)" : "0%", 
                width: "calc(50% - 7.5px)" 
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
            
            <Button
              variant="toggle"
              label="North"
              icon="moon"
              onClick={() => setIsSouthernHemisphere(false)}
              iconClassName={`rotate-90 scale-x-[-1] transition-transform ${!isSouthernHemisphere ? "drop-shadow-[0_0_15px_rgba(212,80,150,0.8)]" : ""}`}
              className={`flex-1 flex-col py-2 !gap-0 ${!isSouthernHemisphere ? 'text-white' : 'text-white/30 hover:text-white/60'}`}
              style={{ fontSize: '10px' }} // Ensuring label size matches previous design
            />
            
            <Button
              variant="toggle"
              label="South"
              icon="moon"
              onClick={() => setIsSouthernHemisphere(true)}
              iconClassName={`-rotate-90 transition-transform ${isSouthernHemisphere ? "drop-shadow-[0_0_15px_rgba(212,80,150,0.8)]" : ""}`}
              className={`flex-1 flex-col py-2 !gap-0 ${isSouthernHemisphere ? 'text-white' : 'text-white/30 hover:text-white/60'}`}
              style={{ fontSize: '10px' }} // Ensuring label size matches previous design
            />
          </div>
        </div>

      </div>
    </div>
  );
};

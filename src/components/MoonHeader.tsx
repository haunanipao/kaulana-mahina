// MoonHeader.tsx
// This component is responsible for rendering the header section of the Moon Dial, which includes:
// - Date navigation (previous/next day)
// - A date picker for direct selection
// - A toggle for switching between Northern and Southern Hemisphere views
// - A "Today" button to quickly jump to the current date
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
    <div className="relative z-30 flex flex-col items-center gap-6 w-full max-w-lg mb-10 px-4 pt-16 md:pt-4 transition-all">

      {/* ROW 1: Date Navigation + Today's Moon */}
      <div className="flex flex-col sm:flex-row items-center gap-4 w-full">
        <div className="date-nav-instrument group flex-1 w-full flex items-center justify-between liquid-glass rounded-full shadow-2xl p-2 border border-white/30 relative hover:shadow-[0_0_20px_rgba(212,80,150,0.4)]">
          <button
            onClick={() => setSelectedDate(subDays(selectedDate, 1))}
            className="p-3 hover:bg-white/10 rounded-full transition-colors text-[var(--color-accent-soft)] active:scale-90"
          >
            <ChevronLeft size={24} />
          </button>

          <div 
            className="flex flex-col items-center cursor-pointer group relative"
            onClick={() => dateInputRef.current?.showPicker?.()}
          >
            <span className="day-name-glow text-[10px] tracking-[0.3em] uppercase font-bold mb-1">
              {format(selectedDate, "EEEE")}
            </span>

            <div className="text-lg md:text-xl font-light text-white flex items-center gap-3">
              {format(selectedDate, "d MMMM yyyy")}
              <CalendarIcon size={18} className="text-[var(--color-accent-soft)] opacity-60 group-hover:opacity-100 transition-opacity" />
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
            className="p-3 hover:bg-white/10 rounded-full transition-colors text-[var(--color-accent-soft)] active:scale-90"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Today Button */}
        <Button 
          label="Today's Moon" 
          onClick={() => setSelectedDate(new Date())} 
          icon="target" 
          variant="ghost" 
          size="md"
          className="w-full sm:w-auto whitespace-nowrap shadow-orb-hover cursor-pointer"
        />
      </div>

      {/* ROW 2: Hemisphere Toggle */}
      <div className="relative flex items-center bg-white/5 p-1 rounded-full border border-white/10 w-full h-12 glass-glint cursor-pointer">
      <motion.div
        /* Added pointer-events-none so it doesn't block the cursor */
        className="absolute top-1 bottom-1 left-1 bg-[var(--color-accent-soft)]/20 rounded-full border border-[var(--color-accent-soft)]/40 shadow-[0_0_15px_rgba(212,80,150,0.4)] pointer-events-none"
        animate={{ x: isSouthernHemisphere ? "100%" : "0%", width: "calc(50% - 4px)" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      />
      
      <Button
        variant="toggle"
        label="North"
        icon="moon"
        size="sm"
        className={!isSouthernHemisphere ? "text-white drop-shadow-[0_0_8px_rgba(212,80,150,0.8)]" : "text-white/30"}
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
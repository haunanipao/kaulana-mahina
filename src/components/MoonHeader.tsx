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
    <div className="relative z-30 flex flex-col items-center gap-6 w-full max-w-lg mb-10 md:mb-16 px-4">

      {/* 1. Date Navigation */}
      <div className="flex items-center justify-between w-full liquid-glass rounded-full shadow-2xl p-2 border border-white/30 relative">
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
          <span className="text-[10px] text-[var(--color-accent-soft)] tracking-[0.3em] uppercase font-bold mb-1 opacity-80">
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

      {/* 2. Today Button */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button 
          label="Today's Moon" 
          onClick={() => setSelectedDate(new Date())} 
          icon="moon" 
          variant="ghost" 
          className="hover:text-[#ff71ce] hover:border-[#ff71ce]/50 transition-colors"
          size="sm"
        />
      </div>

      {/* 3. Hemisphere Toggle */}
      <div className="relative flex items-center bg-white/5 p-1 rounded-full border border-white/10 w-full h-12">
        <motion.div
          className="absolute top-1 bottom-1 left-1 bg-white/10 rounded-full border border-white/20"
          animate={{ x: isSouthernHemisphere ? "100%" : "0%", width: "calc(50% - 4px)" }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
        
        <Button
          variant="toggle"
          label="North"
          icon="moon"
          size="sm"
          className={!isSouthernHemisphere ? "text-white" : "text-white/40"}
          onClick={() => setIsSouthernHemisphere(false)}
        />
        
        <Button
          variant="toggle"
          label="South"
          icon="moon"
          iconClassName="rotate-270" // Flipped moon for the Southern Hemisphere!
          size="sm"
          className={isSouthernHemisphere ? "text-white" : "text-white/40"}
          onClick={() => setIsSouthernHemisphere(true)}
        />
      </div>
    </div>
  );
};
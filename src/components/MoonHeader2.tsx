/* ======================================================== */
// MoonHeader.tsx
/* ======================================================== */

import React, { useRef, useState, useEffect } from "react";
import { format, addDays, subDays, isValid, parse } from "date-fns";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Moon, Edit3, Check } from "lucide-react";
import { Button } from './Button';

interface MoonHeaderProps {
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  onTonight: () => void;
  isSouthernHemisphere: boolean;
  setIsSouthernHemisphere: (val: boolean) => void;
}

export const MoonHeader = ({
  selectedDate,
  setSelectedDate,
  onTonight,
  isSouthernHemisphere,
  setIsSouthernHemisphere,
}: MoonHeaderProps) => {
  const editDateButtonRef = useRef<HTMLButtonElement>(null);
  const restoreDateFocus = useRef(false);
  const [isEditing, setIsEditing] = useState(false);
  const [typeableDate, setTypeableDate] = useState("");

  // Sync state if date shifts externally
  useEffect(() => {
    setTypeableDate(format(selectedDate, "d MMMM yyyy"));
  }, [selectedDate]);

  useEffect(() => {
    if (!isEditing && restoreDateFocus.current) {
      restoreDateFocus.current = false;
      editDateButtonRef.current?.focus();
    }
  }, [isEditing]);

  // Parses typed string inputs like "1 December 1758" or "01/12/1758"
  const handleTypedSubmit = (returnFocus: boolean) => {
    restoreDateFocus.current = returnFocus;
    setIsEditing(false);
    
    // Try explicit formats (e.g., "1 December 1758" or standard short formats)
    let parsed = parse(typeableDate, "d MMMM yyyy", new Date());
    
    if (!isValid(parsed)) {
      parsed = new Date(typeableDate); // Fallback to native engine parser
    }

    if (isValid(parsed) && parsed.getFullYear() >= 100) {
      parsed.setHours(12, 0, 0, 0);
      setSelectedDate(parsed);
    } else {
      // Revert if completely invalid
      setTypeableDate(format(selectedDate, "d MMMM yyyy"));
    }
  };

  return (
    <div className="relative z-30 flex flex-col items-center w-full max-w-7xl mb-0 px-6 pt-10 md:pt-10 gap-4 md:gap-6 transition-all">

      <div className="flex flex-col md:flex-row items-stretch w-full max-w-4xl gap-4 md:gap-6">
        
        {/* 1. TONIGHT BUTTON (Left) */}
        <div className="flex-1 flex order-2 md:order-1">
          <Button 
            label="Tonight" 
            onClick={onTonight}
            icon="target" 
            variant="ghost" 
            size="md"
            className="w-full h-full min-h-[70px] !rounded-2xl border border-white/20 whitespace-nowrap cursor-pointer ui-glass-base text-highlight text-sm md:text-base font-bold tracking-widest"
          />
        </div>

        {/* 2. DATE NAVIGATION (Center - Primary Focus) */}
        <div className="relative flex-[1.5] md:flex-[1.5] flex items-center justify-between w-full rounded-2xl px-4 py-3 md:px-6 md:py-2 gap-4 transition-all ui-glass-base text-highlight order-1 md:order-2">
          <button
            type="button"
            aria-label="Previous day"
            onClick={() => setSelectedDate(subDays(selectedDate, 1))}
            className="p-2 rounded-full text-[var(--color-accent-soft)] transition-colors hover:bg-white/10 active:scale-90">
            <ChevronLeft size={28} aria-hidden="true" />
          </button>
        
          <div className="relative flex flex-col items-center group min-w-[180px]">
            <span className="day-name-glow text-xs font-bold uppercase tracking-[0.4em] mb-1">
              Night of {format(selectedDate, "EEEE")}
            </span>

            {isEditing ? (
              <form
                className="flex min-w-0 items-center gap-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  handleTypedSubmit(true);
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    handleTypedSubmit(false);
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    event.preventDefault();
                    setTypeableDate(format(selectedDate, "d MMMM yyyy"));
                    restoreDateFocus.current = true;
                    setIsEditing(false);
                  }
                }}
              >
                <input
                  type="text"
                  aria-label="Date"
                  value={typeableDate}
                  onChange={(e) => setTypeableDate(e.target.value)}
                  onFocus={(e) => e.currentTarget.select()} // <-- HIGHLIGHTS EVERYTHING
                  autoFocus
                  placeholder="MM/DD/YYYY" // Clear placeholder hints to match their typed style
                  className="w-full min-w-0 bg-white/10 border border-white/20 text-white rounded-lg px-2 py-0.5 text-center text-sm md:text-base font-semibold focus:outline-none focus:border-[var(--color-accent-soft)]"
                />
                <button
                  type="submit"
                  aria-label="Save date"
                  onMouseDown={(event) => event.preventDefault()}
                  className="shrink-0 text-emerald-400 hover:scale-110 transition-transform"
                >
                  <Check size={20} aria-hidden="true" />
                </button>
              </form>
            ) : (
              <button
                ref={editDateButtonRef}
                type="button"
                aria-label={`Edit date, ${format(selectedDate, "d MMMM yyyy")}`}
                className="flex items-center rounded text-lg md:text-xl font-semibold text-white gap-2 whitespace-nowrap cursor-pointer hover:text-white/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent-soft)]"
                onClick={() => setIsEditing(true)}
              >
                {format(selectedDate, "d MMMM yyyy")}
                <Edit3 size={20} className="opacity-60 group-hover:opacity-100 transition-opacity" />
              </button>
            )}
          </div>

          <button
            type="button"
            aria-label="Next day"
            onClick={() => setSelectedDate(addDays(selectedDate, 1))}
            className="p-2 rounded-full text-[var(--color-accent-soft)] transition-colors hover:bg-white/10 active:scale-90">
            <ChevronRight size={28} aria-hidden="true" />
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
              aria-pressed={!isSouthernHemisphere}
              icon="moon"
              onClick={() => setIsSouthernHemisphere(false)}
              iconClassName={`rotate-90 scale-x-[-1] transition-transform ${!isSouthernHemisphere ? "drop-shadow-[0_0_15px_rgba(212,80,150,0.8)]" : ""}`}
              className={`flex-1 flex-col py-2 !gap-0 ${!isSouthernHemisphere ? 'text-white' : 'text-white/30 hover:text-white/60'}`}
              style={{ fontSize: '10px' }}
            />
            
            <Button
              variant="toggle"
              label="South"
              aria-pressed={isSouthernHemisphere}
              icon="moon"
              onClick={() => setIsSouthernHemisphere(true)}
              iconClassName={`-rotate-90 transition-transform ${isSouthernHemisphere ? "drop-shadow-[0_0_15px_rgba(212,80,150,0.8)]" : ""}`}
              className={`flex-1 flex-col py-2 !gap-0 ${isSouthernHemisphere ? 'text-white' : 'text-white/30 hover:text-white/60'}`}
              style={{ fontSize: '10px' }}
            />
          </div>
        </div>

      </div>
    </div>
  );
};

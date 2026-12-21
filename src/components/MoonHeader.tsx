/* ======================================================== */
// MoonHeader.tsx
/* ======================================================== */

import React, { useRef, useState, useEffect } from "react";
import { format, addDays, subDays, isValid, parse } from "date-fns";
import { ChevronLeft, ChevronRight, ArrowLeft, ArrowRight, Edit3, Check } from "lucide-react";
import { Button } from './Button';

const headerGlass = "border border-white/25 bg-white/5";

interface MoonHeaderProps {
  children: React.ReactNode;
  floating: boolean;
  study?: "a" | "b" | "c";
  browsing: boolean;
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  onTonight: () => void;
}

export const MoonHeader = ({
  children, floating, study, browsing, selectedDate,
  setSelectedDate,
  onTonight,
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

  const belowShortcuts = floating || study === "c";
  const tonight = (
    <Button
      label={study || floating ? "Back to tonight" : "Tonight"}
      style={(study || floating) && !browsing ? { visibility: "hidden" } : undefined}
      onClick={() => {
        onTonight();
        if (study || floating) editDateButtonRef.current?.focus();
      }}
      icon="undo"
      variant="ghost"
      size="md"
      className={`tonight w-full h-full min-h-[70px] !rounded-2xl whitespace-nowrap cursor-pointer text-sm md:text-base font-bold tracking-widest ${headerGlass}`}
    />
  );

  return (
    <>
    <div className="calendar-top relative z-30 flex flex-col items-center w-full max-w-7xl mb-0 md:px-6 md:pt-10 gap-4 md:gap-6 transition-all">

      <div className="calendar-controls flex flex-col md:flex-row items-stretch w-full max-w-4xl gap-4 md:gap-6">

        {!belowShortcuts && <div className="flex-1 flex order-2 md:order-1">{tonight}</div>}

        {/* 2. DATE NAVIGATION (Center - Primary Focus) */}
        <div className={`calendar-date relative flex-[1.5] md:flex-[1.5] flex items-center justify-between w-full rounded-2xl px-4 py-3 md:px-6 md:py-2 gap-4 order-1 md:order-2 ${headerGlass}`}>
          {study && (<button
            type="button"
            aria-label="Previous day"
            onClick={() => setSelectedDate(subDays(selectedDate, 1))}
            className="p-2 rounded-full text-[#f5a2cd] transition-colors hover:bg-white/10 active:scale-90">
            {study === "c" ? <ArrowLeft size={36} strokeWidth={1.4} aria-hidden="true" /> : <ChevronLeft size={28} aria-hidden="true" />}
          </button>)}

          <div className="date-field relative flex flex-col items-center group">
            <span className="text-[#ffc2e2] text-xs font-bold uppercase tracking-[0.4em] mb-1">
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
                title={study === "c" ? "Edit date" : undefined}
                aria-label={`Edit date, ${format(selectedDate, "d MMMM yyyy")}`}
                className="flex items-center rounded text-lg md:text-xl font-semibold text-white gap-2 whitespace-nowrap cursor-pointer hover:text-white/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent-soft)]"
                onClick={() => setIsEditing(true)}
              >
                {format(selectedDate, "d MMMM yyyy")}
                {!floating && study !== "c" && <Edit3 size={20} className="opacity-60 group-hover:opacity-100 transition-opacity" />}
              </button>
            )}
          </div>

          {study && (<button
            type="button"
            aria-label="Next day"
            onClick={() => setSelectedDate(addDays(selectedDate, 1))}
            className="p-2 rounded-full text-[#f5a2cd] transition-colors hover:bg-white/10 active:scale-90">
            {study === "c" ? <ArrowRight size={36} strokeWidth={1.4} aria-hidden="true" /> : <ChevronRight size={28} aria-hidden="true" />}
          </button>)}
        </div>
      </div>
    </div>
    {children}
    {belowShortcuts && <div className="return-night">{tonight}</div>}
    </>
  );
};

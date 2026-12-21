/* ======================================================== */
// MoonHeader.tsx
/* ======================================================== */

import { createPortal } from "react-dom";
import React, { useRef, useState, useEffect } from "react";
import { format, addDays, subDays, isValid, parse } from "date-fns";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, ArrowLeft, ArrowRight, Edit3, Check } from "lucide-react";
import { Button } from './Button';

const headerGlass = "border border-white/25 bg-white/5";

interface MoonHeaderProps {
  children: React.ReactNode;
  floating: boolean;
  menuSlot: HTMLDivElement | null;
  study?: "a" | "b" | "c";
  browsing: boolean;
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  onTonight: () => void;
  isSouthernHemisphere: boolean;
  setIsSouthernHemisphere: (val: boolean) => void;
}

export const MoonHeader = ({
  children, floating, menuSlot, study, browsing, selectedDate,
  setSelectedDate,
  onTonight,
  isSouthernHemisphere,
  setIsSouthernHemisphere,
}: MoonHeaderProps) => {
  const compact = study === "b" || study === "c";
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const region = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!compact || !open) { setOpen(false); return; }
    const dismiss = (event: Event) => {
      if (!region.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [compact, open]);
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

  const orientation = (
        <div ref={region} className="orientation flex-1 md:flex-1 flex order-3">
          {compact && <button type="button" className="study-menu" ref={trigger}
            aria-expanded={open} aria-controls="orientation-options" aria-label="Moon orientation and navigation"
            onClick={() => setOpen(!open)}>
            <svg width="28" height="24" aria-hidden="true" stroke="currentColor"><path d="M1 7h26M9 16h18"/></svg>
          </button>}
          <div className="study-options" id="orientation-options" hidden={compact && !open}>
          <div className={`hemispheres relative flex items-center w-full h-full min-h-[70px] p-1.5 rounded-2xl gap-[5px] ${headerGlass}`}>
            <motion.div
              className="absolute top-1.5 bottom-1.5 left-1.5 rounded-xl border border-[var(--color-accent-soft)]/40 bg-[var(--color-accent-soft)]/15 shadow-[0_0_10px_rgba(212,80,150,0.2)] pointer-events-none"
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
              iconClassName={`rotate-90 scale-x-[-1] transition-transform ${!isSouthernHemisphere ? "drop-shadow-[0_0_8px_rgba(212,80,150,0.5)]" : ""}`}
              className={`flex-1 flex-col py-2 !gap-0 ${!isSouthernHemisphere ? 'text-white' : 'text-white/75 hover:text-white'}`}
              style={{ fontSize: '10px' }}
            />

            <Button
              variant="toggle"
              label="South"
              aria-pressed={isSouthernHemisphere}
              icon="moon"
              onClick={() => setIsSouthernHemisphere(true)}
              iconClassName={`-rotate-90 transition-transform ${isSouthernHemisphere ? "drop-shadow-[0_0_8px_rgba(212,80,150,0.5)]" : ""}`}
              className={`flex-1 flex-col py-2 !gap-0 ${isSouthernHemisphere ? 'text-white' : 'text-white/75 hover:text-white'}`}
              style={{ fontSize: '10px' }}
            />
          </div>
          {compact && <div className="study-links">
            {["about", "contact"].map(id => (
              <button type="button" key={id} onClick={() => {
                setOpen(false);
                document.getElementById(id)?.scrollIntoView({behavior: "smooth"});
              }}>{id}</button>
            ))}
          </div>}
          </div>
        </div>
  );

  const belowShortcuts = floating || study === "c";
  const tonight = (
    <Button
      label={study || floating ? "Back to tonight" : "Tonight"}
      style={(study || floating) && !browsing ? { visibility: "hidden" } : undefined}
      onClick={() => {
        onTonight();
        if (study || floating) editDateButtonRef.current?.focus();
      }}
      icon="target"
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

        {/* 3. HEMISPHERE TOGGLE (Right) */}
        {floating ? (menuSlot && createPortal(orientation, menuSlot)) : orientation}

      </div>
    </div>
    {children}
    {belowShortcuts && <div className="return-night">{tonight}</div>}
    </>
  );
};

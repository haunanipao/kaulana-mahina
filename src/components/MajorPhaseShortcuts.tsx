import { formatTime, type TimeFormat } from "../utils/timeUtils";
import { format, isSameDay } from "date-fns";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { getMajorMoonPhasesForMonth } from "../utils/lunarMath";
import { MoonArtwork } from "./MoonArtwork";

const shortcutDateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
const shortcutAccessibleDateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "long", year: "numeric",
});

interface MajorPhaseShortcutsProps {
  phases: ReturnType<typeof getMajorMoonPhasesForMonth>;
  selectedDate: Date;
  timeFormat: TimeFormat;
  isSouthernHemisphere: boolean;
  onSelectDate: (date: Date) => void;
}

export function MajorPhaseShortcuts({
  phases,
  selectedDate,
  timeFormat,
  isSouthernHemisphere,
  onSelectDate,
}: MajorPhaseShortcutsProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div role="group" aria-label="Major phases this month" className="phase-shortcuts flex w-full flex-wrap justify-center gap-2 sm:gap-3">
      {phases.map(({ name, shortName, date: instant, calendarDate: date, appearance, source }) => {
        const iso = instant.toISOString();
        const reference = iso.slice(0, 10) + ' ' + formatTime(iso.slice(11, 16), timeFormat) + ' UT · ' + source;
        const active = isSameDay(selectedDate, date);
        return (
          <button
            key={instant.toISOString()}
            type="button"
            title={reference}
            aria-label={`${name}, ${shortcutAccessibleDateFormat.format(date)}, ${reference}`}
            aria-current={active ? "date" : undefined}
            onClick={() => onSelectDate(date)}
            className={`flex min-w-[3.25rem] flex-col items-center gap-1 rounded-xl border px-2 py-2
              font-body text-xs leading-tight text-white sm:min-w-[4.5rem] sm:text-sm
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white
              ${active
                ? "border-[var(--color-accent-soft)] bg-[var(--color-accent-soft)]/20 shadow-[0_0_15px_rgba(212,80,150,0.4)]"
                : "border-white/25 bg-white/5 hover:border-white/60 hover:bg-white/10"}`}
          >
            <span>{shortName}</span>
            <span className="size-8 sm:size-10" aria-hidden="true">
              <AnimatePresence initial={false} mode="wait">
                <motion.span
                  key={isSouthernHemisphere ? "south" : "north"}
                  className="block"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.25 }}
                >
                  <MoonArtwork
                    night={15}
                    appearance={appearance}
                    alt=""
                    className={`size-8 sm:size-10 ${isSouthernHemisphere ? "rotate-180" : "rotate-0"}`}
                  />
                </motion.span>
              </AnimatePresence>
            </span>
            <time dateTime={format(date, "yyyy-MM-dd")}>{shortcutDateFormat.format(date)}</time>
          </button>
        );
      })}
    </div>
  );
}

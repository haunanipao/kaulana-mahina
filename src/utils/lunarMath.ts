import { fromZonedTime, toZonedTime } from 'date-fns-tz';
import { Body, Illumination, MoonPhase } from 'astronomy-engine';
import { phasesBetween } from './phaseReference';
import { addDays, differenceInCalendarDays, format, isSameDay, isValid, parseISO, startOfDay, startOfMonth, addMonths } from 'date-fns';

// Calendar controls carry wall-clock fields. Astronomy always takes instants.
const instant = (wall: Date, zone?: string) => zone ? fromZonedTime(wall, zone) : wall;
const local = (time: Date, zone?: string) => zone ? toZonedTime(time, zone) : time;

const CYCLE = 29.530588 * 24 * 60 * 60 * 1000;
// Calibrating: April 18, 2026 is Hilo (Index 1). 
// Using 12:00 PM as the anchor prevents "boundary hop" errors.
const REFERENCE_DATE = new Date(2026, 3, 18, 12, 0, 0).getTime();

// Only for looking up the named moon. Never use this boundary to set
// the civil date, observation times or the displayed calendar month.
export const rolloverHour = { Hawaiian: 6, Gregorian: 0 } as const;
export const getCurrentNightDate = (
  now: Date, zone?: string, tradition: keyof typeof rolloverHour = 'Hawaiian',
): Date => {
  const wall = local(now, zone);
  const date = addDays(wall, wall.getHours() < rolloverHour[tradition] ? -1 : 0);
  date.setHours(12, 0, 0, 0);
  return date;
};

// Original average-cycle model, retained for dates without astronomy data.
export const estimateLunarIndex = (date: Date): number => {
  const elapsed = getCurrentNightDate(date).getTime() - REFERENCE_DATE;
  
  // 2. Calculate the fraction of the current cycle
  const fraction = ((elapsed % CYCLE) + CYCLE) % CYCLE / CYCLE;
  
  // 3. Convert fraction to 1-30 scale
  // We use 29.53 for the moon, but the Hawaiian calendar uses 30 named nights.
  let dayNum = Math.floor(fraction * 30) + 1; 

  // Guard against the 0.999... edge case
  return dayNum > 30 ? 30 : dayNum;
};

export const parseCalendarDate = (value: string | null): Date | null => {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = parseISO(value);
  if (!isValid(date) || date.getFullYear() < 100 || format(date, 'yyyy-MM-dd') !== value) return null;
  date.setHours(12, 0, 0, 0);
  return date;
};

export const parseSharedMoonIndex = (value: string | null): number | null =>
  value && /^(?:[1-9]|[12][0-9]|30)$/.test(value) ? Number(value) : null;

/** Muku is the local date of the astronomical new moon. Hilo follows the next day. */
export const getPinnedLunarIndex = (date: Date, zone?: string): number => {
  const end = addDays(startOfDay(date), 1);
  // Exclude midnight at the start of the following local date.
  const newMoon = phasesBetween(instant(addDays(end, -32), zone), instant(end, zone)).reverse().find(p => p.quarter === 0);
  if (!newMoon) return estimateLunarIndex(date);

  // In a 29-night cycle the new moon arrives before the sequence reaches Mauli.
  const elapsedNights = differenceInCalendarDays(date, local(newMoon.date, zone));
  return elapsedNights % 30 || 30;
};

export const getMoonAppearance = (date: Date) => {
  const angle = MoonPhase(date);
  const phaseName = angle < 90 ? "Waxing crescent"
    : angle < 180 ? "Waxing gibbous"
    : angle < 270 ? "Waning gibbous"
    : "Waning crescent";

  return {
    illuminatedFraction: Illumination(Body.Moon, date).phase_fraction,
    waxing: angle < 180,
    phaseName,
  };
};

const MAJOR_PHASE_NAMES = ['New moon', 'First quarter', 'Full moon', 'Last quarter'] as const;
const MAJOR_PHASE_SHORT_NAMES = ['NEW', 'FIRST', 'FULL', 'LAST'] as const;

export const getMajorMoonPhasesForMonth = (date: Date, zone?: string) => {
  const start = startOfMonth(date);
  const end = addMonths(start, 1);
  return phasesBetween(instant(start, zone), instant(end, zone)).map(({ date, quarter, source }) => ({
    name: MAJOR_PHASE_NAMES[quarter],
    shortName: MAJOR_PHASE_SHORT_NAMES[quarter],
    date,
    calendarDate: local(date, zone),
    source,
    appearance: {
      illuminatedFraction: [0, 0.5, 1, 0.5][quarter],
      waxing: quarter < 2,
    },
  }));
};

export const getMajorMoonPhase = (date: Date, zone?: string) => {
  const start = instant(startOfDay(date), zone);
  const [phase] = phasesBetween(start, addDays(start, 12));
  return { name: MAJOR_PHASE_NAMES[phase.quarter], date: phase.date };
};

export const getCalendarMoonAppearance = (date: Date, phase?: ReturnType<typeof getMajorMoonPhase>, zone?: string) => {
  phase ??= getMajorMoonPhase(date, zone);
  if (!isSameDay(date, local(phase.date, zone))) return getMoonAppearance(instant(date, zone));

  const appearance = getMoonAppearance(phase.date);
  if (phase.name === "First quarter" || phase.name === "Last quarter") {
    return { illuminatedFraction: 0.5, waxing: phase.name === "First quarter", phaseName: phase.name };
  }
  return { ...appearance, phaseName: phase.name };
};

/** Find the nearest browsable date for each slot, preferring the later date on a tie. */
export const getNearestDatesByIndex = (relativeDate: Date, zone?: string): Map<number, Date> => {
  const dates = new Map<number, Date>([[getPinnedLunarIndex(relativeDate, zone), relativeDate]]);
  // Mauli can be absent from a 29-night cycle, so look beyond the current cycle.
  for (let distance = 1; distance <= 60 && dates.size < 30; distance++) {
    for (const offset of [distance, -distance]) {
      const date = addDays(relativeDate, offset);
      const index = getPinnedLunarIndex(date, zone);
      if (!dates.has(index)) dates.set(index, date);
    }
  }
  return dates;
};

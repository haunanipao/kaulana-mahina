import { SearchMoonPhase, SearchMoonQuarter } from 'astronomy-engine';
import { addDays, differenceInCalendarDays, format, isValid, parseISO, startOfDay } from 'date-fns';

const CYCLE = 29.530588 * 24 * 60 * 60 * 1000;
// Calibrating: April 18, 2026 is Hilo (Index 1). 
// Using 12:00 PM as the anchor prevents "boundary hop" errors.
const REFERENCE_DATE = new Date(2026, 3, 18, 12, 0, 0).getTime();

/** Keep the previous night's date until 6 a.m. in the browser's time zone. */
export const getCurrentNightDate = (now: Date): Date => {
  const date = addDays(now, now.getHours() < 6 ? -1 : 0);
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

/** Count named nights from Hoku, the local date of the astronomical full moon. */
export const getPinnedLunarIndex = (date: Date): number => {
  const end = addDays(startOfDay(date), 1);
  // SearchMoonPhase searches forward. Starting 27 days back includes the
  // current anchor when it is recent and the upcoming anchor when it is not.
  const first = SearchMoonPhase(180, addDays(end, -27), 60);
  if (!first) return estimateLunarIndex(date);

  const firstIsCurrent = first.date < end;
  const next = firstIsCurrent ? SearchMoonPhase(180, addDays(first.date, 1), 31) : first;
  const current = firstIsCurrent ? first : SearchMoonPhase(180, addDays(first.date, -32), 31);
  if (!current || !next) return estimateLunarIndex(date);

  const elapsedNights = differenceInCalendarDays(date, current.date);
  const cycleNights = differenceInCalendarDays(next.date, current.date);
  // A 29-night cycle omits Muku. Resume the usual order at Hilo.
  const skipMuku = cycleNights === 29 && elapsedNights >= 15;
  return (14 + elapsedNights + Number(skipMuku)) % 30 + 1;
};

const MAJOR_PHASE_NAMES = ['New moon', 'First quarter', 'Full moon', 'Last quarter'];

export const getMajorMoonPhase = (date: Date) => {
  const { quarter, time } = SearchMoonQuarter(startOfDay(date));
  return { name: MAJOR_PHASE_NAMES[quarter], date: time.date };
};

/** Find the nearest date that shows the selected slot in the date view. */
export const getNearestDateForIndex = (targetIndex: number, relativeDate: Date): Date | null => {
  if (getPinnedLunarIndex(relativeDate) === targetIndex) return relativeDate;
  // Muku can be absent from a 29-night cycle, so look beyond the current cycle.
  for (let distance = 1; distance <= 60; distance++) {
    const later = addDays(relativeDate, distance);
    if (getPinnedLunarIndex(later) === targetIndex) return later;
    const earlier = addDays(relativeDate, -distance);
    if (getPinnedLunarIndex(earlier) === targetIndex) return earlier;
  }

  return null;
};

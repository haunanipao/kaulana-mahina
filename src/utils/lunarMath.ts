import { MoonPhase, SearchMoonPhase, SearchMoonQuarter } from 'astronomy-engine';
import { addDays, format, isValid, parseISO, startOfDay } from 'date-fns';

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

export const getLunarIndexFromAngle = (angle: unknown): number | null => {
  if (typeof angle !== "number" || !Number.isFinite(angle) || angle < 0 || angle > 360) {
    return null;
  }

  // The calendar artwork places new moon at slot 30 and full moon at slot 15.
  return Math.round(angle / 12) % 30 || 30;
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

/** Keep the full-moon date and the following night in slots 15 and 16. */
export const alignFullMoonDate = (date: Date, index: number): number => {
  const start = startOfDay(date);
  const previous = addDays(start, -1);
  const end = addDays(start, 1);

  const fullMoon = SearchMoonPhase(180, previous, (end.getTime() - previous.getTime()) / 86_400_000);
  if (fullMoon && fullMoon.date < end) return fullMoon.date < start ? 16 : 15;

  if (index === 15) return MoonPhase(start) < 180 ? 14 : 16;
  return index;
};

export const getPinnedLunarIndex = (date: Date): number => {
  const noon = new Date(date);
  noon.setHours(12, 0, 0, 0);
  const index = getLunarIndexFromAngle(MoonPhase(noon)) ?? estimateLunarIndex(noon);
  return alignFullMoonDate(noon, index);
};

const MAJOR_PHASE_NAMES = ['New moon', 'First quarter', 'Full moon', 'Last quarter'];

export const getMajorMoonPhase = (date: Date) => {
  const { quarter, time } = SearchMoonQuarter(startOfDay(date));
  return { name: MAJOR_PHASE_NAMES[quarter], date: time.date };
};

/** Find the nearest date that shows the selected slot in the date view. */
export const getNearestDateForIndex = (targetIndex: number, relativeDate: Date): Date | null => {
  if (getPinnedLunarIndex(relativeDate) === targetIndex) return relativeDate;
  // A slot can be skipped at the sampled time, so look past the nearest cycle.
  for (let distance = 1; distance <= 60; distance++) {
    const later = addDays(relativeDate, distance);
    if (getPinnedLunarIndex(later) === targetIndex) return later;
    const earlier = addDays(relativeDate, -distance);
    if (getPinnedLunarIndex(earlier) === targetIndex) return earlier;
  }

  return null;
};

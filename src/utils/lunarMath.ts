import { Body, MoonPhase, Observer, SearchMoonPhase, SearchMoonQuarter, SearchRiseSet } from 'astronomy-engine';
import { addDays, format, isValid, parseISO, startOfDay } from 'date-fns';

const CYCLE = 29.530588 * 24 * 60 * 60 * 1000;
// Calibrating: April 18, 2026 is Hilo (Index 1). 
// Using 12:00 PM as the anchor prevents "boundary hop" errors.
const REFERENCE_DATE = new Date(2026, 3, 18, 12, 0, 0).getTime();

/** Return the date of the most recent sunset, using 6 p.m. if sunset is unavailable. */
export const getCurrentNightDate = (now: Date, location?: { lat: number; lon: number } | null): Date => {
  const start = startOfDay(now);
  const end = addDays(start, 1);
  const fallback = new Date(start);
  fallback.setHours(18);
  let sunset = fallback;
  if (location && Number.isFinite(location.lat) && Math.abs(location.lat) <= 90
    && Number.isFinite(location.lon) && Math.abs(location.lon) <= 180) {
    const observer = new Observer(location.lat, location.lon, 0);
    const event = SearchRiseSet(Body.Sun, observer, -1, start, (end.getTime() - start.getTime()) / 86_400_000);
    if (event && event.date < end) sunset = event.date;
  }

  const date = addDays(now, now < sunset ? -1 : 0);
  date.setHours(12, 0, 0, 0);
  return date;
};

// Original average-cycle model, retained for dates without astronomy data.
export const estimateLunarIndex = (date: Date): number => {
  const calculationDate = new Date(date);
  
  // 1. Apply Midnight Shield (12 AM - 6 AM counts as previous night)
  const hours = calculationDate.getHours();
  if (hours >= 0 && hours < 6) {
    calculationDate.setDate(calculationDate.getDate() - 1);
  }

  // Set the calculation time to Noon to match the REFERENCE_DATE's "neutral" time
  // This ensures we are comparing Day-to-Day rather than Millisecond-to-Millisecond
  calculationDate.setHours(12, 0, 0, 0);

  const elapsed = calculationDate.getTime() - REFERENCE_DATE;
  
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

/** Reserve the full-moon entry for the local calendar date of the event. */
export const alignFullMoonDate = (date: Date, index: number): number => {
  const start = startOfDay(date);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);

  const fullMoon = SearchMoonPhase(180, start, (end.getTime() - start.getTime()) / 86_400_000);
  if (fullMoon && fullMoon.date < end) return 15;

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

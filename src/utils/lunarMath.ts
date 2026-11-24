import { MoonPhase, SearchMoonPhase, SearchMoonQuarter } from 'astronomy-engine';
import { startOfDay } from 'date-fns';

const CYCLE = 29.530588 * 24 * 60 * 60 * 1000;
// Calibrating: April 18, 2026 is Hilo (Index 1). 
// Using 12:00 PM as the anchor prevents "boundary hop" errors.
const REFERENCE_DATE = new Date(2026, 3, 18, 12, 0, 0).getTime();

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

const MAJOR_PHASE_NAMES = ['New moon', 'First quarter', 'Full moon', 'Last quarter'];

export const getMajorMoonPhase = (date: Date) => {
  const { quarter, time } = SearchMoonQuarter(startOfDay(date));
  return { name: MAJOR_PHASE_NAMES[quarter], date: time.date };
};

/** Estimates a date to look up when a visitor selects a slot on the ring. */
export const getNearestDateForIndex = (targetIndex: number, relativeDate: Date, currentIndex: number): Date => {
  let diff = targetIndex - currentIndex;
  
  // The Hawaiian calendar has 30 nights.
  // We want to find the closest occurrence of the targetIndex.
  // If diff is 28, it's closer to go back 2 days (-2) than forward 28.
  if (diff > 15) diff -= 30;
  if (diff < -15) diff += 30;
  
  const newDate = new Date(relativeDate);
  newDate.setDate(newDate.getDate() + diff);
  return newDate;
};

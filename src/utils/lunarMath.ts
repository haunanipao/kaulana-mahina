import { calculateLunarIndex } from "../utils/lunarMath";

const CYCLE = 29.530588 * 24 * 60 * 60 * 1000;
// Calibrating the engine: April 18, 2026 was a Hilo (Index 1).
const REFERENCE_DATE = new Date(2026, 3, 18, 12, 0, 0).getTime();

/**
 * Calculates the current lunar index (1-30) based on the date.
 * Adjusts for the Hawaiian "Midnight Shield" logic where between 12:00 AM and 6:00 AM,
 * the night belongs to the previous day.
 */
export const calculateLunarIndex = (date: Date): number => {
  const calculationDate = new Date(date);
  
  // Apply Midnight Shield
  const hours = calculationDate.getHours();
  if (hours >= 0 && hours < 6) {
    calculationDate.setDate(calculationDate.getDate() - 1);
  }

  const elapsed = calculationDate.getTime() - REFERENCE_DATE;
  // Ensure negative elapsed days wrap properly
  const fraction = ((elapsed % CYCLE) + CYCLE) % CYCLE / CYCLE;
  
  // Convert fraction (0 - 0.999) to index (1 - 30)
  const dayNum = Math.floor(fraction * 30) + 1; 

  return dayNum === 31 ? 0 : dayNum;
};
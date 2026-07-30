const CYCLE = 29.530588 * 24 * 60 * 60 * 1000;
// Calibrating: April 18, 2026 UTC is Hilo (Index 1). 
// Using an absolute UTC timestamp prevents timezone-dependent calculation drift.
const REFERENCE_DATE = Date.UTC(2026, 3, 18, 12, 0, 0);

export const calculateLunarIndex = (date: Date): number => {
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

/**
 * Finds the nearest date that corresponds to a target lunar index
 * relative to a given starting date.
 */
export const getNearestDateForIndex = (targetIndex: number, relativeDate: Date): Date => {
  const currentIndex = calculateLunarIndex(relativeDate);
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
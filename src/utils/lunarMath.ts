const CYCLE = 29.530588 * 24 * 60 * 60 * 1000;
// Calibrating: April 18, 2026 is Hilo (Index 1). 
// Using 12:00 PM as the anchor prevents "boundary hop" errors.
const REFERENCE_DATE = new Date(2026, 3, 18, 0, 0, 0).getTime();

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
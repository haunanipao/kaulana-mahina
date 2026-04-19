// src/services/lunarMath.ts
// This grabs the Lunar data and process it 

const CYCLE = 29.530588 * 24 * 60 * 60 * 1000;
const REFERENCE_DATE = new Date(2000, 0, 6, 18, 14).getTime();

export const calculateLunarIndex = (date: Date, apiMoonset: string | null): number => {
  // We use the date passed from the engine (which is already midnight-adjusted)
  const calculationDate = new Date(date);

  // Calculate Phase based on the milliseconds elapsed since the reference moon
  const elapsed = calculationDate.getTime() - REFERENCE_DATE;
  const fraction = (elapsed / CYCLE) % 1;
  const normalized = fraction < 0 ? fraction + 1 : fraction;
  
  // Convert to 1-30 scale
  // We add 1.2 or 1.5 to "nudge" the calculation into the correct Hawaiian night
  // The +1 is essential because Math.floor starts at 0 (Hilo should be 1)
  let dayNum = Math.floor(normalized * 30) + 1; 

  if (dayNum > 30) dayNum = 1;

  return dayNum + 1;
};
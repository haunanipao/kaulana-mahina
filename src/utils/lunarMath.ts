// src/services/lunarMath.ts
// This grabs the Lunar data and process it.

// Standard Lunar Cycle Calculation
const CYCLE = 29.530588 * 24 * 60 * 60 * 1000;
//  Reference New Moon: Jan 6, 2000, 18:14 for the beginning of the 21st Century
const REFERENCE_DATE = new Date(2000, 0, 6, 18, 14).getTime();

export const calculateLunarIndex = (now: Date, apiMoonset: string | null): number => {
  let calculationDate = new Date(now);

  // Set transition to Moonset (or 6 PM fallback)
  let [h, m] = [18, 0]; 
  if (apiMoonset && apiMoonset !== "-:-") {
    [h, m] = apiMoonset.split(':').map(Number);
  }

  const currentMins = (now.getHours() * 60) + now.getMinutes();
  const transitionMins = (h * 60) + m;

  // If past moonset, shift the math to the 'next' day
  if (currentMins >= transitionMins) {
    calculationDate.setDate(now.getDate() + 1);
  }

  // Calculate Phase
  const elapsed = calculationDate.getTime() - REFERENCE_DATE;
  const fraction = (elapsed / CYCLE) % 1;
  const normalized = fraction < 0 ? fraction + 1 : fraction;
  
  let dayNum = Math.floor(normalized * 30);
  if (dayNum === 0) dayNum = 30; 

  return dayNum;
};
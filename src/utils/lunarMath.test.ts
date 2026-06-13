import { describe, it, expect } from 'vitest';
import { calculateLunarIndex } from './lunarMath';

describe('calculateLunarIndex', () => {
  // Global REFERENCE_DATE in lunarMath.ts is April 18, 2026, 00:00:00.
  // The function also sets calculation time to noon internally.

  // Recalculated dates for accuracy based on REFERENCE_DATE = April 18, 2026, 00:00:00:
  // Hilo (1): April 18, 2026, 00:00:00
  // Hoku (15): May 1, 2026, 18:45:31
  // Mahealani (16): May 2, 2026, 18:16:54
  // Muku (30): May 16, 2026, 18:16:54 (approx)
  // Next Hilo (1): May 17, 2026, 17:48:41 (approx)

  it('calculates Hilo (Index 1) correctly for the reference date', () => {
    const referenceDate = new Date(2026, 3, 18, 12, 0, 0); // April 18, 2026, 12:00:00
    expect(calculateLunarIndex(referenceDate)).toBe(1); // Hilo
  });

  it('applies the Midnight Shield: 2:00 AM counts as the previous day', () => {
    // April 19, 2:00 AM (which becomes April 18, 12:00 PM for calculation) should still be Hilo (Index 1)
    const earlyMorning = new Date(2026, 3, 19, 2, 0, 0);
    expect(calculateLunarIndex(earlyMorning)).toBe(1);
  });

  it('transitions to the next moon after 6:00 AM', () => {
    // April 19, 7:00 AM (which becomes April 19, 12:00 PM for calculation) should be Hoaka (Index 2)
    const afterShield = new Date(2026, 3, 19, 7, 0, 0);
    expect(calculateLunarIndex(afterShield)).toBe(2);
  });

  it('calculates Hoku (Index 15) correctly', () => {
    const dateForHoku = new Date(2026, 4, 1, 18, 45, 31); // May 1, 2026, 18:45:31
    expect(calculateLunarIndex(dateForHoku)).toBe(15); // Hoku
  });

  it('calculates Māhealani (Index 16) accurately', () => {
    const dateForMahealani = new Date(2026, 4, 2, 18, 16, 54); // May 2, 2026, 18:16:54
    expect(calculateLunarIndex(dateForMahealani)).toBe(16); // Mahealani
  });

  it('calculates Muku (Index 30) correctly', () => {
    // Muku is the last day (Index 30).
    // Calculated to be around May 16, 2026, 18:16:54
    const mukuDate = new Date(2026, 4, 16, 18, 16, 54); 
    expect(calculateLunarIndex(mukuDate)).toBe(30);
  });

  it('wraps around to Hilo (Index 1) after a full cycle', () => {
    // Calculated to be around May 17, 2026, 17:48:41
    const nextHiloDate = new Date(2026, 4, 17, 17, 48, 41); 
    expect(calculateLunarIndex(nextHiloDate)).toBe(1);
  });
});

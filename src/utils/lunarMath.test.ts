import { describe, it, expect } from 'vitest';
import { calculateLunarIndex } from './lunarMath';

describe('calculateLunarIndex', () => {
  // Reference date: April 18, 2026, 12:00 PM is Hilo (Index 1)
  const referenceDate = new Date(2026, 3, 18, 12, 0, 0);

  it('calculates Hilo (Index 1) correctly for the reference date', () => {
    expect(calculateLunarIndex(referenceDate)).toBe(1); // Hilo
  });

  it('applies the Midnight Shield: 2:00 AM counts as the previous day', () => {
    // April 19, 2:00 AM should still be Hilo (Index 1) because of the shield
    const earlyMorning = new Date(2026, 3, 19, 2, 0, 0);
    expect(calculateLunarIndex(earlyMorning)).toBe(1);
  });

  it('transitions to the next moon after 6:00 AM', () => {
    // April 19, 7:00 AM should be Hoaka (Index 2)
    const afterShield = new Date(2026, 3, 19, 7, 0, 0);
    expect(calculateLunarIndex(afterShield)).toBe(2);
  });

  it('calculates Māhealani (Index 16) accurately', () => {
    // Māhealani is the 16th night (Index 16).
    // Roughly 14.76 days after Hilo start.
    const mahealaniDate = new Date(2026, 4, 3, 12, 0, 0); 
    expect(calculateLunarIndex(mahealaniDate)).toBe(16); // Māhealani
  });

  it('calculates Muku (Index 30) correctly', () => {
    // Muku is the last day (Index 30).
    // Roughly 29 days after Hilo.
    const mukuDate = new Date(2026, 4, 17, 12, 0, 0); // May 17, 12:00 PM
    expect(calculateLunarIndex(mukuDate)).toBe(30);
  });

  it('wraps around to Hilo (Index 1) after a full cycle', () => {
    // Roughly 29.53 days after Hilo.
    const nextHiloDate = new Date(2026, 4, 18, 12, 0, 0); // May 18, 12:00 PM
    expect(calculateLunarIndex(nextHiloDate)).toBe(1);
  });
});

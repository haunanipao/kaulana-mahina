import { describe, expect, it } from 'vitest';
import { alignFullMoonDate, estimateLunarIndex, getLunarIndexFromAngle, getNearestDateForIndex } from './lunarMath';

describe('getLunarIndexFromAngle', () => {
  it.each([
    [0, 30],
    [90, 8],
    [180, 15],
    [270, 23],
    [360, 30],
    [5.99, 30],
    [6, 1],
    [354, 30],
  ])('maps a phase angle of %s° to calendar slot %s', (angle, slot) => {
    expect(getLunarIndexFromAngle(angle)).toBe(slot);
  });

  it.each([null, undefined, NaN, Infinity, -1, 361, '180'])(
    'ignores an unavailable or invalid angle (%s)',
    (angle) => {
      expect(getLunarIndexFromAngle(angle)).toBeNull();
    },
  );
});

describe('estimateLunarIndex', () => {
  it('returns slot 1 at the noon reference', () => {
    expect(estimateLunarIndex(new Date(2026, 3, 18, 12))).toBe(1);
  });

  it('counts the hours before 6 a.m. as part of the previous night', () => {
    expect(estimateLunarIndex(new Date(2026, 3, 19, 2))).toBe(1);
  });

  it('advances to the next slot at 6 a.m.', () => {
    expect(estimateLunarIndex(new Date(2026, 3, 19, 6))).toBe(2);
  });
});

describe('alignFullMoonDate', () => {
  // US Naval Observatory lists the full moon at 14:53 UTC on November 24.
  const fullMoon = new Date('2026-11-24T14:53:00Z');
  const previousDay = new Date(fullMoon);
  previousDay.setDate(previousDay.getDate() - 1);
  const followingDay = new Date(fullMoon);
  followingDay.setDate(followingDay.getDate() + 1);

  it('keeps the nearly full Moon in slot 14 on the previous local date', () => {
    const roundedSlot = getLunarIndexFromAngle(174.087) ?? 30;
    expect(alignFullMoonDate(previousDay, roundedSlot)).toBe(14);
  });

  it('uses slot 15 on the full-moon date even if the sampled angle has moved on', () => {
    expect(alignFullMoonDate(fullMoon, 16)).toBe(15);
  });

  it('uses slot 16 if the angle still rounds to full on the following date', () => {
    expect(alignFullMoonDate(followingDay, 15)).toBe(16);
  });

  it('leaves a quarter-moon slot alone', () => {
    expect(alignFullMoonDate(new Date('2026-11-17T11:48:00Z'), 8)).toBe(8);
  });
});

describe('getNearestDateForIndex', () => {
  it('estimates the date from the displayed slot across the end of the ring', () => {
    const date = new Date(2026, 4, 17, 12);
    expect(getNearestDateForIndex(1, date, 30)).toEqual(new Date(2026, 4, 18, 12));
    expect(getNearestDateForIndex(29, date, 1)).toEqual(new Date(2026, 4, 15, 12));
  });
});

import { describe, expect, it } from 'vitest';
import { MoonPhase } from 'astronomy-engine';
import { alignFullMoonDate, estimateLunarIndex, getCurrentNightDate, getLunarIndexFromAngle, getMajorMoonPhase, getNearestDateForIndex } from './lunarMath';

describe('getCurrentNightDate', () => {
  it('keeps November 25 selected just after midnight on November 26', () => {
    expect(getCurrentNightDate(new Date(2026, 10, 26, 0, 25))).toEqual(new Date(2026, 10, 25, 12));
  });

  it('keeps the previous night through daylight and falls back to 6 p.m. without a location', () => {
    expect(getCurrentNightDate(new Date(2026, 10, 26, 12))).toEqual(new Date(2026, 10, 25, 12));
    expect(getCurrentNightDate(new Date(2026, 10, 26, 18))).toEqual(new Date(2026, 10, 26, 12));
  });

  it('uses the actual sunset when Auckland coordinates are available', () => {
    const auckland = { lat: -36.85, lon: 174.76 };
    const beforeSunset = new Date('2026-11-26T07:00:00Z');
    const afterSunset = new Date('2026-11-26T08:00:00Z');
    const civilDate = afterSunset.getDate();
    expect(getCurrentNightDate(beforeSunset, auckland).getDate()).toBe(civilDate - 1);
    expect(getCurrentNightDate(afterSunset, auckland).getDate()).toBe(civilDate);
  });
});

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
  it.each(['2026-11-12T07:00:00Z', '2026-11-24T07:00:00Z'])(
    'finds slot 8 from %s even when one slot per day would pick slot 7',
    (start) => {
      const date = new Date(start);
      expect(getNearestDateForIndex(8, date, MoonPhase(date), date))
        .toEqual(new Date('2026-11-18T07:00:00Z'));
    },
  );

  it('looks at earlier dates as well as later ones when using the fallback', () => {
    const date = new Date(2026, 3, 19, 12);
    expect(getNearestDateForIndex(1, date, null)).toEqual(new Date(2026, 3, 18, 12));
  });
});

describe('getMajorMoonPhase', () => {
  it.each([
    ['2026-11-06T12:00:00Z', 'New moon', '2026-11-09T07:02:00Z'],
    ['2026-11-15T12:00:00Z', 'First quarter', '2026-11-17T11:48:00Z'],
    ['2026-11-23T12:00:00Z', 'Full moon', '2026-11-24T14:53:00Z'],
    ['2026-11-28T12:00:00Z', 'Last quarter', '2026-12-01T06:08:00Z'],
  ])('finds %s’s upcoming %s', (date, name, publishedTime) => {
    const phase = getMajorMoonPhase(new Date(date));
    expect(phase.name).toBe(name);
    expect(Math.abs(phase.date.getTime() - Date.parse(publishedTime))).toBeLessThan(3 * 60_000);
  });
});

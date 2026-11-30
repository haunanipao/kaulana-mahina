import { differenceInCalendarDays } from 'date-fns';
import { describe, expect, it } from 'vitest';
import { estimateLunarIndex, getCurrentNightDate, getMajorMoonPhase, getNearestDateForIndex, getPinnedLunarIndex, parseCalendarDate, parseSharedMoonIndex } from './lunarMath';

describe('getCurrentNightDate', () => {
  it('keeps November 25 selected just after midnight on November 26', () => {
    expect(getCurrentNightDate(new Date(2026, 10, 26, 0, 25))).toEqual(new Date(2026, 10, 25, 12));
  });

  it('changes the live date at 6 a.m. local time', () => {
    expect(getCurrentNightDate(new Date(2026, 10, 26, 5, 59))).toEqual(new Date(2026, 10, 25, 12));
    expect(getCurrentNightDate(new Date(2026, 10, 26, 6))).toEqual(new Date(2026, 10, 26, 12));
  });

  it('shows November 26 in the afternoon without waiting for sunset', () => {
    expect(getCurrentNightDate(new Date(2026, 10, 26, 15, 9))).toEqual(new Date(2026, 10, 26, 12));
  });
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

describe('named-night sequence', () => {
  const hoku = new Date('2026-11-24T14:53:00Z');
  const nextHoku = new Date('2026-12-24T01:28:00Z');

  const indexAfterHoku = (offset: number) =>
    getPinnedLunarIndex(new Date(hoku.getFullYear(), hoku.getMonth(), hoku.getDate() + offset, 12));

  it('advances one named night per date through the late-November regression', () => {
    expect([-1, 0, 1, 2, 3, 4, 5, 6].map(indexAfterHoku))
      .toEqual([14, 15, 16, 17, 18, 19, 20, 21]);
  });

  it('puts the adjustment for a shorter cycle at Muku', () => {
    const cycleNights = differenceInCalendarDays(nextHoku, hoku);
    expect(indexAfterHoku(14)).toBe(29);
    expect(indexAfterHoku(15)).toBe(cycleNights === 29 ? 1 : 30);
    expect(indexAfterHoku(cycleNights - 1)).toBe(14);
    expect(indexAfterHoku(cycleNights)).toBe(15);
  });
});

describe('getNearestDateForIndex', () => {
  it('finds the same first-quarter date from either side of that phase', () => {
    const fromEarlier = getNearestDateForIndex(8, new Date(2026, 10, 12, 12));
    const fromLater = getNearestDateForIndex(8, new Date(2026, 10, 24, 12));
    expect(fromEarlier).not.toBeNull();
    expect(fromLater).toEqual(fromEarlier);
    if (fromEarlier) expect(getPinnedLunarIndex(fromEarlier)).toBe(8);
  });
});

describe('shared date links', () => {
  it('accepts historical dates without shifting them to UTC', () => {
    expect(parseCalendarDate('1776-07-04')).toEqual(new Date(1776, 6, 4, 12));
  });

  it.each([null, '2026-02-29', '2026-11-31', '2026-00-01', '2026-11-3', '0099-01-01', 'Infinity-01-01'])(
    'rejects an invalid calendar date (%s)',
    (value) => expect(parseCalendarDate(value)).toBeNull(),
  );

  it('uses the same slot for the same local date at different times of day', () => {
    expect(getPinnedLunarIndex(new Date(1776, 6, 4, 1)))
      .toBe(getPinnedLunarIndex(new Date(1776, 6, 4, 23)));
  });

  it.each(['1', '18', '30'])('accepts shared moon slot %s', (value) => {
    expect(parseSharedMoonIndex(value)).toBe(Number(value));
  });

  it.each([null, '0', '31', '01', '1.5', 'moon'])('ignores invalid shared moon slot %s', (value) => {
    expect(parseSharedMoonIndex(value)).toBeNull();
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

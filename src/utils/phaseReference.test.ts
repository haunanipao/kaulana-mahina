import { describe, expect, it } from 'vitest';
import { addDays, startOfDay } from 'date-fns';
import { getMajorMoonPhasesForMonth, getPinnedLunarIndex } from './lunarMath';
import { phasesBetween } from './phaseReference';

describe('US Naval Observatory phase reference', () => {
  it('retains the published UT minute and uses a half-open time range', () => {
    const start = new Date('2027-01-07T20:24Z');
    const end = new Date('2027-01-22T12:17Z');
    expect(phasesBetween(start, end)).toEqual([
      { date: start, source: 'USNO', quarter: 0 },
      { date: new Date('2027-01-15T20:34Z'), source: 'USNO', quarter: 1 },
    ]);
    expect(phasesBetween(end, addDays(end, 1))[0]).toEqual({ date: end, source: 'USNO', quarter: 2 });
  });

  it('looks across the UT year boundary for a historical date', () => {
    const events = phasesBetween(new Date('1778-12-20T00:00Z'), new Date('1779-01-18T00:00Z'));
    expect(events.every(e => e.source === 'USNO')).toBe(true);
    expect(events[0].date.getUTCFullYear()).toBe(1778);
    expect(events.at(-1)).toEqual({ date: new Date('1779-01-17T17:50Z'), source: 'USNO', quarter: 0 });
  });

  it('groups a phase by its local calendar month and anchors Muku to the local day', () => {
    const event = new Date('2027-08-31T17:41Z');
    expect(getMajorMoonPhasesForMonth(event).some(p => +p.date === +event && p.source === 'USNO')).toBe(true);
    expect(getPinnedLunarIndex(startOfDay(event))).toBe(30);
    expect(getPinnedLunarIndex(addDays(event, 1))).toBe(1);
    expect(getPinnedLunarIndex(addDays(event, -1))).not.toBe(30);
  });

  it('uses local calculations beyond the reference period', () => {
    const events = phasesBetween(new Date('2101-01-01T00:00Z'), new Date('2101-02-01T00:00Z'));
    expect(events.length).toBeGreaterThanOrEqual(4);
    expect(events.every(e => e.source === 'Astronomy Engine')).toBe(true);
  });
});

it('includes each USNO phase once across the end of coverage', () => {
  const events = phasesBetween(new Date('2100-12-01T00:00Z'), new Date('2101-02-01T00:00Z'));
  expect(events[0].source).toBe('USNO');
  expect(events.at(-1)?.source).toBe('Astronomy Engine');
  for (let i = 1; i < events.length; i++) {
    expect(events[i].quarter).toBe((events[i-1].quarter + 1) % 4);
    expect(+events[i].date).toBeGreaterThan(+events[i-1].date);
  }
});

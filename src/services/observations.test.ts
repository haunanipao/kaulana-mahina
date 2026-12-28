import { describe, expect, it } from 'vitest';
import { format } from 'date-fns';
import { formatInTimeZone } from 'date-fns-tz';
import { crossings, observe, places, validPlace } from './observations';
import { getCurrentNightDate, getMajorMoonPhasesForMonth, getPinnedLunarIndex } from '../utils/lunarMath';

const honolulu = places.find(p => p.name === 'Honolulu')!;
const auckland = places.find(p => p.name === 'Auckland')!;
const bay = places.find(p => p.name === 'Kealakekua Bay')!;

describe('observing place', () => {
  it('matches the USNO city samples to the minute for moonrise and moonset', () => {
    // https://aa.usno.navy.mil/api/rstt/oneday?date=2027-01-22&coords=21.31,-157.86&tz=-10
    expect(observe(new Date(2027, 0, 22), honolulu)).toMatchObject({
      moonrise: '18:56', moonset: '07:29', sunset: '18:15',
    });
    // https://aa.usno.navy.mil/api/rstt/oneday?date=2027-01-23&coords=-36.85,174.76&tz=13
    const nz = observe(new Date(2027, 0, 23), auckland);
    expect(nz).toMatchObject({ moonrise: '21:14', moonset: '06:42' });
    expect(['20:38','20:39','20:40']).toContain(nz.sunset);
  });

  it('does not borrow a missing crossing from tomorrow', () => {
    expect(observe(new Date(2027, 0, 14), honolulu).moonset).toBeNull();
    expect(observe(new Date(2027, 0, 28), honolulu).moonrise).toBeNull();
  });

  it.each([new Date(2027, 3, 4), new Date(2027, 8, 26), new Date(1779, 0, 26)])(
    'keeps events within the civil date at the observing place on %s', date => {
      for (const place of [auckland, bay]) {
        const events = crossings(date, place);
        expect(events.sunset).toBeInstanceOf(Date);
        for (const event of Object.values(events)) {
          if (event) expect(formatInTimeZone(event, place.zone, 'yyyy-MM-dd')).toEqual(format(date, 'yyyy-MM-dd'));
        }
      }
    },
  );

  it('anchors Muku and groups shortcuts by selected place, independent of device zone', () => {
    const aug = new Date(2027, 7, 31, 12);
    const sep = new Date(2027, 8, 1, 12);
    expect(getPinnedLunarIndex(aug, honolulu.zone)).toBe(30);
    expect(getPinnedLunarIndex(sep, honolulu.zone)).toBe(1);
    expect(getPinnedLunarIndex(sep, auckland.zone)).toBe(30);
    for (const [day, zone] of [[aug, honolulu.zone], [sep, auckland.zone]] as const) {
      const phase = getMajorMoonPhasesForMonth(day, zone).find(p => p.date.toISOString() === '2027-08-31T17:41:00.000Z');
      expect(phase?.calendarDate.getDate()).toBe(day.getDate());
    }
  });

  it('applies 6 am in the observing zone', () => {
    const now = new Date('2027-01-22T16:59:00Z');
    expect(getCurrentNightDate(now, auckland.zone, 'Hawaiian').getDate()).toBe(22);
    expect(getCurrentNightDate(new Date(+now + 60000), auckland.zone, 'Hawaiian').getDate()).toBe(23);
    expect(getCurrentNightDate(new Date(+now + 60000), honolulu.zone, 'Hawaiian').getDate()).toBe(22);
  });

  it('rejects bad coordinates and unknown zones', () => {
    expect(places.every(validPlace)).toBe(true);
    for (const invalid of [{ lat: 91 }, { lon: -181 }, { lat: NaN }, { zone: 'Invalid/Zone' }]) {
      expect(validPlace({ ...bay, ...invalid })).toBe(false);
    }
  });
});

describe('Pacific observing places', () => {
  const zone = (name: string) => places.find(p => p.name === name)!.zone;
  it('uses the same clock time on opposite dates in Apia and Pago Pago', () => {
    const instant = new Date('2027-01-22T12:17:00Z');
    expect(formatInTimeZone(instant, zone('Apia'), 'yyyy-MM-dd HH:mm')).toBe('2027-01-23 01:17');
    expect(formatInTimeZone(instant, zone('Pago Pago'), 'yyyy-MM-dd HH:mm')).toBe('2027-01-22 01:17');
    expect(formatInTimeZone(instant, zone('Kiritimati'), 'yyyy-MM-dd HH:mm')).toBe('2027-01-23 02:17');
  });

  it('keeps the 45-minute offset in both seasons on Rēkohu', () => {
    expect(formatInTimeZone(new Date('2027-01-01T00:00Z'), zone('Waitangi'), 'HH:mm')).toBe('13:45');
    expect(formatInTimeZone(new Date('2027-07-01T00:00Z'), zone('Waitangi'), 'HH:mm')).toBe('12:45');
  });
});

describe('World observing places', () => {
  it('keeps the 45-minute offset in Kathmandu', () => {
    const city = places.find(p => p.name === 'Kathmandu')!;
    expect(formatInTimeZone(new Date('2027-01-01T00:00Z'), city.zone, 'HH:mm')).toBe('05:45');
  });

  it.each([5, 11])('handles a solstice without sunset in Tromsø (month index %i)', month => {
    const city = places.find(p => p.name === 'Tromsø')!;
    expect(observe(new Date(2027, month, 21, 12), city).sunset).toBeNull();
  });
});

describe('days without a rise or set', () => {
  it('distinguishes opposite seasons and Moon positions at the poles', () => {
    const north = places.find(p => p.name === 'North Pole')!;
    const south = places.find(p => p.name === 'South Pole')!;
    const june = new Date(2027, 5, 21);
    expect(observe(june, north)).toMatchObject({
      moon: 'below', sun: 'Midnight sun', nextRise: { day: '26 Jun 2027' },
      nextSun: { day: '25 Sept 2027' },
    });
    expect(observe(june, south)).toMatchObject({
      moon: 'above', sun: 'Polar night', nextSet: { day: '26 Jun 2027' },
      nextSun: { day: '21 Sept 2027' },
    });
    const december = new Date(2027, 11, 21);
    expect(observe(december, north).sun).toBe('Polar night');
    expect(observe(december, south).sun).toBe('Midnight sun');
  });

  it('finds the December moonset before the January rise at the North Pole', () => {
    const north = places.find(p => p.name === 'North Pole')!;
    expect(observe(new Date(2026, 11, 21), north)).toMatchObject({
      moon: 'above',
      nextSet: { day: '29 Dec 2026', time: '14:31' },
      nextRise: { day: '13 Jan 2027', time: '09:02' },
    });
  });

  it('shows a moonset after midnight without an all-day label', () => {
    expect(observe(new Date(2027, 0, 14), honolulu)).toMatchObject({
      moon: null, moonset: null, nextSet: { day: '15 Jan 2027' }, sun: null,
    });
  });
});

describe('moon timekeeping', () => {
  it.each([
    ['2026-12-28T10:59:59Z', 28, 28],
    ['2026-12-28T11:00:00Z', 28, 29],
    ['2026-12-28T16:59:59Z', 28, 29],
    ['2026-12-28T17:00:00Z', 29, 29],
    ['2026-12-28T21:16:00Z', 29, 29],
  ] as const)('uses Auckland local time at %s', (time, hawaiian, gregorian) => {
    const now = new Date(time);
    expect(getCurrentNightDate(now, auckland.zone, 'Hawaiian')).toEqual(new Date(2026, 11, hawaiian, 12));
    expect(getCurrentNightDate(now, auckland.zone, 'Gregorian')).toEqual(new Date(2026, 11, gregorian, 12));
  });

  for (const place of [honolulu, auckland]) {
    it('keeps the same moon date across sunset in ' + place.name, () => {
      const date = new Date(2026, 11, 29, 12);
      const sunset = crossings(date, place).sunset!;
      for (const delta of [-1, 0, 1]) {
        expect(getCurrentNightDate(new Date(+sunset + delta), place.zone, 'Hawaiian')).toEqual(date);
      }
    });
  }

  it('changes only Gregorian at Honolulu midnight on New Year’s Day', () => {
    const midnight = new Date('2027-01-01T10:00:00Z');
    expect(getCurrentNightDate(new Date(+midnight - 1), honolulu.zone, 'Gregorian')).toEqual(new Date(2026, 11, 31, 12));
    expect(getCurrentNightDate(midnight, honolulu.zone, 'Gregorian')).toEqual(new Date(2027, 0, 1, 12));
    expect(getCurrentNightDate(midnight, honolulu.zone, 'Hawaiian')).toEqual(new Date(2026, 11, 31, 12));
  });
});

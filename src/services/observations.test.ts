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
    expect(observe(new Date(2027, 0, 22), honolulu)).toEqual({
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

  it('applies the 6 am boundary at the observing place', () => {
    const now = new Date('2027-01-22T16:59:00Z');
    expect(getCurrentNightDate(now, auckland.zone).getDate()).toBe(22);
    expect(getCurrentNightDate(new Date(+now + 60000), auckland.zone).getDate()).toBe(23);
    expect(getCurrentNightDate(new Date(+now + 60000), honolulu.zone).getDate()).toBe(22);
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

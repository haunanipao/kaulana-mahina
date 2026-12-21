import { NextMoonQuarter, SearchMoonQuarter } from 'astronomy-engine';
import years from '../data/astronomy/usno.json';

type YearRecord = { first: number; minutes: number[]; version: string };
const reference: Record<string, YearRecord> = years;
export type PhaseEvent = {
  date: Date;
  quarter: number;
  source: 'USNO' | 'Astronomy Engine';
};

// The USNO tables are UT, published to one minute. Use UTC calendar fields
// as a civil-time approximation, never parse a phase as browser-local time.
export function phasesBetween(start: Date, end: Date): PhaseEvent[] {
  const events: PhaseEvent[] = [];
  for (let year = start.getUTCFullYear(); Date.UTC(year, 0, 1) < +end; year++) {
    const base = Date.UTC(year, 0, 1);
    const from = Math.max(+start, base);
    const until = Math.min(+end, Date.UTC(year + 1, 0, 1));
    const record = reference[year];
    if (record) {
      record.minutes.forEach((minute, index) => {
        const time = base + minute * 60000;
        if (time >= from && time < until) {
          events.push({ date: new Date(time), quarter: (record.first + index) % 4, source: 'USNO' });
        }
      });
    } else {
      for (let phase = SearchMoonQuarter(new Date(from)); +phase.time.date < until; phase = NextMoonQuarter(phase)) {
        events.push({ date: phase.time.date, quarter: phase.quarter, source: 'Astronomy Engine' });
      }
    }
  }
  return events;
}

// Offline integrity check. Compare by sequential lunation as well as clock time.
import { NextMoonQuarter, SearchMoonQuarter } from 'astronomy-engine';
import { phasesBetween } from '../src/utils/phaseReference';
import years from '../src/data/astronomy/usno.json';

const keys = Object.keys(years).map(Number);
for (let year = 1700; year <= 2100; year++) {
  if (!Object.hasOwn(years, year)) throw Error('Missing USNO data for ' + year);
}
let largest = 0;
let worst = '';
let total = 0;
let differentDay = 0;
for (const year of keys) {
  const start = new Date(Date.UTC(year, 0, 1));
  const end = new Date(Date.UTC(year + 1, 0, 1));
  const events = phasesBetween(start, end);
  if (events.length < 48 || events.length > 51) throw Error('Check phase count for ' + year);
  let model = SearchMoonQuarter(new Date(+events[0].date - 86400000));
  for (const event of events) {
    const diff = Math.abs(+model.time.date - +event.date) / 60000;
    if (event.source !== 'USNO' || model.quarter !== event.quarter || !(diff < 30)) {
      throw Error('Check phase at ' + event.date.toISOString());
    }
    if (diff > largest) {
      largest = diff;
      worst = event.date.toISOString();
    }
    if (model.time.date.toISOString().slice(0,10) !== event.date.toISOString().slice(0,10)) differentDay++;
    total++;
    model = NextMoonQuarter(model);
  }
}
console.log({ years: keys.length, first: keys[0], last: keys.at(-1), total,
  maxDifferenceMinutes: largest.toFixed(2), worst, differentUTDates: differentDay });

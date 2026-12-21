import { phasesBetween } from '../src/utils/phaseReference';
import years from '../src/data/astronomy/usno.json';

const names = ['New Moon', 'First Quarter', 'Full Moon', 'Last Quarter'];
console.log('Date UT,Time UT,Phase,Source,API version,Annual source URL');
for (const [key, record] of Object.entries(years)) {
  const year = Number(key);
  const start = new Date(Date.UTC(year, 0, 1));
  const end = new Date(Date.UTC(year + 1, 0, 1));
  const url = 'https://aa.usno.navy.mil/api/moon/phases/year?year=' + year;
  for (const { date, quarter, source } of phasesBetween(start, end)) {
    const iso = date.toISOString();
    console.log([iso.slice(0,10), iso.slice(11,16), names[quarter], source, record.version, url].join(','));
  }
}

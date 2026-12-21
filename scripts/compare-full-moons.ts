import { format, subDays } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import { places, crossings } from '../src/services/observations';
import { MOON_DATA } from '../src/data/moons';
import { getCurrentNightDate, getPinnedLunarIndex } from '../src/utils/lunarMath';
import { phasesBetween } from '../src/utils/phaseReference';

const year = Number(process.argv[2]);
if (!Number.isInteger(year) || year < 1700 || year > 2100) throw Error('Specify a UT year from 1700 through 2100.');
const locations = [null, ...places.filter(p => ['Honolulu', 'Auckland'].includes(p.name))];
const phases = phasesBetween(new Date(Date.UTC(year,0,1)), new Date(Date.UTC(year+1,0,1)));
console.log('Full moon UT,Source,Location,Local time,Midnight model,6 am model,Local sunset,Sunset model');
for (const {date, quarter, source} of phases) {
  if (quarter !== 2) continue;
  for (const place of locations) {
    const zone = place?.zone ?? 'UTC';
    const local = toZonedTime(date, zone);
    const label = (day: Date) => MOON_DATA[getPinnedLunarIndex(day, zone) - 1].name;
    const sunset = place && crossings(local, place).sunset;
    console.log([
      date.toISOString().slice(0,16).replace('T',' '), source, place?.name ?? 'UT',
      format(local, 'yyyy-MM-dd HH:mm'), label(local), label(getCurrentNightDate(date, zone)),
      sunset ? format(toZonedTime(sunset, zone), 'HH:mm') : '',
      sunset ? label(date < sunset ? subDays(local, 1) : local) : '',
    ].join(','));
  }
}

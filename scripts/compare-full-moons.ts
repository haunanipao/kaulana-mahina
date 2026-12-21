import { format, startOfDay, subDays } from 'date-fns';
import { Body, Observer, SearchRiseSet } from 'astronomy-engine';
import { MOON_DATA } from '../src/data/moons';
import { getCurrentNightDate, getPinnedLunarIndex } from '../src/utils/lunarMath';
import { phasesBetween } from '../src/utils/phaseReference';

const year = Number(process.argv[2]);
if (!Number.isInteger(year) || year < 1700 || year > 2100) throw Error('Specify a UT year from 1700 through 2100.');
const locations = [
  { zone: 'UTC', place: 'UT', observer: null },
  { zone: 'Pacific/Honolulu', place: 'Honolulu', observer: new Observer(21.31, -157.86, 0) },
  { zone: 'Pacific/Auckland', place: 'Auckland', observer: new Observer(-36.85, 174.76, 0) },
];
const label = (d: Date) => MOON_DATA[getPinnedLunarIndex(d) - 1].name;
const phases = phasesBetween(new Date(Date.UTC(year,0,1)), new Date(Date.UTC(year+1,0,1)));
console.log('Full moon UT,Source,Location,Local time,Midnight model,6 am model,Local sunset,Sunset model');
for (const {date, quarter, source} of phases) {
  if (quarter !== 2) continue;
  for (const { zone, place, observer } of locations) {
    process.env.TZ = zone;
    // A sunset night carries the date on which that evening began.
    // All three models keep the same local new-moon date as Muku.
    const sunset = observer && SearchRiseSet(Body.Sun, observer, -1, startOfDay(date), 1)?.date;
    console.log([
      date.toISOString().slice(0,16).replace('T',' '), source, place,
      format(date, 'yyyy-MM-dd HH:mm'), label(date), label(getCurrentNightDate(date)),
      sunset ? format(sunset, 'HH:mm') : '',
      sunset ? label(date < sunset ? subDays(date, 1) : date) : '',
    ].join(','));
  }
}

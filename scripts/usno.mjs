import { existsSync, readFileSync, writeFileSync, renameSync } from 'node:fs';
import { setTimeout as pause } from 'node:timers/promises';
import { SearchMoonQuarter } from 'astronomy-engine';

const file = new URL('../src/data/astronomy/usno.json', import.meta.url);
const data = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
const names = ['New Moon','First Quarter','Full Moon','Last Quarter'];
const [from, to = from] = process.argv.slice(2).map(Number);
if (![from,to].every(y => Number.isInteger(y) && y >= 1700 && y <= 2100) || from > to)
  throw Error('Usage: node scripts/usno.mjs FIRST_YEAR [LAST_YEAR] (1700–2100)');

function validate(year, raw) {
  const rows = raw.phasedata;
  if (raw.year !== year || !raw.apiversion || !Array.isArray(rows) || rows.length !== raw.numphases ||
      rows.length < 48 || rows.length > 51) throw Error('Incomplete year ' + year);
  const first = names.indexOf(rows[0].phase);
  const base = Date.UTC(year,0,1);
  let last = base, max = 0;
  const minutes = rows.map(({phase,month,day,time,year:y}, i) => {
    const stamp = [y, String(month).padStart(2,'0'), String(day).padStart(2,'0')].join('-') + 'T' + time;
    const t = Date.parse(stamp + ':00Z');
    if (y !== year || new Date(t).toISOString().slice(0,16) !== stamp ||
        phase !== names[(first+i)%4] || (i && t <= last) || t-last > 10*86400000)
      throw Error('Invalid phase ' + stamp);
    const check = SearchMoonQuarter(new Date(t-86400000));
    const diff = Math.abs(check.time.date.getTime()-t)/60000;
    if (check.quarter !== (first+i)%4 || !(diff < 30)) throw Error('Check ' + stamp + ' delta ' + diff);
    max = Math.max(max,diff);
    last = t;
    return (t-base)/60000;
  });
  if (Date.UTC(year+1,0,1)-last > 10*86400000) throw Error('Missing end of year');
  console.log(year, minutes.length, 'max difference (min)', max.toFixed(2));
  return {version:raw.apiversion,first,minutes};
}

for (let year=from;year<=to;year++) {
  if (data[year]) continue;
  const response = await fetch('https://aa.usno.navy.mil/api/moon/phases/year?year='+year,
    {signal:AbortSignal.timeout(20000)});
  if (!response.ok) throw Error(year + ' USNO HTTP ' + response.status);
  data[year] = validate(year,await response.json());
  const tmp = new URL(file.href+'.tmp');
  writeFileSync(tmp, JSON.stringify(data).replaceAll('},','},\n')+'\n');
  renameSync(tmp,file);
  await pause(400);
}

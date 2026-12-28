import { Body, Observer, SearchRiseSet } from 'astronomy-engine';
import { addDays, startOfDay } from 'date-fns';
import { fromZonedTime, toZonedTime } from 'date-fns-tz';

export interface Place {
  name: string;
  lat: number;
  lon: number;
  zone: string;
}

type Preset = Place & { country: string };

export const placeGroups: { label: string; options: Preset[] }[] = [
  {
    label: 'Pacific Triangle',
    options: [
      { name: 'Honolulu', lat: 21.31, lon: -157.86, zone: 'Pacific/Honolulu', country: 'Hawaiʻi, USA' },
      { name: 'Kealakekua Bay', lat: 19.48, lon: -155.93, zone: 'Pacific/Honolulu', country: 'Hawaiʻi, USA' },
      { name: 'Hilo', lat: 19.72, lon: -155.09, zone: 'Pacific/Honolulu', country: 'Hawaiʻi, USA' },
      { name: 'Lāhainā', lat: 20.88, lon: -156.68, zone: 'Pacific/Honolulu', country: 'Hawaiʻi, USA' },
      { name: 'Waimea, Kauaʻi', lat: 21.96, lon: -159.67, zone: 'Pacific/Honolulu', country: 'Hawaiʻi, USA' },
      { name: 'Auckland', lat: -36.85, lon: 174.76, zone: 'Pacific/Auckland', country: 'Aotearoa/NZ' },
      { name: 'Wellington', lat: -41.29, lon: 174.78, zone: 'Pacific/Auckland', country: 'Aotearoa/NZ' },
      { name: 'Christchurch', lat: -43.53, lon: 172.64, zone: 'Pacific/Auckland', country: 'Aotearoa/NZ' },
      { name: 'Dunedin', lat: -45.87, lon: 170.50, zone: 'Pacific/Auckland', country: 'Aotearoa/NZ' },
      { name: 'Hanga Roa', lat: -27.15, lon: -109.43, zone: 'Pacific/Easter', country: 'Rapa Nui' },
    ],
  },
  {
    label: 'Other Pacific Islands',
    options: [
      { name: 'Apia', lat: -13.83, lon: -171.75, zone: 'Pacific/Apia', country: 'Samoa' },
      { name: 'Avarua', lat: -21.21, lon: -159.78, zone: 'Pacific/Rarotonga', country: 'Rarotonga' },
      { name: 'Kiritimati', lat: 1.98, lon: -157.48, zone: 'Pacific/Kiritimati', country: 'Kiribati' },
      { name: 'Nukuʻalofa', lat: -21.14, lon: -175.2, zone: 'Pacific/Tongatapu', country: 'Tonga' },
      { name: 'Pago Pago', lat: -14.28, lon: -170.7, zone: 'Pacific/Pago_Pago', country: 'American Samoa' },
      { name: 'Papeʻete', lat: -17.55, lon: -149.57, zone: 'Pacific/Tahiti', country: 'Tahiti' },
      { name: 'Taputapuātea', lat: -16.8361, lon: -151.3592, zone: 'Pacific/Tahiti', country: 'Raʻiātea' },
      { name: 'Waitangi', lat: -43.95, lon: -176.56, zone: 'Pacific/Chatham', country: 'Rēkohu' },
    ],
  },
  {
    label: 'World',
    options: [
      { name: 'Kathmandu', lat: 27.72, lon: 85.32, zone: 'Asia/Kathmandu', country: 'Nepal' },
      { name: 'Singapore', lat: 1.29, lon: 103.85, zone: 'Asia/Singapore', country: 'Singapore' },
      { name: 'Tromsø', lat: 69.65, lon: 18.96, zone: 'Europe/Oslo', country: 'Norway' },
      { name: 'Ushuaia', lat: -54.8, lon: -68.3, zone: 'America/Argentina/Ushuaia', country: 'Argentina' },
      { name: 'Sydney', lat: -33.87, lon: 151.21, zone: 'Australia/Sydney', country: 'Australia' },
      { name: 'San Francisco', lat: 37.77, lon: -122.42, zone: 'America/Los_Angeles', country: 'USA' },
      { name: 'London', lat: 51.51, lon: -0.13, zone: 'Europe/London', country: 'United Kingdom' },
    ],
  },
  {
    label: 'Polar Regions',
    options: [
      { name: 'Alert', lat: 82.5, lon: -62.35, zone: 'America/Iqaluit', country: 'Canada' },
      { name: 'Longyearbyen', lat: 78.22, lon: 15.65, zone: 'Arctic/Longyearbyen', country: 'Svalbard' },
      { name: 'McMurdo Station', lat: -77.85, lon: 166.67, zone: 'Antarctica/McMurdo', country: 'Antarctica' },
      { name: 'North Pole', lat: 90, lon: 0, zone: 'UTC', country: 'UTC' },
      { name: 'South Pole', lat: -90, lon: 0, zone: 'UTC', country: 'UTC' },
    ],
  },
];

// Keep reference cities first in each time zone, independent of display order.
export const places = placeGroups.flatMap(group => group.options);

// Resolve by preset name so older saved locations also show the country.
export function placeLabel(place: Place) {
  // A time zone alone cannot distinguish Auckland from Wellington.
  // Use a nearby reference for unnamed IP results only, keeping the IP coordinates.
  let preset = places.find(p => p.name === place.name && p.zone === place.zone);
  if (place.name === 'Approximate location') {
    let nearestKm = 25;
    for (const city of places) {
      if (city.zone !== place.zone) continue;
      const east = (city.lon - place.lon) * Math.cos(place.lat * Math.PI / 180);
      const km = 111.2 * Math.hypot(city.lat - place.lat, east);
      if (km < nearestKm) {
        nearestKm = km;
        preset = city;
      }
    }
  }
  if (!preset) return place.name;
  return preset.name === preset.country ? preset.name : preset.name + ', ' + preset.country;
}

export function validPlace(place: Place | null): place is Place {
  if (!place || typeof place.name !== 'string' || !place.name.trim() || place.name.length > 40 ||
      !Number.isFinite(place.lat) || Math.abs(place.lat) > 90 ||
      !Number.isFinite(place.lon) || Math.abs(place.lon) > 180 ||
      typeof place.zone !== 'string' || !place.zone) return false;
  try {
    new Intl.DateTimeFormat('en', { timeZone: place.zone });
    return true;
  } catch {
    return false;
  }
}

// The date picker carries civil calendar fields. Resolve both midnights
// separately because the local day can be shorter or longer than 24 hours.
function horizon(date: Date, place: Place) {
  const observer = new Observer(place.lat, place.lon, 0);
  const midnight = startOfDay(date);
  const from = fromZonedTime(midnight, place.zone);
  const until = fromZonedTime(addDays(midnight, 1), place.zone);
  function search(body: Body, direction: 1 | -1) {
    return SearchRiseSet(body, observer, direction, from, body === Body.Sun ? 370 : 40)?.date;
  }
  const today = (event?: Date) => event && event >= from && event < until ? event : null;
  const rise = search(Body.Moon, 1);
  const set = search(Body.Moon, -1);
  const dusk = search(Body.Sun, -1);
  // With no crossings today, the direction of the next crossing tells us
  // which side of the apparent horizon the body occupies all day.
  const dawn = today(dusk) ? undefined : search(Body.Sun, 1);
  return { today, rise, set, dusk, dawn, validDay: until > from };
}

export function crossings(date: Date, place: Place) {
  const { today, rise, set, dusk } = horizon(date, place);
  return { moonrise: today(rise), moonset: today(set), sunset: today(dusk) };
}

// A Hawaiian night carries the date of its opening sunset.
// With no sunset (including polar days), retain the legacy 6 am boundary.
export function liveMoonDate(now: Date, zone: string, tradition: "Hawaiian" | "Gregorian", sunset: Date | null) {
  const wall = toZonedTime(now, zone);
  const previous = tradition === "Hawaiian" && (sunset ? now < sunset : wall.getHours() < 6);
  wall.setHours(12, 0, 0, 0);
  return previous ? addDays(wall, -1) : wall;
}

export function observe(date: Date, place: Place) {
  const { today, rise, set, dusk, dawn, validDay } = horizon(date, place);
  const clock = new Intl.DateTimeFormat('en-GB', {
    timeZone: place.zone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  });
  const calendar = new Intl.DateTimeFormat('en-GB', {
    timeZone: place.zone, day: 'numeric', month: 'short', year: 'numeric',
  });
  const time = (event?: Date) => event && today(event) ? clock.format(event) : null;
  function upcoming(event?: Date) {
    if (!validDay || !event || today(event)) return null;
    return { day: calendar.format(event), time: clock.format(event) };
  }
  const moon = validDay && rise && set && !today(rise) && !today(set)
    ? (rise < set ? 'below' : 'above') : null;
  const sun = validDay && dawn && dusk && !today(dawn) && !today(dusk)
    ? (dawn < dusk ? 'Polar night' : 'Midnight sun') : null;
  return {
    moonrise: time(rise), moonset: time(set), sunset: time(dusk),
    moon, sun, nextRise: upcoming(rise), nextSet: upcoming(set),
    nextSun: sun === 'Polar night' ? upcoming(dawn) : upcoming(dusk),
  };
}

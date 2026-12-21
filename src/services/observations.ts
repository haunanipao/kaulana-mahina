import { Body, Observer, SearchRiseSet } from 'astronomy-engine';
import { addDays, startOfDay } from 'date-fns';
import { fromZonedTime } from 'date-fns-tz';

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
];

// Keep reference cities first in each time zone, independent of display order.
export const places = placeGroups.flatMap(group => group.options);

// Resolve by preset name so older saved locations also show the country.
export function placeLabel(place: Place) {
  const preset = places.find(p => p.name === place.name);
  return preset && preset.name !== preset.country ? preset.name + ', ' + preset.country : place.name;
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
export function crossings(date: Date, place: Place) {
  const observer = new Observer(place.lat, place.lon, 0);
  const midnight = startOfDay(date);
  const from = fromZonedTime(midnight, place.zone);
  const until = fromZonedTime(addDays(midnight, 1), place.zone);
  function crossing(body: Body, direction: 1 | -1) {
    const event = SearchRiseSet(body, observer, direction, from, 2)?.date;
    return event && event >= from && event < until ? event : null;
  }
  return {
    moonrise: crossing(Body.Moon, 1),
    moonset: crossing(Body.Moon, -1),
    sunset: crossing(Body.Sun, -1),
  };
}


export function observe(date: Date, place: Place) {
  const { moonrise, moonset, sunset } = crossings(date, place);
  const clock = new Intl.DateTimeFormat('en-GB', {
    timeZone: place.zone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  });
  const time = (instant: Date | null) => instant && clock.format(instant);
  return { moonrise: time(moonrise), moonset: time(moonset), sunset: time(sunset) };
}

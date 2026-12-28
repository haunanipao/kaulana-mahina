import { expect, it } from 'vitest';
import { GET } from '../../api/location.js';
import { placeLabel } from './observations';

it('labels the Auckland IP result and retains its coordinates', async () => {
  const response = GET(new Request('https://example.org/api/location', { headers: {
    'x-vercel-ip-city': 'Auckland', 'x-vercel-ip-timezone': 'Pacific/Auckland',
    'x-vercel-ip-latitude': '-36.8', 'x-vercel-ip-longitude': '174.7',
  }}));
  const place = await response.json();
  expect(placeLabel(place)).toBe('Auckland, Aotearoa/NZ');
  expect(place.lat).toBe(-36.8);
  expect(place.zone).toBe('Pacific/Auckland');
  expect(response.headers.get('cache-control')).toContain('no-store');
});

it('keeps a nearby city label when a later IP response has no city', () => {
  const ip = { name: 'Approximate location', zone: 'Pacific/Auckland', lat: -36.72, lon: 174.74 };
  expect(placeLabel(ip)).toBe('Auckland, Aotearoa/NZ');
  expect(placeLabel({ ...ip, lat: -41.29, lon: 174.78 })).toBe('Wellington, Aotearoa/NZ');
  expect(placeLabel({ ...ip, lat: -39 })).toBe('Approximate location');
  expect(placeLabel({ ...ip, name: 'My garden' })).toBe('My garden');
});

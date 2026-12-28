export function GET(request) {
  const read = key => request.headers.get('x-vercel-ip-' + key);
  const lat = read('latitude');
  const lon = read('longitude');
  const zone = read('timezone');
  let name = 'Approximate location';
  try {
    const city = decodeURIComponent((read('city') || '').replace(/\+/g, ' ')).trim();
    if (city && city.length <= 40) name = city;
  } catch { /* Keep valid coordinates even when the city header is malformed. */ }
  const location = lat && lon && zone
    ? { name, lat: Number(lat), lon: Number(lon), zone }
    : null;
  return Response.json(location, { headers: { 'Cache-Control': 'private, no-store' } });
}

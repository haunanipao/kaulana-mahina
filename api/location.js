export function GET(request) {
  const read = key => request.headers.get('x-vercel-ip-' + key);
  const lat = read('latitude');
  const lon = read('longitude');
  const zone = read('timezone');
  const location = lat && lon && zone
    ? { name: 'Approximate location', lat: Number(lat), lon: Number(lon), zone }
    : null;
  return Response.json(location, { headers: { 'Cache-Control': 'private, no-store' } });
}

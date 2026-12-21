# Kaulana Mahina astronomical reference

Data from the [US Naval Observatory, Astronomical Applications Department](https://aa.usno.navy.mil/data/api).
[Example annual JSON for 2027](https://aa.usno.navy.mil/api/moon/phases/year?year=2027).

## Reproduce the reference

Run from the project root with Node 24 and project dependencies installed.

    npm run usno:import -- 1700 2100
    npm run usno:check
    npm run --silent usno:export > phases.csv
    npm run --silent moon:compare -- 2027 > full-moons.csv

The importer requests one missing year at a time and checks calendar fields, phase order, counts, gaps and agreement with Astronomy Engine before replacing the cache. Rerun after an interruption. Use one writer at a time. Existing years are skipped. The offline check reports the largest time difference and counts events on different UT dates. The 30-minute rejection threshold guards against malformed data or a bad match. It does not estimate precision.

Each year in src/data/astronomy/usno.json stores the API version, index of the first phase and ordered minute offsets from January 1 at 00:00 UT. The repeating sequence is 0 new, 1 first quarter, 2 full, 3 last quarter. The CSV export reconstructs UT dates, times and source URLs.

The app represents published UT fields using JavaScript UTC methods at minute precision. It groups phases by date in the observing time zone and reads adjacent UT years as needed. Astronomy Engine supplies missing years and daily illumination. The phase shortcut title and accessible label identify the source and UT time. No live API request is required for the reference. Other app features may need a network connection.

## Comparing names

The local date of conjunction remains Muku. Hilo follows the next day. A selected date uses its calendar date. Live mode keeps the previous date until 06:00. The research CSV compares three rules at each full moon with the same Muku anchor.

- Midnight uses the local calendar date.
- 06:00 uses the preceding date before 06:00.
- Sunset uses the date of the most recent sunset. Astronomy Engine estimates sunset for representative sea-level coordinates in Honolulu and Auckland. UT alone has no geographic sunset.

These are model results. A historical observation, first visible crescent or Hawaiian month requires separate evidence. Historical local times use the runtime time-zone database and may differ from contemporary records. Preserve the location, recorded date, original spelling, time uncertainty and any documented moon name separately.

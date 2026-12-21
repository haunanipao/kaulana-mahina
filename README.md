# Kaulana Mahina — Hawaiian Lunar Calendar



## The Concept
The [USNO reference](docs/usno.md) supplies primary phase times from 1700 through 2100. The calendar labels the local new moon date Muku. Hilo follows the next day. Live mode and Tonight keep the previous night until 6 a.m. at the selected place. Shared links carry the selected date and moon number without coordinates.

## Observing location

Use the map pin below the moon name to choose a place, enter signed coordinates and a time zone, or request browser location. The device zone initially selects a matching reference city where available. Elsewhere the calendar uses the device zone and waits for a place before showing local times. Browser coordinates use the device zone, which can be changed before applying. Saved places use local storage. Choosing a new place resets the manual hemisphere override and any shared moon number.

Astronomy Engine calculates daily illumination, moonrise, moonset and sunset locally with no API key. Times are for the displayed civil day at sea level. When a rise or set falls outside the selected day, the display gives the next available date and time. Both geographic pole presets use UTC for comparison. Alert, Longyearbyen and McMurdo Station use local time. Historical times use the installed time-zone database and are estimates. Local terrain and historical timekeeping practices may differ.

## Tech Stack
- **React + Vite** (Frontend)
- **Tailwind CSS** (Styling)
- **Astronomy Engine + USNO** (Local astronomical calculations and phase reference)
- **Custom Lunar Engine** (Astronomy Math)

## Getting Started

Installation
npm install

npm run dev

### Architecture
/src/services: Local observations and other services.

/src/utils: Pure mathematical calculations for lunar phases.

/src/hooks: The "Cycle" (Timer and state management).

/src/components: UI components and moon visualization.

### To-Do / Future Ideas
[ ] Complete historic events for "This Moon in History"




## Edit moʻolelo in Decap

Run `npm run dev` and, in a second terminal in the same checkout, run
`npx --yes decap-server@3.11.6`. Open
`http://localhost:5173/admin/index.html` and select **Login**. This local
connection writes to your working copy. Review the Markdown diff before
committing and deploying a story.

Use **Moʻolelo** to edit the title, abstract, body, media, and sources.
The body editor uses raw Markdown so existing Hawaiian emphasis, headings,
quotes, and inline image captions can be preserved. A new story starts as
an unassigned Markdown file. Add its filename stem to the desired night in
`src/data/storyMap.ts` when it is ready for the calendar.

The hosted editor route is `https://kaulana-mahina.vercel.app/admin`.
GitHub sign-in there requires a Decap-compatible OAuth provider. Configure
`backend.base_url` and, if needed, `backend.auth_endpoint` in
`public/admin/config.yml` for that provider before using the hosted editor.
The current configuration targets `calendar-night-and-story-copy` and
enables editorial workflow for review on GitHub.

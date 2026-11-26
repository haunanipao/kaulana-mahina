# Kaulana Mahina — Hawaiian Lunar Calendar



## The Concept
The calendar uses the Moon’s angle from the IPGeolocation Astronomy API to select the closest of 30 entries. The selected entry supplies the image, name, and description. In the browser’s time zone, the calendar uses slot 15 on the date of full moon and slot 16 on the following date. The API also provides moonrise and moonset for the detected location.

The live calendar and Tonight button keep the previous night's date from midnight until 6 a.m. in the browser’s time zone. At 6 a.m., they select the night of the current date. When the API angle is unavailable in the live view, the app uses its original average-cycle estimate.

Date-only links calculate the entry at noon in the visitor’s time zone. The Share button records the date and the displayed moon entry together, so recipients can reopen that entry across time zones. The live view loads local moonrise and moonset automatically. Browsing a date reuses cached times when available and offers to load them on request otherwise.

## Tech Stack
- **React + Vite** (Frontend)
- **Tailwind CSS** (Styling)
- **IPGeolocation API** (Celestial Data)
- **Custom Lunar Engine** (Astronomy Math)

## Getting Started

Installation
npm install

npm run dev

### Architecture
/src/services: API fetching logic.

/src/utils: Pure mathematical calculations for lunar phases.

/src/hooks: The "Cycle" (Timer and state management).

/src/components: UI components and moon visualization.

### To-Do / Future Ideas
[ ] Complete historic events for "This Moon in History"




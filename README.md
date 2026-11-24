# Kaulana Mahina — Hawaiian Lunar Calendar



## The Concept
The calendar uses the Moon’s angle from the IPGeolocation Astronomy API to select the closest of 30 entries. The selected entry supplies the image, name, and description. The full-moon entry is reserved for the date when full moon occurs in the browser’s time zone. The API also provides moonrise and moonset for the detected location.

When the angle is unavailable, the app uses its original average-cycle estimate. That fallback treats local times before 6 a.m. as part of the previous night.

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




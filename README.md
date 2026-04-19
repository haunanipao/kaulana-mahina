# Kaulana Mahina — Hawaiian Lunar Calendar

A minimalist, art-driven lunar tracker specifically calibrated for the horizon in Tāmaki Makaurau (Auckland, NZ). 

## The Concept
Unlike standard lunar calendars that flip at midnight, this app follows the traditional Hawaiian logic where the day transitions at **moonset**. Using the IPGeolocation Astronomy API, it calculates the precise moment the moon dips below the horizon to transition to the next lunar night.

## Tech Stack
- **React + Vite** (Frontend)
- **Tailwind CSS** (Styling)
- **IPGeolocation API** (Celestial Data)
- **Custom Lunar Engine** (Astronomy Math)

## Getting Started

### Environment Variables
To run this locally or deploy on Vercel, you must provide an API key. Create a `.env` file in the root directory:

```env
VITE_IPGEOLOCATION_API_KEY=your_api_key_here

Installation
npm install

npm run dev

Architecture
/src/services: API fetching logic.

/src/utils: Pure mathematical calculations for lunar phases.

/src/hooks: The "Cycle" (Timer and state management).

/src/components: UI components and moon visualization.

To-Do / Future Ideas
[ ] Add location switching (Auckland/Hawaiʻi toggle).

[ ] Incorporate night-specific descriptions from nights.json.

[ ] Refine the MoonVisual CSS for "H" nights (Hilo/Hoaka).


# Papa and Orbit

Branch feature/papa-sky, based on 04f013a. Run npm run dev and open /?date=2026-12-24 for Hoku. Check the narrow view below 768 CSS pixels, desktop MoonLei hover and focus, the hemisphere transition, and date navigation. The original artwork, lunar calculations, navigation and fonts remain in place.

Background.tsx draws a seeded star field on resize. Only scattered highlights animate, respecting reduced motion. Papa is a static SVG with a shallower height on mobile. Existing palette variables in theme-sky.css support the sky lab. No extra location lookup. Narrow screens use an Orbit marker around MoonHeart, with night 15 at the top and night 30 at the bottom. Small screens may scroll.

Next up is menu refinement on desktop and mobile, preserving the animated North/South control and making About and Contact easy to find. Then continue Discover Below, moʻolelo and Decap. Adaptive colours, Hawaiian island contours, typography and widgets are deferred. Retain the lei springs and keyed hemisphere transitions when revisiting layout.

Hybrid is the default desktop header. Local development supports ?header=a, b or c for comparisons. Below 768px only Orbit has day arrows, with 48px targets. The date remains editable.

The main moon links to #night-details. The words at Papa and the smaller moon are static. MoonHeart keeps the artwork and phase, while MoonObservations keeps local times and sharing within the heart. NightDetails presents the anahulu, phase, illumination and traditional description below Papa. Edit TRADITIONAL_DESCRIPTIONS in src/data/moons.ts. No CMS or story integration yet. Check long names, missing times and scrolling at 320, 440 and 1366px.

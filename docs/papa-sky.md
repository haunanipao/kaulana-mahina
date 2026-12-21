# Papa and Orbit

Branch feature/papa-sky, based on 04f013a. Run npm run dev and open /?date=2026-12-24 for Hoku. Check the narrow view below 768 CSS pixels, desktop MoonLei hover and focus, the hemisphere transition, and date navigation. The Moon Lei and Orbit use the same date and lunar calculations.

Background.tsx draws a seeded star field on resize. Only scattered highlights animate, respecting reduced motion. Papa is a static SVG with a shallower height on mobile. Existing palette variables in theme-sky.css support the sky lab. No extra location lookup. Narrow screens use an Orbit marker around MoonHeart, with night 15 at the top and night 30 at the bottom. Small screens may scroll.

Next up are traditional observations for Discover Below, moʻolelo and Decap. Adaptive colours, Hawaiian island contours, typography and widgets are deferred. Retain the lei springs and keyed hemisphere transitions when revisiting layout.

Hybrid is the default desktop header. Local development supports ?header=a, b or c for comparisons. Below 768px only Orbit has day arrows, with 48px targets. The date remains editable.

The main moon links to #night-details. The words at Papa and the smaller moon are static. MoonHeart keeps the artwork and phase, while MoonObservations keeps local times and sharing within the heart. NightDetails presents the anahulu, phase, illumination and traditional description below Papa. Edit TRADITIONAL_DESCRIPTIONS in src/data/moons.ts. No CMS or story integration yet. Check long names, missing times and scrolling at 320, 440 and 1366px.

## Hemisphere motion and Studio 07

Never show the artwork spinning when switching North/South. Follow MoonHeart. Fade out over 300 ms with ease-out, blur to 15px and scale to 1.05. Change orientation while invisible. Fade in over 300 ms from 0.95 scale and 15px blur. Apply this to Matariki and widget artwork too. Use an immediate swap for reduced motion. The supplied Matariki arrangement is South.

## Editing the calendar menu

- Change the five skies in `src/styles/palettes.css`. The same values style the swatches, sky and Orbit preview. Labels live in `src/data/palettes.ts`. Deep Night is the default.
- Edit `src/data/getting-started.json` for the welcome, desktop and mobile directions, shared steps and closing.
- `Navigation` handles the drawer, scroll position and keyboard focus. `CalendarMenu` uses the date, hemisphere and appearance from `MoonDial`. A manual hemisphere selection overrides detection for this page. No additional location request is needed.
- `kaulana.sky` uses local storage. `kaulana.help` and `kaulana.menuSeen` use session storage. Bloom and Twinkle repeat every 12 seconds until the menu opens. Reduced motion disables discovery animation.
- Only the Orbit preview is included. Month view, widget installation and calendar export remain separate work. Studio HTML files are local experiments.

## Regression checks

Check the closed header and open drawer at 320px, 390px and desktop. Switch hemispheres before and after location loads. Verify a reload keeps the sky and the help dismissal. Test Escape and focus return, each Explore link, the Morning Haze lei tooltip and July 4, 1776 via the date field. Confirm selecting a new date updates the preview and returning to the Moon Calendar keeps that date.

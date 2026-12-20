# Kaulana Mahina · Adaptive Sky

**Status** · Development prototype. The Sky Colour Lab is ready for palette review. Do not deploy the experiment.

## Design intent

Create a living sky that gradually changes through the observer’s day and night, inspired by Stellarium. The sky is the atmospheric layer of Kaulana Mahina. The established magenta brand belongs to the controls, text accents, and other interface elements. Give the atmosphere its own colors so we can explore a full day without turning the app into a light/dark theme switcher.

The intended boundary is the calendar hero: date controls, monthly phase shortcuts, Moon Lei, and MoonHeart. The moʻolelo, About, and Contact continue on the established dark page treatment. Deep Night was the original reference for visual parity. The current hero uses a smooth vertical gradient.

## Decisions so far

- Use six atmospheric keyframes across 24 hours, four hours apart in the manual editor.
- Blend between adjacent keyframes continuously in OKLab, including from 20:00 back to 00:00. Blend opacity and glow intensity independently.
- Use one vertical gradient, with independent controls for the middle glow and lower horizon tints.
- Anchor the lab’s Auckland clock to calculated sunrise and sunset for the current date in Pacific/Auckland. Review the palette before connecting it to the production calendar.
- Treat all palette values below as provisional. The time labels are design references for the first prototype.

## Exploratory palette

| Manual time | State | Base | Glow | Horizon |
| --- | --- | --- | --- | --- |
| 00:00 | Deep Night | Existing background composition | | |
| 04:00 | Dawn | `#393052` | `#98728D` | `#E3AC9E` |
| 08:00 | Morning | `#355675` | `#88A8B7` | `#E3C6A8` |
| 12:00 | Midday | `#2E537C` | `#749FBB` | `#B5C9CA` |
| 16:00 | Late Afternoon | `#3A5574` | `#819BAB` | `#D5AC88` |
| 20:00 | Sunset | `#483064` | `#A45A86` | `#D99382` |

## Current code and proposed responsibilities

- [App.tsx](../src/App.tsx) mounts the page-wide [Background.tsx](../src/components/Background.tsx). It combines the midnight base `#06040D`, multiple radial glows, an atmospheric ring, purple and magenta blurred shapes, a horizon gradient, and SVG noise.
- [MoonDial.tsx](../src/sections/MoonDial.tsx) adds a magenta glow behind the dial. The calendar and moʻolelo currently share the section, so the hero needs a clear boundary before the sky can vary independently.
- [theme.css](../src/styles/theme.css) supplies foundational tokens. [theme-moon.css](../src/styles/theme-moon.css) supplies the moon theme and the established magenta accent. Both declare `--primary`, and the moon theme also defines `.text-primary`. Check where those rules resolve before changing either.

The proposed file names are a starting point. Keep presentation in `theme-sky.css` and reuse the layered renderer from `Background.tsx`. Keep keyframe data in `skyPalette.ts`, color and opacity blending in `colorInterpolation.ts`, and clock or atmospheric state in `useSkyAtmosphere.ts`. Put the experimental controls in `SkyColourLab.tsx`. The renderer should accept an atmospheric state without needing to know how the clock or a future astronomical model produces it.

## Implementation plan

### 1. Extract the sky and establish a baseline

Capture the current desktop and mobile hero and the transition into the story area. Extract the atmospheric styling and identify the hero wrapper. Inventory uses of `--primary` and `.text-primary` and record the cascade findings without changing unrelated consumers. Compare against the captures before introducing time or palette changes. If clipping the existing fixed background to the hero changes its appearance, review that boundary change separately from the parity refactor.

### 2. Build a development-only Sky Colour Lab

Preview the actual calendar hero with a continuous 24-hour slider, six editable keyframes, color pickers and hex inputs, glow and horizon intensity controls. Provide automatic and manual time modes, persistent local edits, reset controls, and JSON import/export. Check that importing an exported palette restores the settings, that reloading preserves edits, and that the lab is absent from the production build.

Run `npm run dev` and open `/?sky-lab` on the Vite server. Open the Sky Colour Lab panel to scrub the manual timeline or follow the Auckland clock. Selecting a keyframe jumps the preview to its time. Base sets the top of the gradient, Glow colours the middle, and Horizon colours the lower sky. The gradient ends in the dark page background. Edits save in this browser. Export JSON to share a palette or keep a copy before resetting. The six-frame draft has its own local save slot. Older 12-frame exports can still be imported, with representative frames selected for the six new slots.

### 3. Connect the approved palette to local time

Use the observer’s local clock to interpolate the approved keyframes. Check continuity through midnight, legibility of the white and magenta foreground at bright and dark extremes, and the handoff to the dark content below. Check desktop, mobile, and reduced-motion behavior before considering the experiment for production.

### 4. Explore an astronomical driver

Prototype solar altitude as the input to the same palette. Explore location and seasonal daylight variations, including how dawn and dusk at the same altitude might use different colors. Decide what the sky should do without a location before connecting this to the calendar. Moon-relative glow, planets, and constellations remain later visual explorations.

## Shared workflow and progress

Use ChatGPT for creative direction and palette exploration, this brief to record settled decisions and implementation progress, and Codex for code inspection, prototypes, and verification. Update the brief when a palette, behavior, or boundary changes so a future session can pick up from the latest decision.

- [x] Record the design intent, provisional palette, and roadmap.
- [ ] Capture the baseline and review the Phase 1 extraction.
- [ ] Prototype and review the Sky Colour Lab.
- [ ] Approve a palette and test live local-time interpolation.
- [ ] Explore solar-altitude states.

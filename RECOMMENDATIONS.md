# Kaulana Mahina recommendations

Use this checklist to track the recommendations from the project review.

## Core controls and accessibility

- [ ] Manually check contrast where axe could not determine the rendered background.
- [ ] Check the desktop ring and date editor with a screen reader. Check the mobile menu, day arrows, and editor on a phone with VoiceOver or TalkBack. Listen for the date and phase announcement in both layouts.
  - Chromium mobile emulation confirmed that the accessibility tree exposes the date editor and day arrows, and that the live region updates with the selected date and phase. A phone screen-reader check is still open.

## Astronomical accuracy and date handling

- [ ] Give the named Hawaiian lunar night, the Moon’s astronomical phase and illumination, and the next major phase event distinct labels on the dial. Include the local date and time for the upcoming event.
- [ ] Review a full lunar month in the deployed app. Compare artwork and labels across consecutive nights, record any abrupt or misleading transitions, and check whether they come from the artwork, the labels, or the named-night calculation.
- [ ] Verify the provider’s phase and illumination against published astronomical data for historical dates, including July 4, 1776.

## Performance and maintainability

- [ ] Generate lightweight moon thumbnails for the desktop ring and size the central image separately. The current PNG set totals about 46 MB on disk. Measure first-load transfer before and after.
- [ ] Consolidate the two moon header implementations and standardize on one Motion import. Align React and its type definitions, add a TypeScript check, and check dependency usage before removing packages.
- [ ] Review unfinished story titles and content before publishing the story cards. The files assigned to moons 2 and 14 currently use the titles “tbd” and “Test.”
- [ ] Load story Markdown on demand and validate its metadata as part of the Decap pilot.

## Backlog

- [ ] If IPGeolocation usage starts approaching the 1,000-credit limit, evaluate calculating the lunar phase angle locally with Astronomy Engine. Check the results against the API for a few dates and estimate the savings. Start with phase selection and consider location and rise/set separately.
- [ ] Install and connect the Figma plugin, then review the first-quarter artwork in Figma before the next first quarter if possible. Compare the updated export with the neighboring phases before replacing `public/moons/8.png`.
- [ ] Prototype an SVG Moon using the existing full-moon texture and a mask driven by the astronomical phase angle. Compare the curved waxing and waning shadows with the current artwork and check the half-lit first and last quarters.
- [ ] Consider calculating the Moon image’s tilt for the observer’s location and time. Keep this below phase and illumination accuracy in priority.

## Completed


- [x] Make Tab enter the Moonlei on the selected moon. Use arrow keys to move around the ring, Enter to select, and Tab to continue to the moon description. Verified in Chromium.

- [x] Fetch rise and set times for uncached browsed dates on request. Reuse the 24-hour browser cache and share in-flight requests for the same date. Tonight still loads its data automatically.

- [x] Make the hero moon description open with an accessible button. Axe found zero violations in the desktop and mobile calendar states tested, including with the description open.
- [x] Retest the November 12 first-quarter Moonlei click. Both the deployed site with live API data and the updated local build opened November 18 and kept slot 8 selected.
- [x] Validate incoming dates and synchronize browser Back and Forward with the selected night. Date-only entries use local noon, and Share records the displayed slot. Verified with simulated Auckland and Honolulu sessions.

- [x] Make the displayed date a keyboard-accessible button. Label the date field and its save control, move focus into the field when it opens, and return focus to the date button when editing ends. (`09cb020`)
- [x] Give the shared header arrows and the extra mobile arrows accessible names such as “Previous day” and “Next day.” (`abb8567`)
- [x] Label the mobile menu button and expose whether it is expanded. (`92526c6`)
- [x] Expose the selected North or South setting. (`7589a81`)
- [x] Give each desktop moon button an accessible name and visible keyboard focus. Announce which moon is selected and make its hover label available on keyboard focus. (`8365568`)
- [x] Run axe against the rendered calendar in Chromium at desktop and mobile widths. Verified keyboard date entry and focus return at both widths, the mobile menu’s expanded state, and the desktop glow with reduced motion.
- [x] Label the footer’s back-to-top button and announce when the calendar link is copied. (`7238fee`)
- [x] Fix the confirmed contrast and footer link findings. Reran the targeted axe checks with fonts loaded at desktop and mobile widths. (`a7dccbe`)
- [x] Replace the About glossary popovers with styled terms and keep the existing English explanations. (`3d76776`)
- [x] Honor reduced-motion preferences for the looping glow on the dial. (`eb13874`)
- [x] Use the IPGeolocation moon angle to select the image, name, and description together. Retain the original 29.530588-day estimate as a fallback. (`a8ddf55`)
- [x] Reserve the full-moon entry for the local date of full moon and show the next major phase’s approximate local time. (`a8ddf55`, `1ae3b18`)
- [x] Document the API-based selection, the fallback’s 6 a.m. cutoff, and the role of local moonrise and moonset in the README. (`a8ddf55`)
- [x] Ignore stale astronomy responses so rapid date changes cannot replace the selected date’s phase or rise and set times. (`a8ddf55`)

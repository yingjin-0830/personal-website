# Visual balance QA — 2026-11-28

Current runtime: 16.5-visual-balance. Local preview only, no commit/push/publication.

## Approved scope

Remove the desktop Home capability line; unify Email/LinkedIn/GitHub icons with Resume text in the shared footer; reduce Music's character scale to match the quieter Life illustrations. Preserve phone Home caption, original art, routes, source content and playback behavior.

## Visual and interaction checks

- 1440×900 EN/light: Home name-to-bowl whitespace restored, original geometry and registered art unchanged. Work footer is one quiet group. Music figure is smaller at the lower-left sleeve corner and does not cover the list.
- 1024×768 Chinese/dark: Home and Music inspected. Music uses natural vertical scrolling for content taller than the viewport. No horizontal document overflow.
- 390×844: Music's 170×255 character retains the full pose beside the sleeve. Home still has the phone caption and eight chapter links. Shared footer fits on one row in Work and Home.
- Footer Email/LinkedIn/GitHub targets are 44×44px; Resume is about 54×44px. Native keyboard Tab/Shift+Tab reaches email and paints a 2px visible focus outline. Correct direct mailto and bilingual accessible names/address tooltip inspected; no email was sent. Footer Resume opens the existing dialog; Escape closes it.
- 320×640 Chinese/dark: Music and scrollable playlist retain natural scrolling, contained artwork and no horizontal document overflow.
- 1440×720 short-window Home: final check recorded with the local handoff.

Current-run screenshots: `/Users/jinying/.codex/visualizations/2026/11/26/01a21572-1515-7fc0-a303-81f79ad7f232/visual-balance-2026-11-28/after/`. Key views: 01-home-desktop.jpg, 02-work-footer.jpg, 03-music-desktop.jpg, 05-music-phone.jpg, 08-footer-phone-chinese-dark.jpg, 09-work-footer-phone-dark.jpg and 10-home-tablet-dark.jpg. A screenshot's viewport edge is not a CSS crop: taller Life sections continue via normal page scroll.

## Code, sources and limits

Fresh focused review found no Critical, Important or Minor issues; all 53 reachable versioned runtime references resolve, and local envelope SHA/license matches provenance. No new automated tests for this reversible presentation change; use the existing full suite. Entry/footer syntax and diff whitespace checks pass. Inner art serving hashes match; original cover/inner art, magnets, résumé bytes and frozen baseline audit have no baseline diff. Runtime version substitutions do not change the player controller or content.

Browser: in-app Chromium viewport simulation. Physical device: not tested. Safari: not tested. Lighthouse: not run. Reduced motion styling remains unchanged; no new browser media-emulation measurement. Actual Spotify playback was not repeated in this presentation-only pass; retained playback tests cover state/controller behavior.

Final verification: 88/88 Node tests pass; syntax checks pass; git diff --check passes. Short 1440×720 Home shows side=none, English/light, no desktop positioning node or horizontal overflow. Current browser warning/error log is empty. Viewport override reset and Home retained as deliverable. No publication.

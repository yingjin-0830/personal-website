# Audit follow-up design QA — 2026-11-28

final result: passed (local preview)

## Scope and visual target

Ying approved the preceding audit and implementation. Preserve the accepted illustrated bowl, semantic typography, liquid navigation and object stories. Improve phone entry, actual playback state, sourced case clarity, document reading and collection opening. Current runtime is 16.4-audit-polish. Prior QA reports and the frozen baseline are preserved.

Screenshots and provider trace: `/Users/jinying/.codex/visualizations/2026/11/26/01a21572-1515-7fc0-a303-81f79ad7f232/audit-polish-final/`.

## Browser checks and evidence

- 1440×900 Home: bowl, figures, skill line and side headings remain coordinated (`02-home-desktop-1440.jpg`). The final responsive implementation uses the same link pair at both breakpoints rather than separate hidden anchors.
- 1024×768 Home: source art is registered, skill line fits, no document overflow and real Work/Life targets measure about 108px high (`13-home-tablet-1024.jpg`).
- 390×844 Home: flow layout starts the art around y157 instead of the audit's y327. Eight named chapter targets are 44px high and visible on the first screen. Primary Work link navigates to #work. Final English/light and Chinese/dark were inspected; the latter screenshot includes the deliberate keyboard focus state (`11-home-phone-chinese-dark.jpg`).
- 320×640: chapter links finish around y599, with no clipping or horizontal overflow (`03-home-narrow-320.jpg`). 1440×720 short-laptop composition also checked (`10-home-short-laptop.jpg`).
- Responsive focus RED: a focused desktop side link became BODY on phone resize. GREEN after consolidating links: activeElement remains mobile-pro with the correct Chinese accessible name at 390px. Native accessibility tree contains one Work/Life pair and eight named phone chapter links, without duplicate artwork links.
- Phone Resume: Open PDF is visible and points to the original PDF; Close is 44×44px, Escape closes and returns focus to Resume (`05-resume-open-pdf-390.jpg`). Work overview's quiet Resume entry opens the same dialog.
- Projects/case: Demo context appears before metrics and the sourced I rebuilt /6 projects /nearly1,000 introduction appears before the sample (`06-projects-demo-phone.jpg`, `07-case-contribution-desktop.jpg`). Chinese/dark at 1024 keeps contribution, methods and illustrative-data context, with no overflow (`08-case-chinese-dark-1024.jpg`). GitHub and the source-backed dashboard remain available.
- Travel at 1024×768 Chinese/dark: one h1, twelve magnet controls and a working New York detail. The wooden frame now starts around y350 versus the audit's y598 (`09-collection-consolidated-1024.jpg`).
- Real Spotify v16.2 preview: after reaching its actual endpoint, status is Playback finished, record data-playing=false, animation-play-state=paused and control is Play selected song. Replay receives actual playing feedback; explicit Pause immediately returns data-playing=false and Paused. Completion evidence: `04-music-preview-finished.jpg`; original provider events: `spotify-original-events.jsonl`. Later Home-only/version changes preserve this playback code.

## Review, regression and integrity

One fresh focused reviewer checked playback/state/controller/Home/case semantics. Important findings were reproduced RED→GREEN: late progress after pause/end, malformed values, failed entity switching and label-in-name. Controller switch tests prove a failed load never commits the wrong ID or plays the previous entity. Collection index heading was made semantic under its standalone h1. A live responsive-focus failure was additionally fixed by retaining one link pair.

88 Node tests pass. Home, Music and editorial entry syntax checks pass. git diff --check passes. Four work-image hashes/dimensions verify; approved cover/inner illustrations, magnets, original résumé and frozen audit have no baseline diff. Sample CSV/data and project facts were preserved. No new academic findings or personal images were invented.

## Verification limits

Browser: in-app Chromium viewport simulation, English/Chinese and light/dark. Physical device: not tested. Safari: not tested. Lighthouse: not run; no score claimed. Reduced motion: retained CSS/tokens/controller branches and tests reviewed; no browser media emulation in this pass. Loader/command failure, retry and malformed-event cases use deterministic unit/controller fixtures; no live network failure was deliberately induced. Spotify full-track entitlement and physical speaker output were not verified.

No integration or publication. All existing uncommitted work remains intact.

Final idle handoff: `14-home-final-phone-idle.jpg` and `15-home-final-desktop.jpg`, #home, English/light, side=none, v16.4. Viewport override reset and main preview retained.

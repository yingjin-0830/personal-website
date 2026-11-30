# Projects preview, glass navigation and typography QA — 2026-11-26

final result: passed (local preview; unmeasured environments listed below)

## Approved target

Ying approved a static results preview on the Projects list, with full Portfolio / One project interaction in the case, a restrained frosted sliding section selection, consistent typographic roles and related display repairs. Scope and implementation are recorded in the matching preview-glass-type spec/plan. The previous spatial-hierarchy report is archived in docs/implementation/site-hierarchy-v13-design-qa.md.

## Actual browser evidence

All new captures are under `/Users/jinying/.codex/visualizations/2026/11/26/01a21572-1515-7fc0-a303-81f79ad7f232/preview-glass-type-final/`.

- 1440×1024: Projects in both modes; final `15-projects-final-1440.jpg`, full one-project case `16-case-project-final-1440.jpg`. Static metrics and six category bars stay legible; no mini dashboard controls or image stretching. The complete new original views load at intrinsic 1440×1050 and 1440×1040 with matching displayed ratios.
- 1024×768: light Projects (`04-projects-light-1024.jpg`) and Life. No document overflow. All six Life headings measure 32px at this width; Photography's text fits its 275px column. At 1440 all six headings measure 40px.
- 390×844: Projects (`06-projects-light-390.jpg`), Education, Life, native month selection and Chinese/English state. Capsule scroll is contained and current link is fully visible; indicator matches current link geometry. All chapters use 32px headings. No document overflow.
- 320×640: Skills, Experience, case Value and Chinese month controls (`11-month-value-320.jpg`); no document overflow. Amount labels fit their 72px slots. Months retain 44px or larger touch targets.
- 1440×720: Work overview (`12-overview-light-1440x720.jpg`) and unchanged Home (`14-home-light-1440x720.jpg`), natural scrolling and no document overflow.
- Native visible-navigation Back test: Projects reading position 826.5px → Skills → Back restored exactly 826.5px. Enter activated a real section link. All five destinations identify exactly one current link.
- Source-date month selection: The Alder February 2025 = four signed units / $4.9M. Filters, value measure, open floor/unit disclosures and selected month survive EN→Chinese. Marlowe/Closed has zero matched records and a valid empty monthly/cumulative result.
- Late-month reset RED: October selected control at x900 outside the 350px plot after rerender, chart scroll 0. GREEN: scroll 574, selected target x326..370 within the plot. Language retains month 2026-10 and offset. Resize correction uses a disposed-safe observer and reveals only inside the chart.
- Life detail modal and Travel New York modal open/close; coffee next button and frameless Music playlist disclosure work. Photography anchor focuses its heading and settles at 48px from the top. Approved illustrations, Home scene pairs and magnet art have no baseline diff.
- Final inspected console warnings/errors: empty. Final dark Projects capture: `18-projects-final-dark-1440.jpg`; indicator and current link both x402.83/w90.88. At 320px after resize, selected target x256..300 is contained in the x20..300 plot.

## Type and visual hierarchy

At 1440, featured title and academic titles both 28px/600; body 16px, skill/method metadata 13px. At phone, item titles share 22px. Life chapters share 32–40px; Music song titles retain the approved serif exception. Body uses secondary ink and metadata uses muted ink. Navigation uses 14px. Proximity, grouping and whitespace remain the primary hierarchy; routine divider lines and decorative link arrows stay absent.

Glass is confined to section navigation. The selected capsule is persistent, uses tokens for backdrop/highlight/shadow, moves from its painted position across route rerenders and shows final position for reduced motion. Source data graphics and images retain their proportions; UI fonts are not scaled with a screenshot.

## Review and fixes

One fresh read-only review checked the current files, source CSV projection, all source image hashes and 68 tests. No Critical findings. Four findings were fixed in one pass with focused RED→GREEN regressions: month scroller restoration, visible month values/dates, painted-indicator capture and complete accessible chart category labels. The suite now has 72 passing tests. A resize edge case was reproduced in the browser and corrected; DOM controller syntax checks pass.

## Sources and verification limits

All six retained CSVs verify against Git blob/SHA-256. Preparation is reproducible: 983 units, 633 signed and $678,420,000 signed value. Dates are source-preserved. These are illustrative data, not new résumé outcomes. Original screenshots remain immutable; new complete captures have separate source provenance and verified dimensions/hashes.

Browser: in-app Chromium viewport simulation. Physical devices: not tested. Safari: not tested. Lighthouse: not run; no score claimed. Reduced motion: retained CSS/helper tests and controller branch review, no browser media emulation in this pass. Measured body/metadata contrast against the page background: light body 7.79:1, light metadata 5.40:1, dark body 9.33:1, dark metadata 5.21:1. This is not a whole-site WCAG certification.

No commits, merge, push or publication. Existing unrelated work, main, deployment branch and frozen audit remain preserved.

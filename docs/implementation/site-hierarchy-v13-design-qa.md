# Site hierarchy — design QA, 2026-11-26

final result: passed

## Target, state and normalization

- Source visual truth: `/Users/jinying/.codex/generated_images/01a21572-1515-7fc0-a303-81f79ad7f232/exec-44aa9886-c08d-4347-891a-b2c0bc9c8c50.png`.
- Implementation: `http://127.0.0.1:4177/#work/projects/sales-tracking`, English, dark mode, portfolio/all projects/all statuses/Units, disclosures closed.
- Screenshot: `/Users/jinying/.codex/visualizations/2026/11/26/01a21572-1515-7fc0-a303-81f79ad7f232/hierarchy-final/case-1440-final.jpg`.
- Source bitmap 1487 × 1058; implementation bitmap and CSS viewport 1440 × 1024. Source normalized to 1440 × 1024 for comparison only. The delivered browser capture has one image pixel per CSS pixel; physical device density was not independently measured.
- Full-view comparison opened together: `/Users/jinying/.codex/visualizations/2026/11/26/01a21572-1515-7fc0-a303-81f79ad7f232/hierarchy-final/comparison-case.jpg` (two 720 × 512 normalized views).
- Focused typography comparison opened together: `/Users/jinying/.codex/visualizations/2026/11/26/01a21572-1515-7fc0-a303-81f79ad7f232/hierarchy-final/comparison-type.jpg` (intro crops from both normalized views).
- This implements the approved spatial hierarchy within the established website. The generated concept is not authoritative data: source CSV calculations deliberately replace its invented bar proportions.

## Findings and iteration history

No actionable P0/P1/P2 issues remain in the verified scope.

1. [P2, fixed] The legend wrapped as five items plus one. Changed it to three columns on desktop and two on phone. Final case capture shows two intentional rows.
2. [P2, fixed] Programmatic main focus drew a full-document orange outline, resembling the divider rules Ying rejected. A more specific noninteractive reading-target focus rule removes it while buttons, links, selects and summaries retain visible keyboard focus. Browser post-fix computed main and h1 outline = none; final overview screenshot is `/Users/jinying/.codex/visualizations/2026/11/26/01a21572-1515-7fc0-a303-81f79ad7f232/hierarchy-final/overview-390-final.jpg`.
3. [Important, fixed] A fresh reviewer identified language-state reset, reset-filter focus loss, historic Back-position handling and inaccessible floor breakdowns. Browser RED reproduced reset focus BODY, language reverting to all/Units, and Back jumping to a role anchor. Fixes retain the dashboard snapshot during language rerender, return reset focus to the previous status control, restore history-entry positions before explicit anchors, and use native floor disclosures with readable numeric breakdowns. Browser GREEN retained The Alder/Value/open unit details through EN/中文, returned focus to Closed, restored a native visible-nav Back from 1211.5 to 1211.5 and opened floor values with Enter. Node accessible-floor/history regressions also pass. Chinese tooltips were localized in that same accessible renderer.

Early screenshots captured during the 350ms page-entry animation were treated as provisional. The final reference comparison uses a stable case capture with computed main opacity 1. Earlier reports are retained under `docs/implementation/`.

## Required fidelity surfaces

- **Fonts / typography:** self-hosted Montserrat; actual desktop hierarchy: title 72px/900, value sentence 23px/400, metadata 13px/400, metrics 36px/600, chart names 13px/400. The main title, grouped description, metrics and supporting labels have separate roles. Mobile display scales to 42px; no text clipping observed. Music retains Instrument Serif for song titles.
- **Spacing / layout:** intro uses two separated groups; controls form their own workspace; summary sits left of the chart. Phone stacks these groups in reading order. Routine dividers and link arrows are absent; no outer dashboard window, nested card stack or replacement frame. Useful table rules and material object detail remain.
- **Colors / tokens:** dark and light palettes and chart categories are token-owned. Current navigation is distinguished by accent and weight. Both themes were inspected; this is not a measured whole-site WCAG or Lighthouse certification.
- **Images / assets:** approved arc/figure assets and matched canvases are unchanged; frozen baseline/audit and résumé PDF untouched. Actual charts are derived quantitative graphics, not substitutes for raster illustrations. Original school source files and SHA-256 records are retained; UIBE uses official transparent theme variants, Duke uses its white file with a CSS monochrome contrast filter in light mode, no backing plate.
- **Copy / content:** concise case value sentence and supporting skill line; longer scope, definitions, AI contribution and original views are native disclosures. Example numbers remain visibly illustrative; no new résumé achievements or credentials. Source data 983 units, 633 signed, $678,420,000 signed value verified from retained CSVs.

## Browser verification

In-app Chromium browser simulation, not physical devices:

- 1440 × 1024: focused Work overview, Skills, Experience, Projects, Education and case; Life Coffee, stable case comparison and font metrics. No document horizontal overflow.
- 1024 × 768: native case filters/Units–Value in Chinese/light and Travel collection. No horizontal overflow.
- 390 × 844: overview, case (dark/English and light/Chinese), Education, Coffee details/Escape, Music disclosure/vertical list scroll and Home. No horizontal overflow.
- 320 × 740: case controls and wrapped persistent navigation; no horizontal overflow.
- 1440 × 720: eight-sector Home, native short-laptop window, no horizontal overflow.
- Section current state, historic links, Back, language/theme, project/status/measure filters, empty Marlowe/Closed result, keyboard floor disclosure, detail modal/Escape, original Personal alias and six Life chapters verified. Travel has eleven destination magnets plus its exploring state; first destination opens details.
- Final case console warnings/errors: `[]`.
- Representative screenshots are saved in `/Users/jinying/.codex/visualizations/2026/11/26/01a21572-1515-7fc0-a303-81f79ad7f232/hierarchy-final`; actual desktop screenshot is also included in the user handoff.

## Automated / unmeasured verification

- 63 Node tests pass; `git diff --check` passes.
- All six source CSVs match recorded Git blob and SHA-256; JSON projection checked against the same rows. Original illustration/frozen audit paths have no diff.
- Reduced-motion behavior reviewed in retained CSS/helpers and existing motion tests; no browser media emulation performed in this pass.
- Physical-device testing: not performed. Safari testing: not performed. Lighthouse: not run, no score claimed.

## Implementation checklist

- [x] Apply the selected spatial hierarchy and global textual roles.
- [x] Complete focused Work navigation and source-backed case interaction.
- [x] Preserve original content, artwork, Life interactions, themes and languages.
- [x] Fix important review findings and verify boundary states.
- [x] Keep local preview open, with no commit/merge/push/publication.

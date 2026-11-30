# Projects gallery design QA — 2026-11-29

final result: passed

Local runtime: 17.0-project-gallery. Authorized scope: selected Projects option 1, with a separate Personal concept image only. No commit, push or publication.

## Artifacts and normalization

- Visual truth: `docs/design/references/projects-clean-professional.png`, native 1448×1086 concept board; desktop panel approximately x39/y104, 1040×976; phone panel x1113/y104, 296×976. The “1440 / 390” labels describe target CSS widths, not actual panel pixels.
- Implementation: `http://127.0.0.1:4177/#work/projects`, English/light, 1440×1000 browser viewport; native full-page screenshot 1440×1587. Phone viewport 390×844; full content continues through natural page scrolling. Screenshot output is one pixel per CSS pixel in these captures; no physical-device density claim.
- Evidence directory: `/Users/jinying/.codex/visualizations/2026/11/26/01a21572-1515-7fc0-a303-81f79ad7f232/projects-gallery-build-2026-11-29/`.
- Full-view combined input: `09-source-live-comparison.jpg`; source desktop shown at 1040 px and live desktop at 1040 px (1440×0.7222), with concept board outer padding removed. Phone normalization corrected to296px in the live comparison HTML.
- Focused combined input: `10-focused-comparison.jpg`; actual vegetable source card480px normalized to588px beside the native588px implementation card. Text, illustration, padding and action are readable together. Source and implementation images were presented by HTML/CSS, not raster edited.
- Browser QA comparison: `prototype/qa/projects-gallery-2026-11-29/comparison.html` (local, ignored).

## Findings and comparison history

- Resolved [P2], image containment. First capture `01-projects-desktop-first.jpg`:224px figures painted247.68px images because an auto grid row kept intrinsic sizing, encroaching on lower padding. Replaced the unnecessary figure grid with block layout and retained width/height100%, min-size0 and object-fit:contain. Post-fix `02-projects-desktop.jpg` and focused comparison show all four images fully contained. DOM bounds confirm224/224 desktop and208/208 phone. No source art was stretched.
- No remaining actionable P0/P1/P2 findings within the selected direction and existing site contract.
- Expected constraints: shared Montserrat page display, existing site content frame/chrome and native16px body/44px controls are retained instead of inferring CSS sizes from the scaled ImageGen board. The compact native chart retains all six projects and an explicit illustrative-data note; phone cards are taller than the schematic board to preserve real chart labels and touch targets. Original shared footer remains. These are intentional continuity/readability choices, not pixel-identical reconstruction claims.

## Required fidelity surfaces

- Typography: retained Montserrat display/nav; official local Source Sans3 variable reading face in the gallery and Projects lead only. Native font loading confirmed. Card titles600, body400, muted methods/kickers and one concise action provide hierarchy. Equal-width focused card comparison confirms close wrapping and hierarchy; Chinese fallback wraps without truncation. No new type treatment applied to Home/Life.
- Spacing/layout: full-width featured case and2×2 horizontal academic cards; two-column cards stack internally below900px and form one column below700px. Shared edges,24px desktop card spacing and16px phone padding are tokenized. Focused comparison retains the selected image/copy split, quiet surfaces and modest radii. No heavy borders/dividers or dashboard window chrome.
- Colors/tokens: existing dark/light background, ink, secondary/muted text, accent and semantic chart colors retained; only Projects surface/hover derivatives added to tokens.css. Native chart values and proportions unchanged. This run checks visual readability; it is not a new exhaustive contrast audit.
- Images: all4 coherent warm raster concept illustrations rendered locally with640px derivatives; original1254px masters and hashes preserved. They describe methods rather than claiming results. Complete6-factor PESTEL corrects the source board's abbreviated4-factor diagram. All images retain square ratio and fit containment; no placeholder assets/custom vector substitutions.
- Copy/content: featured case +4 descriptive academic titles, one-sentence summaries and2 method labels. All4 list titles match their localized source dialogs. Former editorial names retained as story_title. Existing case/GitHub links retained; no invented academic repositories, results or personal facts. Six-project tracking coverage remains separate from10+overall Sunlight participation.

## Browser and interaction checks

In-app Chromium viewport simulation:1440×1000,1024×768,390×844,320×640 and short1440×720; English/light and Chinese/dark. No document horizontal overflow at these widths. Phone and short windows scroll naturally.

All4 project buttons open the corresponding source dialog. Tab/Shift+Tab moves between native controls,2px card focus outline is visible, Enter opens the matching dialog and Escape returns focus. A320px Chinese Horse Health dialog has no horizontal overflow. Every new project control is at least44px high; stretched cards contain one native button and no nested interactive targets. View case reaches `#work/projects/sales-tracking`; Back returns Projects; direct repository URL inspected. No external message/link submission performed.

Current warning/error log is empty. Fresh read-only source review found no Critical/Important issues; unused old labels were removed after the one Minor finding. All8 task-start Home/Life hashes unchanged. Existing88 Node tests pass, renderer syntax and git diff --check pass. Four asset master/derivative hashes were independently reviewed.

Physical device: not tested. Safari: not tested. Lighthouse: not run. Reduced-motion CSS unchanged; no new animation introduced and no separate media-emulation claim. Existing motion tests pass. Spotify playback and unrelated Life interactions were not repeated for this Projects-only presentation change.

## Follow-up polish and checklist

P3: the generated method figures have different internal ivory margins from the board; current containment is sharp and consistent. Only revisit with Ying's visual feedback.

- [x] Source/live full-view and focused comparison.
- [x] Image overflow fixed and browser verified.
- [x] Responsive, bilingual, themes and core interactions checked.
- [x] Existing tests, scoped source review and source integrity checked.
- [x] Personal concept stays separate; original Home/Life runtime and approved art untouched.
- [x] Local preview only; no publication.

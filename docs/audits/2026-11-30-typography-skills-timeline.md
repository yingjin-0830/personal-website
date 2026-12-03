# Local typography, Skills and Experience validation

Base: c910956abadc65ea35cefea1139d25231f62b006. Branch: codex/site-type-skills-timeline. Local-only implementation; no push, merge or publication.

## Automated checks

- Existing baseline: 88 tests passed.
- New rendered-output checks cover semantic, chronological, bilingual career entries with company headings/current context and the retained source metrics/qualifiers; capability groups retain bilingual headings, tools and evidence links without ordinals.
- Final command: `node --test prototype/tests/*.test.cjs` (90 tests). Run with the bundled Node executable. `git diff --check` is also required before handoff.
- No new dependencies or changed source claims. Home JS/CSS/arc-model, Life content/renderers, all assets, resume and frozen initial audit have no diff against the base.

## Browser evidence

Actual local website at http://127.0.0.1:4188/ in the in-app browser. Captures are kept in the current chat's `site-implementation-qa` directory, separate from the immutable initial audit.

- 1440 × 900 English/dark: Skills, complete Experience, Home and Life overview. Also English/light Skills.
- 1024 × 768 Chinese/light: Skills and Experience, including a 180px date column for the long Deloitte range. English/dark: Projects, Education and the sales-tracking case.
- 390 × 844 English/dark: Skills, complete Experience, Home and Coffee & Drinks; also Chinese/light Experience. No horizontal document overflow on the checked views.
- Home has eight continuous sectors and eight pop-out figure pairs. Both phone and desktop retain the reviewed bowl and people; the SVG name still computes to Montserrat.
- Life contains all six original characters and all seven source-backed drink titles. Reading text and Music titles compute to Source Sans 3; Music titles are 600.
- Role details open, compute to Source Sans 3/600 for their title, close and return focus to the initiating Sunlight button.
- Legacy `#professional/kuaishou` focuses the company h2. The case loads six real sample rows and its controls compute to the shared reading font.
- Final Chinese Deloitte date is one line in the 180px date column (166.10px label width, 32.30px label height). Final browser error log is empty.

## Limits

Browser viewport simulation, not physical-device or Safari testing. No new Lighthouse or complete WCAG/screen-reader certification. Static review found the new category/date text palette pairs at least 4.5:1; this does not certify every material artwork or third-party player.

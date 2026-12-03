# Personal object focus — local validation

Branch: codex/site-type-skills-timeline, continuing the approved local typography/Skills/Experience work. No commit, merge, push or publication was performed for this iteration. The original baseline audit, asset library, content data, Travel artwork and resume bytes are unchanged.

## Automated verification

Native command: `node --test prototype/tests/*.test.cjs` using the bundled Node runtime. Final suite: **101 tests, zero failures**. New coverage verifies all six original bilingual chapter stories remain in native disclosures; object-flight interruption, reset/reuse, navigation dismissal, native close-event reuse, reduced-motion completion, square-cropped rectangular photos and latest-only menu image decoding. The initial eight new checks and subsequent three regression checks were each observed failing before implementation/fixes. `git diff --check` and syntax checks are required at handoff.

## Browser checks

Actual local source in the in-app browser at http://127.0.0.1:4188/. Evidence is in the current chat's `personal-implementation-qa` directory.

- Widths 1440, 1024, 390 and 320: six continuous chapters, no document horizontal overflow, no chapter-title overflow. Optional stories follow their objects on phones. At 390 × 844, the first receipt begins about 567px down the initial page, within the first viewport; the original figure remains visible above it.
- Six original figures decode at 1440: Coffee 290 × 435, Photography 240 × 360, Travel 270 × 405, Cooking 240 × 360, Music 220 × 330 and Wellness 210 × 210. Desktop object/copy widths are approximately 887/265px, with a 48px column gap.
- 1024 × 768 English/light and Chinese/light: original kitchen photo, title, selected button and detail target remain synchronized after successive menu choices and language switching. Source original photos and attribution remain unchanged.
- 390 × 844 Chinese/dark: wooden frame, eleven destinations and the exploring state fit; smallest magnet target measures about 78px. English/light initial Life entry and its receipt/character composition also checked.
- 1024 × 600: a Travel detail stays within the short viewport (about 538px tall), with a 44 × 44px Close target. Native scrolling and Escape remain available.
- Tiramisu details still load the actual `p12-edited.webp` photo. The source receipt cutout is restored on Escape and focus returns to its initiating ticket; no flight image remains.
- The user's rectangular magnet-board photograph still opens its actual `assets/magnet-board.jpeg`, with a crop-aware opening path and original note.
- A browser reproduction demonstrated the previous bug: a Photography modal survived a hash move to Travel. After the fix, the same intra-Life transition closes the old dialog, clears its flight and restores its source.
- Opening and closing Work's Sunlight detail returns focus to its role button; Resume retains preview, Open PDF, Download and Close. Home still has eight tiles/eight pop-out figures and What I explore.
- The page introduction and chapter disclosures expose all original text on activation; none is removed to achieve the smaller text footprint.

## Review decisions

One independent source review identified two important modal orchestration cases; both have fixes and regression coverage. The rectangular-photo crop finding is also fixed. The suggested restoration of the source during an open modal was ruled an intentional design state: the reviewed interaction picks the object up, and dismissal places it back. The complete source style is restored on close, cancellation or navigation. Shared title scaling was adjusted after a real Photography overflow measurement.

## Other-page motion recommendations

These are recommendations, not implemented changes to Work:

1. Work overview introduction: replace the long character-by-character reveal with one short entrance so professional information is available immediately. Keep the homepage greeting's approved personality.
2. Projects case: preserve the selected gallery/layout and add short chart transitions when project/status/view selections change. Current chart content is replaced on selection; displayed sample values must stay exact.
3. Experience: connect detail opening/closing more clearly to the selected role, while retaining focus and reading position. Do not animate metrics as counters.
4. Skills: focus feedback on actual evidence links and native toolset disclosure. Static keywords should not imply an action.
5. Education: prioritize stable reading and consistent link feedback; it does not need a larger animated scene.

## Limits

Browser viewport simulation, not physical-phone/MacBook or Safari verification. Reduced-motion lifecycle behavior was tested through controlled preference tests; the actual operating-system preference was not separately toggled in the browser. Music's real-playback implementation and source remain preserved; no new claim of live audio/provider verification is made. No Lighthouse score, complete screen-reader audit or measured animation frame-rate/performance claim is made.

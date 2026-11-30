# Life objects / Music revision — design QA

Date: 2026-11-26. Scope: responsive integration of the approved object chapters, with the later confirmed frameless Music direction. Local review only; not publication approval.

## Comparison evidence

Source visual truth: `/Users/jinying/.codex/generated_images/01a21572-1515-7fc0-a303-81f79ad7f232/exec-a0f5631a-a50a-47d4-b6b5-2a06675ba088.png`.

Implementation URL: `http://127.0.0.1:4177/#life/music`.

Screenshot directory: `/Users/jinying/.codex/visualizations/2026/11/26/01a21572-1515-7fc0-a303-81f79ad7f232/life-qa/`.

- Full-view evidence: `music-final-reference-viewport.jpg`, opened together with the source in one comparison input after the sleeve/figure correction.
- Focused evidence: `music-final-focus.jpg`, opened together with the source in one comparison input to inspect column alignment, serif hierarchy, opacity, wrapping, icons and controls. This is a browser capture of the playlist region at the 1440px viewport; its document clip includes the current scroll offset.
- Supporting captures: `music-final-desktop.jpg` (1440×900), `music-final-mobile.jpg` (390×844), `music-final-1024.jpg` (1024×768). All three files were reopened and visually checked.

Normalization: source PNG is 1487×1058 px; the full comparison JPEG is 1487×1058 px at a 1487×1058 CSS viewport, 1 screenshot pixel per CSS pixel. No device frame, image stretching or resampling. Compare expanded, dark-theme Music with the first row selected. The standalone concept has its own header and generous hero canvas; the integration retains the site's mandated 1200px frame, shared heading tokens and continuous Life page. The existing adjacent section and shared chrome are intentional integration context, not a pixel-identical recreation of the standalone mock. Focused capture is 420×570 px at native CSS density.

## Findings and iteration history

- [P2, fixed] The first embedded Spotify playlist formed a conspicuous rectangle and could not provide the approved title font/opacity/alignment. Replaced its presentation with a frameless native list and fixed number/title columns. The official single-track player remains available in a disclosure. Post-fix: full and focused evidence above; all title left edges measured equal (946.8984px at 1440px, 52px at 390px).
- [P2, fixed] Initial custom implementation had an undersized figure and a plain, flat sleeve. Generated the separate textured printed sleeve from the approved image, preserved the original character asset, and corrected the stage/figure proportions. Post-fix: the full reference-size comparison shows the paper texture, terracotta arc motif, visible disc and character beside it. The sleeve remains smaller than the standalone reference, as requested.
- [P2, fixed] Initial light-mode secondary track text at opacity .62 computed below AA for small text (4.20:1). Light mode now uses .66 (4.73:1). Inactive titles remain .72 (5.68:1), and the selected accent is 4.54:1 on the light surface. These are token/compositing calculations, not a Lighthouse audit.
- [P2, fixed] Reviewed pin/hover focus logic initially closed the drawer on its first deliberate activation. Pin intent now toggles independently. First click, Enter and Escape were browser checked.
- [P2, fixed] The initial native player could play before synchronization existed; it is now created only through the API with listeners attached. Browser checked native-first Play and custom selection. Both update the selected track and record.
- [P2, fixed] A new track's loading update could clear the stale-event guard. The single-track state now rejects unrelated track events throughout; the expanded regression was observed failing before the fix and passing afterward.
- [P2, fixed] Rotating square image bounds could enlarge a narrow page despite transparent corners. The disc now rotates within a fixed clipping pocket; the separate character remains unclipped. Browser measured document width 390px during rotation near 45°, and 320px at the narrow breakpoint.
- Earlier Life review fixes remain intact: actual receipt scroll-boundary measurement, drag release/click suppression lifecycle, and readable film captions in both themes.

No remaining actionable P0/P1/P2 finding in this integration pass.

## Required fidelity surfaces

1. **Fonts/typography:** Montserrat remains the shared hierarchy. Playlist titles use a scoped, self-hosted Instrument Serif, matching the requested serif distinction; artist and number text retain Montserrat. Font loading was verified. Wrapped titles use the same left edge as single-line titles and artists. Instrument Serif is narrower than the conceptual serif; this is a residual P3 styling option, not an exact font-match claim.
2. **Spacing/layout:** Text/record/list share the site frame at desktop widths. At 1024px the copy moves above the two objects, and phones stack copy, sleeve and list. Native page scrolling remains available in short windows. No horizontal document overflow at 1440/1024/390/320px. Existing Life chapter alternation and shared edges are retained.
3. **Colors/tokens:** Playlist has no panel fill or border, uses the page surface and existing accent, and distinguishes selected from inactive text through tokenized opacity. Material paper/film colors remain in tokens. Light secondary contrast was corrected as above.
4. **Image quality/assets:** Real generated sleeve, vinyl and book raster assets replace material stand-ins. The original Music character and immutable approved scene pairs are retained. New sources, hashes, native dimensions, alpha encoding and licenses are recorded. Sleeve WebP retains exact alpha on its native 1254px canvas; small UI icons come from licensed Phosphor assets.
5. **Copy/content:** Seven actual playlist entries were verified from the supplied Spotify collection. Song title/artist spelling is preserved. Generated imagery is labelled as sample material. Wellness reflects the user's stated interests and future possibility, without asserting a nutritionist credential. English/Chinese controls and detail text are present.

## Interaction and verification evidence

In-app browser checks included first/custom/native playback, selection of tracks 6 and 7, disabled last-track Next, playback-driven rotation, pause at a stable transform, resume, scroll region (scrollTop 0→261 while pageY remained 2976), keyboard activation/Escape, 390px independent list scrolling, light/Chinese content, modal focus restoration, menus, receipts, magnets, aliases, homepage's eight links and Resume preview controls.

50 Node tests passed; active stylesheet URL graph and all 11 new asset source/serving hashes passed; `git diff --check` passed. No console warnings/errors were captured in the checked local session. Reviewer's second pass found no remaining important issues.

Reduced motion was reviewed in source (including explicit no-spin/no-transition rules), not emulated in this browser. Physical devices, Safari and Lighthouse were not tested; no score is claimed. Spotify exposed Preview in this environment, so full-song playback is not guaranteed. The displayed track list is a verified snapshot, not an automatic collection sync.

## Implementation checklist

- [x] Native controls and custom playlist operate together.
- [x] Correct sleeve, character, list alignment and selected/inactive states.
- [x] Responsive, bilingual and light/dark checks; narrow and short windows.
- [x] Important review findings fixed and regressions checked.
- [x] Sources and rendered evidence compared after fixes.
- [x] Keep local server running for user review; leave deployment unchanged.

## Follow-up polish

- [P3] If requested after visual review, try a wider serif closer to the concept's typeface. Keep the current fixed alignment and contrast values.
- Physical-device/Safari checks and a measured Lighthouse audit remain separate future verification work.

final result: passed

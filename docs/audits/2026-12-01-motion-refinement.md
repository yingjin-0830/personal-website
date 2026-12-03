# Compact details and Work motion — local validation

Continued the approved uncommitted work on codex/site-type-skills-timeline. No commit, merge, push or publication. The broader Work overview layout is a separate ignored study awaiting visual selection; production overview received only the approved complete-text entrance.

## Implemented behavior

- Life, Photography and Travel details use one small reversible native dialog effect. Closing reverses the same animation, including during opening. Source artwork and full detail photographs stay intact; no clone flight or source hiding remains. Life/place cards have a 760px maximum width, Experience 820px, Resume retains 960px, with shared 16px corners and a sticky 44px Close target.
- Work's introduction is complete immediately with a short entrance. Home's greeting and illustrated bowl remain.
- Existing dashboard marks animate from their current painted geometry to the real next width/height. Numbers and selected states update immediately. Measurements are batched before animation writes, repeated input cancels old effects, unchanged cumulative curves do not replay, and initial/reduced-motion rendering uses final geometry.
- Experience opens from the selected role's direction, retaining native Escape, focus return and reading position. Skills evidence links and native Tools disclosure have concise feedback; keyword labels remain static.
- Reduced motion skips effects or finishes an in-flight effect. Unsupported animation APIs leave static final content.

## Automated evidence

Bundled Node command: `node --test prototype/tests/*.test.cjs`. Final result: **109 tests passed, zero failures**. Covers reversible current-time continuity, repeated close, route/reset/native-close reuse, source/photo preservation, reduced motion, chart interruption and disposal, all geometry reads preceding effect writes, unchanged curves and native Tools toggles. Relevant regressions were observed failing before their fixes.

Twelve affected/study ES modules passed syntax checks. `git diff --check` passed. Final test output: `/private/tmp/motion-refinement-final-tests.log`.

## Browser evidence

Actual source served at http://127.0.0.1:4188/ in the ChatGPT in-app browser. Verified each relevant tab's actual innerWidth/innerHeight rather than relying on requested viewport dimensions. Screenshots are in the current chat's `motion-refinement` visualization directory.

- 1440 × 900 English/light: Tiramisu detail measures **760 × 553px**, with 16px corners and the actual `p12-edited.webp` photo. Restoring image height:auto removed excess allocated height; source artwork was not replaced. Experience measures 820px wide. Escape returns focus to Role details.
- 1024 × 768: Photography card fits at 760px wide, about 493px high, with no document horizontal overflow. The separate overview study's 300px illustration pair shares exactly matching bounds.
- 1024 × 600: Travel card is about 447px high, Close measures 44 × 44px. Opening then immediately pressing Escape closes cleanly, leaves the source visible and returns focus to its receipt.
- 390 × 600 Chinese/dark: Tiramisu detail fits at about 352 × 568px with 16px corners. Content scrolls inside the card while Close stays at the top and measures 44 × 44px. Closing and opening a different Travel detail resets internal scroll to zero. No document horizontal overflow. Resume still exposes preview, Open PDF, Download and Close.
- Desktop dashboard: illustrative portfolio remains 983 units / 633 signed / $678.4M. Selecting The Alder gives 65 / 122 and $62.6M, with 117 unique chart-motion keys for 117 marks. Successive Value, Closed and Units choices preserve the current selected control/focus and show the filtered 56 / 56 and $53.6M.
- 390 × 844 dashboard: selecting Sycamore Yards and Value shows 176 / 313, $159M and 162 chart marks without document horizontal overflow.
- Skills Tools disclosure opens with click and closes with keyboard Space; the evidence link reaches Experience. Work's introduction contains complete text and zero main-content typewriter targets.
- Home retains eight arc tiles and all sixteen approved full/cut image references, with What I explore and all eight chapter links. Travel retains eleven destinations and the exploring state. Original asset files, résumé and sourced content were not edited.
- Separate study: checked 1440/1024/390/320 widths. The original analytics full/cut pair has identical bounds, links fit without document horizontal overflow, English/Chinese and light/dark controls work, and the layout selector switches between the proposal and existing overview. Preview: `/qa/work-overview-refinement/`. Its layout is not applied to production.
- No warning/error entries were captured for the final inspected browser tab. This is not a complete production console or network audit.

## Independent review and limits

One independent source review identified retained modal scroll, phone sizing specificity, an old animation fallback and interleaved geometry reads/writes. All were addressed. The browser then exposed unnecessary image height, also corrected and rechecked.

Browser viewport simulation only. Physical phone/MacBook verification and Safari verification were not performed. Reduced-motion behavior has controlled lifecycle test coverage; the OS preference was not toggled in this browser. No Lighthouse run, measured animation frame rate, complete assistive-technology audit or new real-audio/provider verification is claimed.

## Follow-up: selected soft-scene overview study

Ying liked the overview composition but found its rectangular illustration abrupt, then selected “保留一点场景、弱化边界”. Updated the local throwaway study at `/qa/work-overview-refinement/soft-scene.html`; the production overview layout remains unchanged. Original scene/cut artwork bytes are unchanged. The full scene alone receives an opacity mask, while the registered figure layer remains at opacity 1 with no filter. Shared tokens own all study choices; the former study token override file is no longer imported.

- 1440 × 900 light/English: both images have identical 320 × 480px bounds. Background opacity is .62 with transparent outer edges; the figure remains clear. Its feet visually align with the lower entry text. Saved and inspected `overview-soft-scene-desktop.jpg`.
- 1024 × 600: the illustration pair shares 280px width and the page has no document horizontal overflow. The background's dark-mode opacity was subsequently reduced from .62 to .38, confirmed in the phone check.
- 390 × 844 dark/Chinese: registered images measure 260 × 390px; background opacity .38, figure opacity 1, selector height 44px, no document horizontal overflow. Saved and inspected `overview-soft-scene-phone-zh-dark.jpg`.
- 320 × 568: both images remain 260 × 390px within the page, entry columns measure 128px, with no document horizontal overflow.
- The native selector switches between softened scene, former rectangular scene and current layout. Language/mode controls work, all four entry destinations remain the real Work routes, and no warnings/errors were captured in the inspected tab. The preview adds no animation.

These are browser simulations, not physical-device or Safari verification. No Lighthouse run. No new tests are needed for this reversible visual study; the earlier 109-test result above applies to the preceding implementation. Final study-module syntax and diff-whitespace checks are recorded separately at handoff. No publication.

# Motion Refinement Implementation Plan

> Execute inline with superpowers:executing-plans; request one independent final review.

**Goal:** Deliver compact continuous detail motion and the four approved Work interaction refinements; prepare a separate overview visual study.

**Architecture:** Replace the clone flight with one native reversible dialog animation. Add a small keyed chart-size controller around the existing dashboard rerender and native disclosure feedback in Work. Keep the buildless stack, existing data, navigation and source art.

**Spec:** ../specs/2026-12-01-motion-refinement-design.md

## Global constraints / review focus

- Local only. Preserve all current uncommitted approved work, main/deployment branches, frozen audit, source copy, assets, Resume and Home's bowl.
- Tokens own style and timing. No dependencies or invented metrics, images or credentials.
- Closing during opening reverses continuously; route/reuse cleanup cannot close a newer dialog. Reduced motion uses final content.
- Chart values and focus remain current during repeated filters; disposal cancels old effects. No count-up animation.
- Native summary, touch targets, keyboard access, long bilingual text and phone/short-window fit remain intact.

### Task 1 — Compact reversible details

**Files:** detail-motion.js, dialog.css, tokens.css, editorial.js, object-feedback.test.cjs.
- [x] Update lifecycle coverage for one reversible card effect and unchanged source artwork; observe the old implementation fail.
- [x] Implement native reversal, compact rounded card roles and sticky Close. Extend it to Experience details while retaining Resume behavior.
- [x] Run focused tests and inspect actual card sizing/open-close continuity.

### Task 2 — Work feedback

**Files:** work-dashboard.js, work-dashboard.mjs, work-progress.mjs, new chart-motion.js, work-interactions.js, work.css, base.css, editorial.js, focused tests.
- [x] Add interruption/reduced-motion/disposal coverage for chart sizing and Tools disclosure, then implement.
- [x] Remove Work's character-by-character introduction; add real-link and native-disclosure feedback.
- [x] Run full tests; check actual filters, current values, focus, chapter routing and callbacks.

### Task 3 — Overview study and handoff

**Files:** ignored prototype/qa/work-overview-refinement/, cache entries, DESIGN_SYSTEM.md and a separate validation note.
- [x] Prepare and inspect a real-asset overview study without changing the production overview layout.
- [x] Check 1440/1024/390 and relevant short/narrow windows; capture actual updated details and Work interactions.
- [x] Request independent review, resolve material findings, run final checks and return both the implemented preview and separate overview choice. No publishing.

## Ledger

- Approval: Ying's explicit instruction authorizes the detail correction and four Work motion items. No repeated execution-method confirmation is needed.
- Scope: the broader overview visual complaint gets a concrete separate preview; production layout awaits visual selection.
- Root-cause evidence: real receipt uses p12-cutout.webp while the modal shows p12-edited.webp; existing flight crossfades them at the end. Dialog measured 960px wide with zero corner radius. Return code constructs a fresh full-size flight instead of reversing current progress.
- Independent review: addressed retained modal scroll, phone-specific sizing precedence, the old fallback entrance and interleaved chart measurement/effect writes. Added regression coverage for batched geometry reads and unchanged cumulative curves.
- Browser follow-up: an image height attribute retained excess vertical space after the width was reduced. Restoring CSS height:auto reduced the actual desktop Tiramisu detail from about 770px to 553px high without changing its photo.
- Final verification: 109 tests pass, 12 modules pass syntax checks, git diff --check is clean. Browser viewport checks cover 1440/1024/390, 1024×600 and the separate study at 320px. See docs/audits/2026-12-01-motion-refinement.md for evidence and limits.
- Delivery: both localhost previews remain available; no commit, merge, push or publication. The overview study still requires Ying's selection before integration.

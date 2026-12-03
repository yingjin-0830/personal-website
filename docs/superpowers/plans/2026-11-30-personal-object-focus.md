# Personal Object Focus Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans inline, then request one independent review. Steps use checkbox syntax.

**Goal:** Apply Ying's reviewed object-led Personal composition and meaningful interaction transitions locally.

**Architecture:** Keep Life's continuous semantic renderer and native details. Add small cancellable ES-module controllers for image movement and menu-image reveal; integrate with the existing dialog lifecycle. Tokens remain the sole interface style source.

**Tech Stack:** Buildless HTML/CSS/ES modules, native Node tests, in-app browser.

**Spec:** ../specs/2026-11-30-personal-object-focus-design.md

## Global Constraints

- Local only, no publishing; preserve main/deployment branches and frozen baseline audit.
- Preserve the original people, images, hashes, source wording/localization, menu selection, Travel destinations, playback and route aliases.
- Keep six continuous chapters, real disclosures, keyboard/touch controls and reduced-motion final states.
- Use prototype/tokens.css for interface colors, font decisions, spacing and motion; no new dependencies.

## Review Focus

- Fast open/close or route/language change cannot strand a hidden source image or close a newer detail.
- Reduced motion and failed image loading always expose readable final content.
- Out-of-order dish decodes cannot animate stale content; initial restoration remains immediate.
- Long bilingual titles and original figures must fit at 1440/1024/390 and narrow/short viewports.
- Resume and Work details retain their existing behavior; source photos remain available in Life details.

### Task 1: Life composition and source-preserving disclosures

**Files:** prototype/components/life.js, prototype/components/life.css, prototype/tokens.css, prototype/tests/life-objects.test.cjs.

**Interfaces:** renderLife(language,current) keeps six chapters, original lead text and full descriptions; the latter use native details. renderLifeDetail retains original photos and adds an explicit motion target.

- [x] Add a rendered semantic check that all six bilingual chapter descriptions remain reachable in disclosures; verify the expected failure.
- [x] Apply the reviewed proportions, compact introduction rhythm and original figure preservation with shared tokens.
- [x] Run relevant content tests and inspect the actual layout.

### Task 2: Cancellable object and image transitions

**Files:** new prototype/components/detail-motion.js and image-reveal.js; prototype/editorial.js; prototype/components/life-interactions.js; prototype/components/dialog.css; focused lifecycle tests.

**Interfaces:** createDetailMotion(dialog) provides open(trigger,hero), close(callback), reset(), navigate(), closed() and destroy(). navigate dismisses on every real route/anchor transition; closed ignores stale native close events after reuse. createImageReveal(image) provides reveal() and destroy(). Existing dialog content/focus handling and mountLife cleanup stay authoritative.

- [x] Write lifecycle tests for interrupted close, reset/reuse, reduced motion and out-of-order image decodes; watch them fail for the missing controllers.
- [x] Implement and integrate movement only for Life objects/places; keep Work/Resume behavior. Add latest-selection image reveal and cleanup.
- [x] Run focused tests and the complete suite. Exercise native dialog close/Escape, source restoration, menu changes and route/language changes in the browser.

### Task 3: Review and local preview

**Files:** prototype/editorial.css, prototype/index.html, DESIGN_SYSTEM.md, docs/audits/2026-11-30-personal-object-focus.md.

- [x] Update cache identifiers and the current design contract.
- [x] Check 1440/1024/390 and short/narrow views, dark/light, English/Chinese and ordinary navigation; save actual screenshots.
- [x] Request independent review, resolve material findings and record verification and its limits. Return the local preview plus other-page motion recommendations.

## Execution ledger

- Ruling: continue the existing isolated worktree rather than branching again from the historical tag; otherwise later approved content and the current uncommitted work would be lost. No integration or publication is authorized.
- Ruling: retain LIFE and its original opening copy while compacting the header. The throwaway study used a smaller preview heading; its toolbar is not product navigation.
- Approval: Ying's explicit instruction approves the reviewed local implementation. Execute inline without a second workflow approval.
- Task 1: complete. The native-story test failed for the missing disclosure, then passed with original bilingual paragraphs retained. Compact phone stories follow objects, and the original opening line exposes its supplementary copy.
- Task 2: complete. Seven initial controller tests failed for missing controllers and passed after implementation. Independent review identified route-anchor dismissal and stale queued native close events; three further regression tests failed before their fixes, including the rectangular cover-crop case. Full suite: 101 tests.
- Review: independent read-only review of modules, integration and plan; its two important lifecycle findings are corrected. Browser reproduction confirmed the old intra-Life modal leak and its repair.
- Ruling: the selected source remains visually absent only while its matching modal is open, matching the reviewed picked-up-object interaction. This is an intentional selected state, with restoration on dismissal, not a leaked image style. The cost is a visible temporary gap through the backdrop; it can be assessed in the current preview.
- Ruling: keep the rectangular photo's original crop during movement rather than defer a visible jump on Ying's own photograph. The dedicated cover branch has a regression check; its cost is animating one fixed image's box in addition to the usual transform.
- Ruling: all desktop Life titles use the same smaller responsive role after the Photography fit check; phone titles retain the shared chapter size. The cost is a deliberately quieter desktop chapter heading, consistent with the approved object focus.
- Task 3: complete. Four-width checks show no document/title overflow; all six desktop source figures load at their original dimensions. Browser evidence and limits are recorded in the companion audit. No publishing or integration was performed.

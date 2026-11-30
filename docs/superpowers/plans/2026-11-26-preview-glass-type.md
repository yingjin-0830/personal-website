# Preview, Glass Navigation and Type Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Fix Projects-preview presentation and apply the approved selected-navigation and text-role system.

**Architecture:** Keep existing routes/renderers. Add a static result-figure renderer with a tiny sourced rollup asset; add a navigation controller that captures the old selected geometry before a route rerender and animates the new highlight. Extend the pure dashboard model for source-date progress; style existing components with shared semantic tokens.

**Tech Stack:** Buildless HTML/CSS/ES modules, built-in Web Animations, Node tests, existing local Python server.

**Spec:** `docs/superpowers/specs/2026-11-26-preview-glass-type-design.md`

## Global Constraints

- All UI font/color/spacing/motion tokens live in `prototype/tokens.css`.
- Preserve Home arc, approved artwork, Travel, Music, résumé, themes/languages and hash aliases.
- Local preview only; no commit/merge/push/publication.
- Responsive desktop and phone, keyboard/touch, reduced motion and safe disposal.

## Review Focus

- Preview contains no interactive dashboard controls, remains readable and has a single working case link.
- Highlight survives route reconstruction and moves correctly after resize, Back and Chinese switching; narrow navigation scroll never moves the document unexpectedly.
- Metadata styles win their intended cascade; same-level labels remain same size across sections.
- Monthly/cumulative figures derive from the contract-date field, including empty matches and consistent count/value units.
- Complete screenshot captures preserve intrinsic ratio and expose full labels/axes in both viewport modes.

### Task 1: Static result preview
**Files:** create `components/work-preview.mjs`, sourced `assets/work-sample/preview-data.mjs`, preparation script; modify `work-case.mjs`, `work.css`, tests.
**Interfaces:** `renderWorkPreview(lang)` returns a noninteractive figure linking the case; output includes only sourced metrics and three grouped status categories.
- [x] Write/run failing tests for no nested controls/loading and correct sourced totals/case link.
- [x] Implement source rollup preparation and semantic static figure.
- [x] Verify focused tests pass.

### Task 2: Liquid selection and semantic typography
**Files:** `work-navigation.mjs`, new `work-navigation.js`, `work-interactions.js`, `editorial.js`, `tokens.css`, existing CSS/content renderers, focused tests.
**Interfaces:** `captureWorkNavigation(root)` returns selected geometry; `mountWorkNavigation(root, previous)` returns disposal. `mountWork` keeps its dashboard snapshot contract while mounting navigation.
- [x] Write/run failing tests for one current real link and indicator geometry independent of viewport translation.
- [x] Implement capsule/highlight lifecycle, scroll containment and reduced motion.
- [x] Apply text-role tokens and correct cascade/Photography and related visible layout inconsistencies.
- [x] Run focused tests and whole suite.

### Task 3: Correct source views and case presentation
**Files:** dashboard model/render/controller/styles/tests, source-data preparation/provenance and original-view screenshot descriptors.
**Interfaces:** `projectProgress` returns monthly and cumulative signed counts/value from source dates; existing floor/unit details remain accessible.
- [x] Add/run failing hand-derived progress/filter tests.
- [x] Preserve original contract/closing dates in prepared JSON; implement monthly/cumulative presentation and month inspection.
- [x] Capture complete source views from the public demo and keep old assets immutable.
- [x] Verify models, source hashes, image dimensions and whole suite.

### Task 4: Verify, review and hand off
**Files:** design contract, implementation notes, root design-qa.md and ignored screenshots/ledger.
- [x] Version changed runtime entry points and update docs.
- [x] Browser-check widths/themes/languages, navigation, image/figure proportions, text-role computed styles, state/focus and console.
- [x] Request one fresh final review; fix important findings with regression evidence.
- [x] Run full tests and diff check, keep local preview open and return current screenshots; preserve working tree.

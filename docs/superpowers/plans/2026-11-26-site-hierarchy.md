# Site Hierarchy Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Apply Ying's approved spatial hierarchy to the entire portfolio and complete the focused Work section/case structure.

**Architecture:** Retain buildless HTML, ES modules and existing components. Add a pure source-backed dashboard model and a small native workspace renderer/controller. Shared semantic tokens coordinate component spacing and type; Work routes own separate content and reading positions.

**Tech Stack:** HTML, CSS tokens, browser ES modules, Node built-in tests, existing Python local preview server.

**Spec:** `docs/superpowers/specs/2026-11-26-site-hierarchy-design.md`

## Global Constraints

- Keep Montserrat, the Music-only serif exception, approved arc and registered illustration pairs unchanged.
- All interface colors, font decisions, spacing and motion tokens belong in `prototype/tokens.css`.
- Buildless `prototype/` ES modules, no heavy libraries.
- Both languages and themes; 1440 / 1024 / 390 px and short laptop; accessible keyboard and touch operation.
- No merge, push or publication. Retain prior uncommitted changes; no broad staging/commit of mixed work.

## Review Focus

- Direct and historic section URLs show the intended content and focus without a full long Work page.
- Back navigation restores section reading position; language/theme changes keep context.
- Project and status filters recompute both counts and value from the same source rows, including an empty combination.
- Single-project mode and project selection stay coherent, without an invisible selected filter.
- Mobile chart labels, school logos, Life characters and dialog content remain readable and unclipped in both themes.

### Task 1: Focused Work navigation

**Files:** `prototype/components/routes.mjs`, `work.js`, `editorial.js`, `prototype/tests/work.test.cjs`, `arc.test.cjs`.
**Interfaces:** `parseRoute` adds `section` for focused Work views; `renderWork(language, heading, section)` renders only the requested section; shared `renderWorkNavigation(language,current)` is reusable by the case.
- [x] Write failing tests for four distinct route keys, legacy destinations and section isolation; update superseded whole-page assertions.
- [x] Run focused tests; expect failures for section routes/isolation.
- [x] Implement focused views, overview entries, current navigation, focus and per-route scroll memory; remove decorative arrows.
- [x] Run route and Work tests; expect pass.

### Task 2: Source-backed native case workspace

**Files:** create `prototype/components/work-dashboard-model.mjs`, `work-dashboard.mjs`, `work-dashboard.js`, `prototype/tests/work-dashboard.test.cjs`; modify `work-case.mjs`, `work-interactions.js`; add sourced sample data/provenance under `assets/work-sample/`.
**Interfaces:** pure `summarizeUnits(projects, {project,status,measure})`; `renderDashboard(lang, options)` produces controls and chart; `mountDashboard(root,lang)` returns disposal. Case and project preview reuse this component, not remote iframe styling.
- [x] Write failing tests for source row totals, signed definition, Units/Value, status/project filters and empty combination.
- [x] Run tests; expect missing model behavior.
- [x] Verify fetched CSV Git hashes, derive compact source JSON, add provenance; implement pure aggregation and native control/render behavior.
- [x] Recompose the case to selected intro/summary/chart groups; put supporting details in native disclosures and retain Full view/GitHub.
- [x] Run dashboard and Work tests; expect pass.

### Task 3: Site-wide spatial hierarchy

**Files:** `tokens.css`, `base.css`, `components/work.css`, new `components/work-dashboard.css`, `life.css`, `dialog.css`, `chrome.css`, `editorial.css`.
**Interfaces:** shared semantic type/spacing tokens consumed by existing components. No new global override stylesheet.
- [x] Set page/section/item/body/support roles, group gaps and content measures in tokens.
- [x] Implement selected case geometry; rework Skills, Experience, Projects and Education grouping without routine rules. Strip logo background plates using original official transparent variants.
- [x] Coordinate Life introduction/chapter/lead/caption hierarchy, dialog grouping and footer whitespace; preserve physical object details and interaction geometry.
- [x] Run existing suite and inspect CSS token ownership; expect pass and no introduced literals.

### Task 4: Verification and review

**Files:** `DESIGN_SYSTEM.md`, `design-qa.md`, new implementation notes, ignored QA screenshots and ledger.
- [x] Update design contract and versioned asset entry points.
- [x] Run all Node tests and `git diff --check`; expect pass.
- [x] Inspect actual IAB at specified widths, themes and languages; test nav/Back/filter/keyboard/modal/Life interactions and console errors. Compare case against exact selected target.
- [x] Request one fresh code review of changed behavior, fix important findings with focused regression evidence.
- [x] Record verified limits and keep the local preview open; return clickable preview and one representative actual screenshot. No publication.

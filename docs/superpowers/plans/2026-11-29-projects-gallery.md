# Projects Gallery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans inline.

**Goal:** Faithfully implement the selected Clean Professional Projects gallery and deliver Personal exploration as preview only.
**Architecture:** Add a small pure gallery renderer consumed by work.js. Existing interaction delegation/case/preview remain. Reuse token-driven work.css and add a scoped reading font. Four raster assets generated independently with provenance.
**Tech Stack:** Buildless ES modules/CSS, official font and Image Gen assets, existing Node tests, in-app Chromium.
**Spec:** docs/superpowers/specs/2026-11-29-projects-gallery-design.md

## Global Constraints
- Existing isolated worktree and prior uncommitted work preserved; no commit/push/publication.
- Personal/Home runtime and registered art are untouched. Personal image preview is independent.
- No academic result/GitHub invention; preserve source data and6-project sample vs10+overall distinction.
- UI token decisions stay in tokens.css; no framework/library or new override stylesheet.

## Review Focus
- Every academic View project button opens the matching source record and matching bilingual descriptive title.
- Stretched card targets preserve44px keyboard/touch and never contain nested interactive elements.
- Featured case/GitHub/native sample remain real links; source figures are explicitly illustrative.
- Source Sans stays scoped to Projects content; English/Chinese narrow wrapping remains readable.
- Images retain intrinsic ratio, accurate method concepts and original source provenance; no remote font/image dependency.

### Task 1: Prepare assets and renderer
**Files:** new work-projects.mjs; work.js/work.css/tokens.css; editorial-content.js/i18n.js; asset/font provenance; targeted entry version references.
**Interfaces:** renderWorkProjects(language,experiences) -> gallery HTML; existing data-experience IDs and SAMPLE routes consumed unchanged.
- [x] Save task-start copies for a scoped final review; baseline existing suite88 passes.
- [x] Generate four raster method thumbnails; preserve native masters and encode640px WebP. Download/verify official Source Sans3 WOFF2/license.
- [x] Implement selected card hierarchy and bilingual source-backed names; retain all original methods/details/actions. No new tests that mirror this reversible presentation change; browser RED baseline and actual interaction checks complement existing suite.
- [x] Run existing suite/syntax and verify targeted cache graph plus immutable paths.

### Task 2: Verify and hand off
**Files:** current QA report, implementation/design contract notes, screenshots, independent Personal preview.
- [x] Compare source and live gallery together, including focused cards and phone. Check1440/1024/390/320 and short windows, both themes/languages, keyboard and all four detail controls.
- [x] One fresh scoped final code review; fix important findings once with meaningful reproductions. Record fidelity comparison and source/data integrity.
- [x] Save separate Personal concept without applying it, finish local notes and return both deliverables.

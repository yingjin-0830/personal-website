# Audit Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Implement the approved audit's functional and clarity improvements while preserving the accepted visual system.
**Architecture:** Keep the buildless component model. Repair playback state at its source using captured provider events; reuse Home tiles to render clear fallback navigation; update existing source-backed case and document/collection components.
**Tech Stack:** HTML/CSS/ES modules, official Spotify iframe API, Node tests, native browser.
**Spec:** docs/superpowers/specs/2026-11-27-audit-polish-design.md

## Global Constraints
- No changes to approved art, arc geometry, source data, résumé bytes or frozen audit.
- All interface tokens belong in tokens.css; preserve languages/themes/aliases/keyboard/touch/reduced motion.
- Keep iterations local and uncommitted; no merge/push/publication.
- Real personal content and academic outcomes remain the next phase.

## Review Focus
- Preview ending and malformed/stale/late player events must not leave a false playing state or start another song.
- Explicit pause and failed/retried player initialization settle consistently; disposal ignores late callbacks.
- Mobile Home labels are real links with touch targets, no duplicate hidden tab stops, and no artwork clipping at 320/390 or short landscape.
- Contribution and demo labels are visible together before sample numbers, using only source-supported claims.
- Collection Back/deep links and résumé open/download/close semantics survive EN/中文 and resize.

### Task 1: Playback diagnosis and state correction
**Files:** music.mjs, life-model.mjs or focused playback module, music-playback.test.cjs, ignored provider-event probe.
**Interfaces:** createMusicPlaybackState remains the owner of selected/playing/pending; extend only after capturing the real provider ending payload.
- [x] Capture raw owned iframe events in the QA probe and record the cause.
- [x] Add the matching failing regression, explicit-pause and invalid/stale-event boundaries; run RED.
- [x] Fix the provider/state boundary, initialization retry/disposal and concise preview messaging; run GREEN and full suite.

### Task 2: Clear Home entry and phone hierarchy
**Files:** home.js, home.css, tokens.css, arc.test.cjs.
**Interfaces:** HOME_TILES stays the source for all eight routes; renderHome gains real side links and visible phone chapter lists.
- [x] Add failing real-entry and bilingual fallback navigation tests.
- [x] Implement the flow-based phone layout and concise skill positioning, preserve SVG geometry/registered image pairs.
- [x] Verify test suite and laptop/phone screenshots, including 320px/short window.

### Task 3: Case clarity and reading actions
**Files:** work-preview.mjs, work-case.mjs, work.js/css, editorial.js, life.js, magnets.css, dialog.css, tokens.css, focused route/render tests.
**Interfaces:** existing routes and dashboard snapshot contract remain; Travel collection owns its h1 and no duplicated Life header; Resume adds a visible PDF link.
- [x] Add meaningful regressions for sample identification and collection heading/routing; run RED.
- [x] Front-load the personal contribution and sample label; add PDF/Resume actions, enlarge Close and consolidate collection header.
- [x] Verify GREEN and full suite; preserve original file/source hashes.

### Task 4: Verify and deliver
**Files:** design contract, implementation notes, design-qa.md and ignored evidence.
- [x] Version changed runtime graph and complete browser checks of actual preview end/pause/retry, both languages/themes and responsive boundaries.
- [x] Run one fresh focused final code review and fix important findings with reproducing regressions.
- [x] Run full tests, syntax/diff/source checks; save screenshots and return local preview, with no publication.

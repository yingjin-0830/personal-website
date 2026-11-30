# Visual Balance Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans inline.

**Goal:** Apply Ying's three approved visual refinements.
**Architecture:** Small edits to existing buildless renderers and token-driven CSS; preserve interactions and original assets.
**Tech Stack:** HTML/CSS, ES modules, native browser, existing Node tests.
**Spec:** docs/superpowers/specs/2026-11-28-visual-balance-design.md

## Global Constraints
- Existing isolated branch, all prior uncommitted edits preserved; no commit/push/publication.
- No art, content, route, playback behavior or phone Home caption changes.
- New UI sizing/spacing values live in tokens.css; local pinned licensed icon asset.

## Review Focus
- Desktop Home has no extra line; phone caption/navigation retain readable content.
- Shared footer has one real mailto link inside the icon group; bilingual accessible names, tooltip and 44px keyboard targets.
- Smaller Music figure neither covers the list nor steals the sleeve target, and its original aspect remains contained.
- Narrow/short screens retain natural scroll without overflow.
- Versioned runtime imports resolve and original assets remain unchanged.

### Task 1: Refine, verify and hand off
**Files:** prototype/home.js, components/home.css, site-chrome.js, chrome.css, music.css, tokens.css, pinned envelope icon/provenance, runtime version references, design contract and QA notes.
**Interfaces:** renderHome(language) retains mobile caption; renderFooter(language) retains original destinations/data-resume; Music CSS changes only character scale and position.
- [x] Preserve task-start copies for a scoped final diff; use the observed current screenshots as the visual failing baseline. No new automated tests for this reversible presentational change; run the existing suite.
- [x] Remove desktop SVG positioning node and unused style/token, unify footer icons and shrink Music through tokens; version touched runtime graph.
- [x] Inspect 1440/1024/390 plus short/narrow, EN/中文 and both modes; compare character scale and save current screenshots.
- [x] Run Node suite, syntax, diff and immutable-asset checks; one fresh scoped final review. Complete local notes and return preview.

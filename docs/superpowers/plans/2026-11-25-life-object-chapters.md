# Life Object Chapters Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Implement Ying’s approved object-based Life page and supplied Spotify playlist as a usable responsive local preview.
**Architecture:** Content/model module plus semantic Life renderer and lifecycle controller. Extend the existing dialog shell, preserve travel artwork, use native horizontal scroll and Spotify’s public Embed.
**Tech Stack:** HTML, token CSS, browser ES modules, node:test; no new runtime dependency.
**Spec:** docs/superpowers/specs/2026-11-25-life-object-chapters-design.md

## Global Constraints
- Keep `main`, publication branch, baseline tag and frozen audit unchanged.
- All colors/fonts/spacing/motion decisions belong to tokens.css; original art remains immutable.
- Keep six legacy/deep-link destinations, bilingual UI and reduced motion.
- Use sample imagery labels and user-confirmed biography; no invented personal achievements or qualifications.

## Review Focus
- Carousel overdrag, resize and last-item state must keep controls and counter coherent.
- Modal reuse, language switching and route disposal must not leave stale focus/listeners/player callbacks.
- Spotify load failure retains a playable external link; a load event alone never signals playback.
- Narrow screens, long Chinese labels and right-hand Photography title must fit.
- All existing magnets including exploring item keep the correct detail and focus return.

### Task 1: Content and object renderer
Files: components/life-content.mjs, components/life-model.mjs, components/life.js; tests/life-objects.test.cjs.
Interfaces: getLifeItem(kind,id,language), renderLifeDetail(kind,id,language), renderLife(language), playlistEmbedUrl(input), carouselState(metrics).
- [x] Add tests for correctly selected details, invalid detail, escaping, safe playlist URL and carousel bounds; observe missing behavior.
- [x] Implement six object compositions, factual bilingual content and generated sample assets.
- [x] Run new tests and baseline suite.

### Task 2: Interaction and presentation
Files: components/life-interactions.js, components/life.css, components/dialog.css, tokens.css, editorial.js, editorial.css, index.html.
Interfaces: mountLife(root,language) => dispose(); open existing dialog with rendered Life detail.
- [x] Implement native scrolling with explicit controls, dish selection, notebook sections, photo expansion and all magnet actions.
- [x] Integrate Spotify iframe API, real playback-event disc state and safe disposal. Revision: external-link fallback replaces an unsynchronized direct iframe; native controls attach listeners before exposure.
- [x] Build alternating desktop and single-column mobile layout with material assets and source characters.
- [x] Verify lifecycle and interaction in real browser plus automated model/render tests.

### Task 3: Verification and handoff
Files: design-qa.md, docs/implementation/life-object-chapters.md.
- [x] Compare reference and rendered viewport; repair layout/flow issues.
- [x] Verify 1440/1024/390 widths, narrow/short screen, English/Chinese, dark/light, dialogs, carousel, menu, Spotify and navigation. Reduced motion reviewed in code; browser emulation and physical devices remain untested.
- [x] Run full node suite and diff check; get one fresh whole-change review and address important findings.
- [x] Save screenshots, keep preview server open, report limitations and local preview link.

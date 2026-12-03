# Site typography, Skills and Experience Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply Ying's approved Skills and Experience previews and coordinate the site's type roles without changing the illustrated identity.

**Architecture:** Centralize the two-family display/reading system and new skill/date palettes in tokens.css. Adapt Work's existing renderer and component CSS; preserve the route/content modules and character artwork.

**Tech Stack:** Buildless HTML, CSS, ES modules, Node native test runner, in-app browser.

**Spec:** ../specs/2026-11-30-typography-skills-timeline-design.md

## Global Constraints

- Local preview only; preserve main/deployment branches, original assets and immutable frozen audit.
- Preserve all sourced copy, bilingual destinations, 10+ overall participation and six-project tracking scopes.
- Preserve exact Home SVG geometry, people and interaction, all Life people/objects, Travel, resume and playback.
- Palette/font/size/spacing decisions belong in tokens.css; no framework or dependencies.

## Review Focus

- Chinese and long English names must wrap without losing company/role hierarchy.
- Legacy Sunlight/real-estate/role deep links and role details must remain usable after semantic changes.
- Small-screen dates, content and evidence links must fit without large role containers.
- Tinted Skills surfaces and date labels need readable text in both themes.
- Global reading fonts must not change the Home art/geometry or remove Life/Projects interactions.

### Task 1: Approved Work structure and presentation

**Files:** prototype/components/work.js, prototype/components/work.css, prototype/tokens.css, prototype/tests/work.test.cjs.

**Interfaces:** renderWork(language, heading, section) retains its signature and content/deep-link destinations; capability cards have stable category names and timeline roles retain their IDs.

- [x] Add a rendered-output regression for unnumbered bilingual capabilities and an ordered role timeline with source-preserving company/role/current/metric context. Run it and confirm the expected failure.
- [x] Implement the minimal semantic/visual changes, preserving the full existing copy and toolset. Put all skill/date colors and timeline dimensions in tokens.css.
- [x] Run Work tests; review actual desktop and phone displays, links, details and role anchors.

### Task 2: Global typography and delivery

**Files:** prototype/tokens.css, prototype/base.css, prototype/components/{chrome,home,section-navigation,work-dashboard,music,life,dialog}.css as needed, prototype/index.html, prototype/editorial.css, prototype/editorial.js, DESIGN_SYSTEM.md.

**Interfaces:** existing --font-family alias preserves Home's display stack; --font-display and --font-reading define consistent semantic roles. Existing font files remain local and unchanged.

- [x] Apply display/reading stacks, coherent content weights/sizes, preload and cache version updates. Styling is verified visually rather than by tests that mirror CSS.
- [x] Run the full native test suite and git diff --check. Inspect Work, Home, Life, details and the case at 1440/1024/390 widths, English/Chinese and dark/light samples; repair observed issues.
- [x] Review the complete diff and preservation evidence. Update the design system and validation record, then hand off the verified local preview without pushing or publishing.

## Execution record

- Baseline: 88/88 tests passed at c910956. Both new rendered accessibility/content tests failed for the expected missing ordered timeline and capability h2 structure, then passed after implementation. A prior exact-HTML wording assertion was updated to inspect readable text because safe numeric emphasis adds strong tags without changing copy.
- Final native suite: 90 tests; see validation record for the final run. No CSS snapshot/mirror tests were added.
- Ruling: branch from the current published-source checkpoint rather than the older initial tag, to retain later user-approved Projects and real-photo work. The original tag/audit, main and deployment branch remain untouched.
- Ruling: the user's explicit instruction to implement the reviewed previews is execution approval. Continue inline and retain the local worktree for visual review; do not ask again for an execution method, merge or publish.
- Independent review checked source preservation, escaping, semantics, typography and contrast. Its dialog/Life content-weight findings were corrected to 600; explicit list roles retain semantics when visual list markers are removed.
- Browser checks confirmed a four-role transparent timeline, three color-coded unnumbered capability groups, intact detail focus return, the legacy Kuaishou h2 focus destination and six loaded sample dashboard rows. Original Home/Life/asset source remains unchanged.

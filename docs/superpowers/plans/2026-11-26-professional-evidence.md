# Professional Evidence Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans task-by-task. The user explicitly authorized execution in the current session; continue inline.

**Goal:** Align the four Professional cover entries with an evidence-led Work page and a usable Sunlight sample case.
**Architecture:** Keep the buildless ES modules. Share one immutable sample descriptor, extend the fragment route for one case, and mount a small lazy-demo lifecycle controller. Preserve the existing page/dialog/localization infrastructure.
**Tech Stack:** HTML, token CSS, browser ES modules, Node tests; no dependency.
**Spec:** docs/superpowers/specs/2026-11-26-professional-evidence-design.md

## Global Constraints
- Preserve the baseline, frozen audit, approved art source pairs, Personal, main and deployment branch.
- Interface font/color/spacing/motion tokens live in tokens.css.
- Four cover entries: Skills / Experience / Projects / Education, bilingual and matching section routes.
- Source claims retain qualifications; sample metrics remain illustrative. No invented results or original analytical charts.
- Native scrolling, keyboard/touch, reduced motion, dark/light and shared footer/Resume remain available.
- Local review only; no push/publication.

## Review Focus
- Case route must survive reload/back/forward and never leak into unrelated or malformed fragments.
- Every new home destination must have a real matching section and approved registered art.
- The same Sunlight case is reachable from Experience and Projects without duplicated case state.
- Demo load/retry/disposal must not leave a busy UI or a stale iframe after navigation/language changes.
- Long English/Chinese labels and screenshots must fit phone and short laptop windows.

### Task 1: Entries, route and sourced case
Files: prototype/home.js; components/routes.mjs, work-case.mjs; tests/arc.test.cjs, work.test.cjs; assets/work-sample/.
Interfaces: parseRoute(hash) adds project:'sales-tracking' only for the approved exact case route; routeKey distinguishes case from Work; renderWorkCase(language) returns semantic HTML; SAMPLE contains trusted demo/repository URLs.
- [ ] Add red tests for the four cover entries, exact/legacy case routing, bilingual case content, labelled sample figures and no iframe before activation.
- [ ] Reuse approved neutral full/cut art, import the repository's two screenshots with provenance, and implement the case renderer/route.
- [ ] Run targeted and full suite.

### Task 2: Work hierarchy and interactions
Files: components/work.js, work.css, work-interactions.js; editorial.js, tokens.css, index.html, editorial.css; tests/work.test.cjs.
Interfaces: renderWork(language, heading='') returns the Work overview; mountWork(root,language) returns dispose; the case and overview share the trusted SAMPLE descriptor.
- [ ] Add red behavior/render tests for shared case links, four section IDs, AI evidence links, original career qualifiers and preserved academic/education content.
- [ ] Build compact split hero, skills/evidence links, sourced timeline, featured case, method-led academic studies, and retained education.
- [ ] Integrate exact case rendering, same-hash anchor focus, lazy demo loading/error/retry/disposal and shared dialogs. No framework.
- [ ] Run targeted and full suite.

### Task 3: Browser verification and handoff
Files: docs/implementation/professional-evidence.md; prototype/qa/ local captures; plan ledger.
- [ ] Check actual cover and Work/case at 1440/1024/390 and short/narrow views, both themes/languages, keyboard, aliases, back/forward, dialogs and lazy demo.
- [ ] Check Personal smoke route; compare the new hierarchy against the current audit screenshots and intended system.
- [ ] Run tests/diff/asset checks; dispatch one fresh-context final reviewer, fix important findings with regression evidence.
- [ ] Keep preview server running; provide working links and screenshot, with measured limits. Do not publish.

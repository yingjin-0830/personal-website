# Professional evidence page — local review

User-approved implementation, 2026-11-26. The site remains local and unpublished in the existing isolated baseline-derived worktree. The previous Personal work is preserved.

Preview: http://127.0.0.1:4177/#work

Homepage: http://127.0.0.1:4177/#home

Case: http://127.0.0.1:4177/#work/projects/sales-tracking

Education: http://127.0.0.1:4177/#work/education

## Content and presentation

The four Professional cover entries are Skills, Experience, Projects and Education, each linked to its matching section. AI is introduced within Skills and demonstrated in sourced work. The full/cut scenes remain unmodified and registered. Skills reuses the approved standing data-analytics pair; Experience uses the approved side-facing sales-marketing-presentation pair; Projects uses the original approved front-facing sales-marketing pair; Education retains its approved pair. All Personal tiles remain selected as before. The real-estate scene remains preserved in the asset archive.

Work has a split introduction with an actual sample screenshot, previews switch between portfolio/project images, capability groups link to evidence, the career timeline retains original claims and qualifiers, and Projects features the Sunlight system alongside all four academic studies. Academic method summaries come from the existing source narratives; no analytical charts, results or personal photographs were invented. Role details use the existing dialog shell.

The Sunlight role, the hero, Skills and Projects share the same full case route. The case distinguishes original scope from illustrative data, explains source standardization, formulas, status definitions, AI assistance and validation, and provides two full-size image links. Sample screenshots are downloaded from Ying's supplied repository and match its Git blob hashes; native dimensions and serving hashes are recorded in `assets/work-sample/sources.json`.

The remote demo is loaded only after activation. Model state prevents duplicate in-flight loads, allows retry/reload, rejects stale callbacks and disposes with the route. Native iframe load events are treated neutrally because they cannot confirm successful cross-origin content. Reload and the external demo remain available. Loading uses aria-disabled so keyboard focus stays on the control. On phones, the full-size demo link is prioritized.

Education shows the dates Ying supplied during implementation: Duke Jul 2023–May 2024; UIBE Sep 2019–Jun 2023. Both have bilingual month/year text, semantic time elements and unmodified official logos with provenance in `assets/logos/education-sources.json`. The supplied Resume PDF is unchanged.

## Verification

- Node suite: 55 tests pass. New cases cover approved/invalid/legacy case routing, actual case/overview rendering, sample labels, zero-frame entry, retry/stale/disposal state, all original academic and education records, legacy Work target IDs and confirmed attendance/logo markup. Regressions were observed RED→GREEN.
- In-app browser: 1440×900, 1440×720, 1280×720, 1024×768, 390×844 and 320×568. Checked document widths match tested viewport widths. Browser viewport simulation is not physical-device testing.
- Actual embedded demo: portfolio title rendered; selecting The Alder changed the embedded project title. Retry leaves exactly one iframe. Leaving the case clears it; browser back returns to a fresh case without loading remotely.
- Keyboard: homepage entry activation focuses the matching Work heading; demo activation/reload retains control focus; role details close via Escape and restore their trigger.
- Both languages/themes: Chinese dates, preview controls, case story and Education; light and dark surfaces checked. Official logo images loaded successfully.
- Personal smoke: `#personal/music` still renders all six Life sections and the Music object.
- Console: no warnings or errors captured in the checked preview session.
- Reduced motion: existing final-state rules preserved; new image transition has explicit reduced-motion handling. Preference was reviewed in code, not forced in this browser.
- Physical device, Safari, screen-reader and Lighthouse audits were not performed; no scores or full accessibility compliance are claimed.
- Static checks: active CSS URLs resolve, sample/logo source hashes verified, and `git diff --check` passes. Frozen audits and approved asset binaries are unchanged.

## Review

Fresh scoped review found one P2: assuming iframe load meant success while disabling retry. Fixed with neutral messaging, persistent reload and a RED→GREEN retry regression. The planned design-system/route mapping documentation was also updated. A legacy Sunlight target was checked and restored with a render regression. No remaining important review findings.

Screenshots and the before/after comparison are stored in the session's `professional-final` visualization folder. See the latest section of `design-qa.md` for exact paths and the visual assessment.

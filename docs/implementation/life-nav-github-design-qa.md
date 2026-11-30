# Life navigation and GitHub access QA — 2026-11-27

final result: passed (local preview)

## Requested change

Ying requested the same liquid navigation on Personal and a visible project GitHub link. She confirmed that the four academic projects have no repositories yet. The previous complete preview/glass/type QA is preserved in `docs/implementation/preview-glass-type-design-qa.md`.

## Delivered behavior

- Work and Life use the same token-based frosted capsule and measured sliding pill. Life keeps its continuous six-chapter layout and real `#life/...` links; scroll tracking updates aria-current=location without creating history entries. Work keeps aria-current=page.
- Personal current state follows manual scrolling, keyboard/deep-link navigation, responsive layout and the document end. On phones the capsule scrolls horizontally to reveal the active chapter. The Travel collection retains chapter navigation.
- Sales tracking has a GitHub link beside View case on Projects and in the case introduction. The original case-footer link remains. Both new links use the existing supplied repository, open a new tab with noopener/noreferrer and have descriptive accessible names. Both targets are 44px high on the phone viewport. No speculative academic GitHub link was added.

## Browser evidence

New screenshots are under `/Users/jinying/.codex/visualizations/2026/11/26/01a21572-1515-7fc0-a303-81f79ad7f232/life-nav-github-final/`.

- 1440×1024 dark/English: Life header/navigation/Coffee (`02-life-nav-dark-1440.jpg`), Projects GitHub beside View case (`01-projects-github-1440.jpg`). Current Coffee and ready highlight confirmed.
- 1024×768 light/English: Life capsule fits, Coffee selected, no horizontal document overflow (`10-life-nav-light-1024.jpg`). Chinese navigation was also inspected in dark mode.
- 390×844 dark/Chinese: Enter on Music moved to the chapter heading; selected Music and pill both x265/w60, with 44px target. The capsule remains sticky (`04-life-music-chinese-390.jpg`). Phone light/English at page end selects Wellness, with the full active label revealed inside the horizontal viewport (`11-life-end-light-390.jpg`).
- 390×844 light/English: GitHub beside View case is visible (`08-projects-github-390.jpg`); the case introduction link is present (`09-case-github-390.jpg`). Both resolve to `https://github.com/yingjin-0830/sales-tracking-dashboard-sample`. The source repository/README was read via the GitHub connector, confirming additional project documentation.
- 1440×720 light/English: manual scrolling changed current section from Photography to Cooking while hash remained #life/photography (`07-life-tracking-1440x720.jpg`). Reading position, rather than a stale hash, drives the highlight.
- 1440×1200: maximum-scroll boundary selects Wellness even though its top is 396px and the reading line is 294px (`06-life-bottom-1440x1200.jpg`).
- Work regression: Enter on Skills from the case navigates to #work/skills and selects Skills. Existing routes and real navigation links remain intact.
- Final 1440×1024 light/English preview: `12-life-final-1440.jpg`, #life at y0, Coffee current, main opacity 1, runtime 15.1-life-nav. Final browser warnings/errors: empty. Temporary viewport override reset and the preview tab retained.
- All inspected widths have no horizontal document overflow. A classic browser scrollbar can make scrollWidth 15px smaller than innerWidth; negative excess does not indicate clipping.

## Review findings and fixes

A fresh focused read-only review found the collection entry and final-chapter boundary conditions. Both were fixed with regressions observed RED→GREEN:

1. Fresh Travel collection previously retained/clamped the Travel chapter scroll, landing at 752px because the collection has no #travel element. New collection visits restore top 0; known history entries retain their saved position. Browser GREEN confirmed y0 and Travel current.
2. At maximum document scroll, a tall viewport could leave the penultimate chapter current. The document-end fallback now selects Wellness. Browser GREEN confirmed the tall-window boundary above.

The shared controller keeps the original font-ready/resize/reduced-motion lifecycle and disposal. Scroll listeners, ResizeObservers and animation frames are cleaned up. UI colors, fonts, spaces and motion consume the existing tokens; no new framework or heavy library.

## Verification and limits

- 76 Node tests pass; shared/Life controller and entry-module syntax checks pass; git diff --check passes.
- Original approved Home/Life artwork, Travel magnet assets and frozen audit have no baseline diff. No content/results/credentials invented.
- Browser: in-app Chromium viewport simulation. Physical device: not tested. Safari: not tested. Lighthouse: not run; no score claimed. Reduced motion: source/controller review and retained helper/CSS checks, no browser media emulation.
- Local preview only. No commits, merge, push or publication; main and deployment branch preserved.

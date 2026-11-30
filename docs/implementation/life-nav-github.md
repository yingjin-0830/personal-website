# Life navigation and GitHub access — 2026-11-27

User requested the established liquid navigation on Personal and discoverable project repository links. She confirmed Sales tracking is the only current project repository.

- Extracted the approved Work navigation into one shared renderer/controller/CSS. Work wrappers retain the existing API; no new dependency or competing design layer.
- Life uses six real chapter links with aria-current=location, sticky positioning, a measured sliding pill and contained horizontal scrolling. Reading-position tracking does not mutate the URL or history. It follows manual scrolling, deep links, Back and resize; observers, scroll listeners and animation frames are disposed.
- Travel collection retains chapter navigation. Fixed missing-anchor entry to start fresh collections at the top while honoring saved history entries. Document-end fallback keeps the final chapter current in tall windows.
- Added GitHub beside View case and in the case introduction. Repo URL is the existing supplied public sample repository. No academic-project link was invented.
- New semantic/scroll-boundary tests were observed RED→GREEN. Four new tests plus the retained suite: 76 tests pass. Fresh focused read-only review found the collection and page-end cases, both corrected with regression tests.
- All changes remain local and uncommitted. Prior content, artwork, Travel magnets and frozen baseline/audit preserved.

Browser evidence and unmeasured limits are in the current design-qa.md. Runtime version: 15.1-life-nav.

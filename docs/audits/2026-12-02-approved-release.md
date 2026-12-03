# Approved portfolio release — 2026-12-02

Ying explicitly approved implementation and GitHub deployment after reviewing1120px/grouped layouts and the revised dark scene. Release key:20.1-refined-release. This includes all previously approved uncommitted typography, Skills/Experience, What I explore, object-led Life and compact interaction changes, plus native selected layouts. No study controls/QA code are part of the release.

## Local verification

- Node suite:112/112passed, zero failures. New overview renderer regression failed before implementation. Two detail regressions failed before fixing first-frame rewind and sampling completion before reverse.ready. Final output `/private/tmp/approved-portfolio-final-tests.log`.
- Syntax:19changed JS/CJS modules passed. Runtime graph:16changed import edges use the final cache key; no missing import paths. Whitespace diff check passed. Assets, source résumé and frozen2026-11-24audit have no diff.
- Independent source review found two P2issues, both fixed: stale dashboard query in the case import chain; Photography's narrow copy column. No remaining Critical/Important source findings are retained. The reviewer independently ran112tests and checked the preserved baseline/tree.

## Actual local browser

ChatGPT in-app browser, native source atlocalhost4188. Screenshot/evidence directory: motion-refinement/release-2026-12-02 within this chat's visualizations. Both languages/themes were sampled; this is not every possible combination.

- 1440×900: Work frame1120px fromx160, matching shared header/content/footer edges. Original full/cut layers are both320×480px, source assets decoded; only scene has brightness/saturation and edge masks. Skills headings all67.195px tall and descriptions share the same top. Source Sans3 remains the reading font. Experience group793.2px centered, body549.2px; native Escape returns focus to Role details.
- 1024×768: responsive frame921.59px, no document horizontal overflow. Education pair217.59px registered; long school headings fit. Life's twelve magnets (eleven destinations plus exploring state) retain the wooden frame, with targets at least130px wide in the inspected layout. Native Travel Escape closes successfully.
- 768×600: three Skills headings reserve86.398px each and descriptions align, retained24px heading scale; no title/document horizontal overflow. Natural page scrolling remains.
- 390×600 Chinese/dark Work: frame350px atx20, four entries163px wide, pair260×390px; no document overflow. Life retains all twelve magnet buttons, minimum observed target83.9px, with no title/document overflow.
- 390×600 English details: original p12-edited.webp loads, card fits about352×568px with16px corners, Close about44×44px. Escape closes. Resume retains actual PDF download and preview image, with44px Close.
- 901/920×700: browser reproduction of review finding showed Photography client179px/scroll194px before correction. Final tokenized minimum yields210/210px at both widths, with no Life heading/document overflow. Final cache key was confirmed; an earlier same-key local browser cache was detected and rejected as stale evidence.
- Wide case1440px: frame1200px; original demo totals633/983 and$678.4M. The Alder65/122 and$62.6M remain exact; Value retains focus and117chart motion marks.
- Cover390px: root returns to1200px maximum token, eight tiles and sixteen original full/cut image references remain, What I explore remains, no horizontal overflow.

## Detail outlier resolution

Native controller probe ran the unmodified old source through12sessions. It observed three zero-time reversals jumping to200ms and two completed-open sessions failing to close within600ms. A one-variable candidate awaiting reverse.ready removed the close timeouts. Final source also dismisses at zero progress before reversal, and closed12/12sessions without rewind; first-frame dismissals took0–1ms. Raw results are detail-lifecycle-before.json, detail-lifecycle-ready-candidate.json and detail-lifecycle-final.json in the motion-refinement visualization directory. The two regressions are in object-feedback.test.cjs. This resolves the earlier study's outstanding Escape investigation on the measured browser.

## Publication and limitations

Publish atomically over editorial-flat09a6c5a4bfd2e20f2ccc273d868aa6b018b6e622, using its exact shared base tree3271df3c76d76343cdeed44ca3a94f0692fa0103 and a lease-checked fast-forward. Main8ac143aaa3012ce9797ef8a5db34c5e112ec4b9b and the frozen baseline remain preserved. Remote commit/workflow/online evidence will be recorded after publication.

The managed worktree's shared .git is outside writable roots. GitHub Git-data tools publish the verified file snapshot; local files and uncommitted state remain preserved, with the remote release SHA recorded for later reconciliation. Ignored QA is excluded.

Browser viewport simulation only. Real devices and native Safari were not tested. Lighthouse and animation frame rate were not measured. Reduced motion has controlled lifecycle tests; OS settings were not toggled during these browser checks. No new real-playback/provider or complete assistive-technology audit is claimed.

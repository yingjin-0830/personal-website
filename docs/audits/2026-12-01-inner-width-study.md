# Inner-page width and dark scene — local comparison

Ying approved a reversible visual comparison after discussing the bright oval in dark mode and scattered desktop content. The artifact is `/qa/inner-width-comparison/#work` at the existing localhost server. It has not been applied to the production route or published. Existing uncommitted approved work, original images/content and the frozen audit are retained.

## Scope and implementation

The ignored study loads the real editorial.js and its content, navigation, dashboard, details, language, mode and Life controllers. Its three controls select an existing page, a 1200/1120px maximum frame and current/refined composition. Fragment links stay inside this document, including Home and case navigation; real asset/PDF/external destinations retain their targets. Values live in prototype/tokens.css; the presentation selectors exist only in the ignored study.

Width and composition are separate: focused width shifts shared header/content/footer edges inward; refined composition stacks title/lead, centers the source timeline at its current readable measure and preserves a 265px Life title column at wide desktop sizes. The actual figures, receipt widths and magnet artwork retain their original roles. The chart workspace retains its 1200px maximum with an explanatory label and disabled width control. Cover hides the study toolbar and keeps the original page maximum.

The scene's two directional edge masks intersect. The original figure is unchanged at opacity 1; dark scene brightness/saturation and opacity are handled on the background layer only. Light mode preserves the soft scene treatment. No animation or library was added for this study.

## Verification evidence

Browser: ChatGPT in-app browser, actual innerWidth/innerHeight recorded on the study tab. Screenshots are in this chat's motion-refinement directory.

- 1440 × 900: focused frame is 1120px at x=160, with matching 160px header padding; current frame is 1200px at x=120. Width toggles preserve the current content and do not duplicate the art.
- Skills: focused cards are about 357px each. Title/lead switch between block grouping and the original two-column header; Tools toggles by click and keyboard Space. A long card title wraps naturally at the retained font size; no font shrinking was used to fit it.
- Experience: the refined timeline is about 793px wide, centered from x=323 to1117. Source body remains about549px wide. Role-detail Close returns focus to its button; repeated native Escape checks completed after the outlier noted below. Original timeline and new grouping are both available.
- Life desktop: Coffee remains290px wide and Travel270px. Focused copy/object columns are265/807px. The receipt pager changes from01/07 to02/07. Tiramisu details load the original p12-edited.webp and retain16px corners. Travel retains twelve buttons: eleven destinations plus the exploring state, within the wooden frame. Smallest desktop magnet target measured about156px. No document horizontal overflow.
- Fixed a study-only Grid fractional-track allocation that initially left spare space after clamping the text column; the explicit265px/remaining-space tracks give the intended807px object column. The sticky desktop utility toolbar and Life navigator have separate vertical slots; chapter scroll margin resolves to191.1px.
- 1024 ×768: the existing responsive frame remains about921.6px, with no document horizontal overflow.
- 390 ×844 Chinese/dark: frame350px with20px gutters; controls measure44px high, page selector350px, remaining selectors169px. One registered art pair, background filter brightness(.35) saturate(.7), no document horizontal overflow.
- 320 ×568: frame280px; controls fit280/134/134px without document horizontal overflow. Narrow windows show a note explaining that desktop maximum widths become comparable after widening the preview; the final reset at416px also showed this note without overflow.
- Dashboard: 1440px case keeps1200px frame. Width control is disabled with a source-width explanation. Illustrative totals remain633/983 and$678.4M; The Alder gives65/122 and$62.6M. Page selector identifies Projects in the case view.
- Cover: native wordmark navigation stays in the study URL, hides comparison controls, restores1200px source maximum and retains8tiles/16image references. Browser Back returns to the case.
- Light/dark and English/Chinese switches preserve the study's controls and create exactly one overview art pair. No warning/error entries were captured for the final inspected tab. Temporary diagnostic instrumentation was removed.

## Automated checks and limits

The existing production suite passed **109/109**, zero failures, using bundled Node. Output: `/private/tmp/inner-width-comparison-tests.log`. The new study module passes ES-module syntax checks; `git diff --check` is clean. This reversible visual study adds no implementation-mirroring tests.

One early native-Escape close wait timed out with the existing detail transparent but still open. After reload, the Close path and repeated native/locator Escape checks completed and restored focus. The outlier was not consistently reproduced; shared detail-controller code was not changed on this evidence. It remains a diagnostic note to revisit before integration/publication, rather than proof of a new study regression or a resolved close defect.

These checks use browser viewport simulation. Physical-device and Safari verification were not performed. Lighthouse and frame-rate measurements were not run. No new real-audio/provider or complete assistive-technology verification is claimed. No commit, merge, push or publication.

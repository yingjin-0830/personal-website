# Ying Jin — Arc design system, v10

The current source of truth is Ying’s supplied `home-reference.html` and her accompanying arc-homepage brief. This replaces the previous warm-paper editorial cover, mixed typography, pinned Professional stage and Personal book. Keep the project buildless: HTML, CSS, browser ES modules and the existing content files.

## Approved integration and GitHub release — 2026-12-02

Ying approved “1120px＋聚合排版” and explicitly requested implementation followed by GitHub deployment. This supersedes the study-only status below for the selected design and previously approved local refinements. The production release is20.2-refined-release: inner pages1120px, wide chart workspace1200px, original Cover frame, grouped Work title/lead, centered existing-width timeline, and original Life people/objects. Medium-width Life copy has a210px minimum to fit Photography, while wide desktop retains265px. Skills headings reserve equal rows at the retained type scale.

Work overview is native markup with four unnumbered links and the exact original registered analytics pair. Scene-only tone/edge fades replace the rejected dark radial bright patch. No preview controls or QA imports ship. Detail motion dismisses zero-progress cards directly and waits for reverse readiness before reading its completion. A close deadline bounded by the existing motion duration releases lost native completion promises; reset and reduced-motion changes settle that wait immediately without closing newer sessions. Native regression probes closed12/12sessions with no rewinds; six actual receipt Close/Escape cycles also completed. Continue to preserve all source art, résumé, facts, routes, shared chrome and reduced-motion behavior. Future design/publication changes still require Ying's applicable authorization.

## Approved compact detail and Work motion correction — 2026-12-01

Ying reported that the object flight was not continuous enough, requested smaller rounded detail cards, and approved Work introduction/chart/Experience/Skills motion refinements. This supersedes the previous image-flight and picked-up-source state below: keep the original artwork and actual full detail photograph continuously intact. Animate the native card as one unit with a short source-directed offset and 0.97-to-1 scale over the fast duration; close reverses the same animation, including when opening is interrupted. Do not clone, hide, swap or resize source images during that effect.

Life/Travel cards use a 760px maximum, Work role cards 820px, and Resume keeps its document width. Corners use the 16px dialog token. Internal scrolling retains a sticky Close toolbar with 44px targets. Native focus, Escape, navigation cleanup, stale-close guards and reduced motion remain mandatory.

Work's overview introduction shows its complete text immediately with the fast page entrance; Home retains its greeting and bowl behavior. Real case bars transition from current painted geometry to new computed values after filters, with labels/state updated immediately. First load and reduced motion show final bars. Unchanged cumulative curves do not replay. Skills motion belongs to actual evidence links and the native Tools disclosure, never static keywords. The broader Work overview visual redesign remains an isolated study awaiting confirmation of the refined preview.

Overview illustration study, 2026-12-01: Ying selected “保留一点场景、弱化边界”. Keep the exact original analytics figure clear, reduce the composition slightly, and fade only the background scene into the surrounding page. Preserve the registered full/cut canvases and original artwork bytes. The light/dark scene opacity, mask and layout values live in tokens.css. The latest local study is qa/work-overview-refinement/soft-scene.html; this does not apply the overview layout to the production route or authorize publication.

Subsequent local comparison, 2026-12-01: Ying found the dark radial fade too luminous and approved a 1200/1120px inner-page comparison before application. The current study is qa/inner-width-comparison/, using the real editorial runtime with isolated presentation rules. It separates width from composition controls: stack Work title/lead, center the existing-width timeline, and preserve Life's title-column minimum and original figure/object sizes. Wide interactive chart workspaces retain their existing width; the Cover retains its original frame, eight registered pairs and behavior. Dark scene treatment uses reduced scene brightness and intersecting edge fades instead of an oval highlight; only the scene layer changes, with the figure clear. Phones retain the source gutters. This remains a local visual study awaiting selection, not authorization to integrate or publish.

## Approved Personal object focus — 2026-11-30

Ying approved the Coffee/Travel composition and interaction study for local implementation. Life keeps six continuous chapters, original people and material objects. Desktop uses shared 23/77 copy/object columns with a compact title and one-line lead; the full original bilingual story stays in a native disclosure. On phones the story follows the object, so text does not delay the main scene. Preserve native DOM reading order: chapter introduction, object controls, then optional story. The page retains LIFE and its complete opening wording; the short opening line toggles the supplementary introduction.

All Life chapter titles share a responsive token that fits the compact desktop column, including Photography. Phone titles retain the shared chapter scale. Keep the six original figure sources and their reviewed dimensions; the approved phone Coffee offset follows the compact study. Home's continuous bowl, eight registered pairs and What I explore / 我的探索 entrance remain intact.

Receipts, photography, kitchen dishes and magnets use a 350ms source-to-detail movement in the native modal's top layer. Details retain the actual full photo, original copy and attribution. The selected source is visually picked up while its modal is open, and restored when that reading session ends; the destination remains visible after movement completes. Crop-aware movement keeps rectangular photographs faithful to their square contact-sheet frame. Close, Escape, navigation (including another Life anchor), language changes and cancelled/reused dialogs remove decorative flights and restore source styles. A queued close from an old modal must not reset a newer one.

Menu selection immediately updates its title/state/detail destination, then reveals only the latest decoded photo over the existing 200ms token. Initial restoration and reduced motion do not animate. Preference changes settle current motion. Continue to use the existing Music playback state, Travel wooden frame, eleven destination magnets and exploring state. Other-page motion opportunities remain recommendations pending a separate review; do not silently apply them throughout Work.

## Files and ownership

- `prototype/tokens.css`: the only source of interface colors, font family/weights/sizes, tracking, spacing and motion tokens. It also owns all `@font-face` declarations.
- `prototype/base.css`: reset, shared typography, content frame, focus behavior, group dimming, page entry and reduced motion.
- `prototype/editorial.css`: the single stylesheet entry, importing tokens, base and the small stylesheets in `prototype/components/`.
- `prototype/home.js`: homepage SVG rendering and pointer, touch, focus, tooltip and Dock interaction.
- `prototype/components/arc-model.mjs`: pure arc geometry and magnification calculation.
- `prototype/components/typewriter.js`: shared greeting/accent-line animation with cancellation and reduced-motion handling.
- `prototype/components/mode.js`: synchronous mode restoration before first paint; `site-chrome.js` renders shared controls and footer.
- `prototype/components/work.js`, `life.js`: semantic page content and the Travel collection.
- `prototype/components/routes.mjs` and `prototype/editorial.js`: route parsing, page lifecycle, shared chrome, language and dialogs.
- `prototype/editorial-content.js`, `i18n.js`, `magnet-art.js`: retained sourced content, bilingual localization and approved magnet artwork.

Do not introduce another stylesheet override layer, framework or heavy animation library. Component CSS consumes the global tokens; do not add color or font literals there or in UI JavaScript. Structural SVG coordinates and artwork pixels are separate from interface styling. The preserved magnets retain their illustrated palettes; their surrounding UI uses the new tokens.

## Palette and typography

Dark is the default. `:root[data-mode="light"]` replaces the palette tokens. Reference colors are dark blue-gray, warm pale ink and a restrained orange accent; the exact current values live only in `tokens.css`. Muted text has been strengthened from the reference where needed for readable contrast. Use `--bg`, `--ink`, `--muted`, `--accent`, `--dim` and the derived thin `--line`; never invent local hex values.

The shared roles are Montserrat for branding and page/display titles, and Source Sans 3 for reading content, item headings and controls throughout the site. Both variable WOFF2 files are self-hosted, preloaded and declared with `font-display: swap`; their original licenses and provenance remain in `assets/fonts/`. PingFang SC and Microsoft YaHei provide coordinated Chinese fallbacks. The legacy `--font-family` token remains an alias for the display stack so Home's SVG keeps its reviewed type and geometry.

The historical playlist-only Instrument Serif exception (2026-11-26) was superseded by Ying's 2026-11-30 approval of the shared content type system. Digital track titles now use Source Sans 3 at the shared item weight. The original serif font and its license/source hash remain preserved in the asset library.

- Display/name/page titles: weight 900, tracking −.035em, uppercase and deliberately large. The homepage name is two lines, `YING` / `JIN.`; page titles are `WORK.` and `LIFE.`. The final period always uses the accent token.
- Content headings: weight 600, tracking −.01em; page/chapter display roles retain Montserrat. Chinese h1s use weight 700 and adjusted tracking without changing Home's SVG name.
- Kickers: weight 500, 12–14 px, uppercase, tracking .18em, muted ink. Home's decorative SVG labels retain their original .3em tracking; Chinese labels use .08em.
- Greetings/accent lines: weight 300 and accent ink.
- Body: weight 400, 17px desktop / 16px phone, line height 1.65, approximately 65 characters per line. Compact capability copy retains a 16px role; controls/supporting metadata use 14px.

Use shared `--text-*`, `--title-*`, `--weight-*`, `--tracking-*` and `--space-*` tokens. Keep at least 16 px side gutters, generous vertical rhythm and consistent content edges. No rounded or shadowed UI cards. Approved exception, 2026-11-26: the Work and Life section navigators each use a single frosted capsule with one sliding selected pill; keep this treatment confined to navigation. Thin outlined skill pills are an explicit exception for shape, not filled chips. The mode control is circular.

## Homepage composition and interaction

One fixed-viewBox SVG forms one continuous bowl-shaped annular ring, with eight touching sectors from 186° to −6°. Zero degrees points right; positive angles follow SVG coordinates. The two four-tile halves meet at 90° at the bottom. Only a 2.5 px background-colored separator divides adjacent tiles. Do not turn it into detached cards, a carousel or two independent arcs.

Professional is left: Skills, Experience, Projects, Education, approved 2026-11-26. Skills uses the approved standing `data-analytics` scene; Experience uses the approved side-facing `sales-marketing-presentation`; Projects uses the original approved front-facing `sales-marketing` scene; Education retains its approved pair. The former real-estate scene remains preserved but is no longer selected on the homepage. All four entries link to the identically named Work sections. AI is visible in the Skills subtitle and sourced case content. Personal is right: Coffee, Cooking, Photography, Travel; Photography keeps the seated-on-steps alternative. Center the greeting and the two-line name inside the bowl; preserve the corner labels and their hierarchy. Wellness and Music remain available on the Life page; Reading has been removed at Ying’s request.

Each background scene is clipped by its own annular-sector clipPath. Its matching transparent figure is an unclipped sibling in a layer above all backgrounds. Both images use identical 2:3 canvas dimensions, image placement and transforms so they stay registered. At rest, paint figures from outer to inner on both sides so neighboring feet and props do not cover faces. Temporarily promote the closest/focused figure and restore this order when interaction ends; never reparent the focused link. Pop-out figures may extend beyond their tile frames, while the responsive stage contains horizontal overflow.

No hover: all tiles use the shared idle saturation/brightness filter. Active half: full color; opposite half: grayscale at `--dim`, with the opposite corner label at 25%. Dock magnification applies only to the active half: `1.04 + .24 × max(0, 1 − distance / 300)`, measuring distance in SVG coordinates. Bring pairs above 1.12 to the front. Tile and figure must move together. Tooltips use ink background, background-colored text, a strong title and one subtitle.

Tiles are focusable links with accessible names and an accent focus outline. Keyboard activation navigates to the same content as pointer activation. Empty-space clicks toggle the active-half lock for touch users. Essential navigation must not require hover. Below 700 px, shrink the same continuous ring and adjust type tokens without making the name illegible.

## Shared pages and chrome

Work and Life use a light header: a small `YING JIN.` wordmark linking home and the same mode toggle in the top-right position. No heavy navbar. English/Chinese switching and the single shared footer remain available. The footer contains direct email, Resume preview/download, GitHub and LinkedIn. Do not restore the old Contact popup or duplicate per-page resource strips.

Work has a concise overview and four focused views: Skills, Experience, Projects and Education. The same persistent navigation identifies the current section. The overview contains four entry choices; the Sunlight sample belongs in Projects and its case route. Retain sourced dates, results and their qualifiers. The Sunlight role and Projects link to the same case at `#work/projects/sales-tracking`. The case uses a native, same-surface workspace with a separate introduction, summary metrics beside the chart, and controls beside their data. Counts and values are calculated from the sample’s original 983 CSV rows; actual work scope and illustrative data remain distinct. The original full demo and screenshots remain available. Preserve source CSVs and hashes. Education displays the user-confirmed attendance ranges (Duke Jul 2023–May 2024; UIBE Sep 2019–Jun 2023) and transparent official school-logo source files. UIBE has paired official wordmarks; Duke’s white source receives a CSS monochrome contrast filter in light mode, with no background plate or recreated outline. Life contains six object chapters; Reading is removed from navigation and content and old Reading links open Life without an anchor. Do not invent personal photos, credentials or project outcomes.

Life illustrations use the same full-scene / transparent-cut layering as the homepage, allowing the figure to extend beyond a thin frame. Item groups reuse restrained sibling dimming on hover/focus. Body copy and optional photographs stay in the shared page frame.

Approved Life refinement, 2026-11-25/26: six object chapters in the order Coffee, Photography, Travel, Cooking, Music and Wellness. Desktop copy alternates sides; phone copy comes first. Receipts, film frames, menu dishes and notebook sections open native details. Original approved figure assets remain immutable; new menu/notebook poses and paper objects have separate provenance in `assets/life-objects/`. Generated food and photographic studies are labelled as sample imagery. Music uses a frameless, vertically scrollable custom list and official Spotify single-track controls in a disclosure. Only actual player feedback runs the record animation; pause preserves its angle. A fixed-size clipping pocket contains the rotating disc without clipping the separate character. Preserve an external playlist link when Spotify cannot load.

Travel is the approved wooden frame with eleven independently clickable destination magnets and one exploring state. Preserve the frame, individual artwork and existing destination interactions. Its new route is `#life/travel/collection`; the surrounding heading, text, controls and dialog adopt this design system.

GitHub Pages-safe routes use fragments: `#home`, `#work/skills`, `#work/experience`, `#work/projects`, `#work/education`, `#work/projects/sales-tracking`, `#life/wellness`, `#life/travel`, and `#life/travel/collection`. Former Work anchors (`real-estate`, `sales-marketing`, `data-analytics`, `sunlight`) and `professional`/`personal` page aliases remain available. Back/forward, deep links and language changes must retain a coherent location.

## Approved spatial hierarchy — 2026-11-26

Ying selected the final spatial-hierarchy case preview and requested the approach throughout the site. Separate the page introduction, primary content and supporting material by position and whitespace. Removing rules or enlarging titles alone is insufficient. The page/section title is the dominant text; item headings use a lighter 600 weight, leads 400, body 400 and supporting metadata 12–13px. Semantic type sizes and section/group/item gaps live only in `tokens.css`. Home’s existing illustrated bowl and Music’s serif exception retain their approved identity.

Remove routine full-width dividers from page navigation, Work/Life sections, footer and detail dialogs. Retain visible focus outlines, useful table rules, meaningful chart marks and material details on receipts, menus, notebooks and Travel’s wooden frame. Text links use concise labels without decorative arrows.

History-entry reading positions take priority on Back/Forward, with route memory for returning from a case. Explicit legacy role links focus their role heading. Language changes retain dashboard view, project, status, measure, selected month, chart scroll position and open floor/unit details. Single-project floor rows are native disclosures exposing real values to touch and keyboard users. Long supporting case content is available through native disclosures.

## Motion

Use one easing: `cubic-bezier(.2,.8,.2,1)`. General durations are 200, 350 and 600 ms, defined in the token file. Page entry combines a fade with a 12 px upward slide over 350 ms.

The explicitly specified typewriter cadence is the timing exception: 700 ms initial delay, approximately 150 ms between letters, each fading over 500 ms; remove the blinking accent caret 2 seconds after the last letter. Use this same helper for Work/Life accent lines. Cancel timers and listeners when a route is replaced.

`prefers-reduced-motion: reduce` shows the final state immediately, without animated magnification, typewriter, blinking, page slides or continuous effects. Do not add a separate motion switch.

## Image provenance

The homepage uses eight approved scenes under `prototype/assets/illustrations/cover-approved/`: paired `_full.webp` and `_cut.webp` files, both 1024 × 1536. Six sources come from the unchanged `published-style-review/approved/` set. Two approved alternatives are selected: `sales-marketing-side-presentation-v1.png` → `sales-marketing-presentation` and `photography-seated-steps-v2.png` → `photography-seated`, both under `published-style-review/alternatives/`. The original eight-scene gallery, front-facing Sales & Marketing pair, standing Photography pair and seated Data alternative remain available. Homepage selection is explicit in `scripts/prepare-approved-cover.py` and the cover manifest; source PNGs and packaged galleries remain immutable while the alternatives register tracks later approvals and selections.

The matched-canvas transparent PNG derivatives and their prompts/provenance are retained beside the serving files. These are generated extractions, with possible small hair/texture differences, rather than exact pixel masks. The manifest records selected source hashes, alpha bounds and encoding; lossless cutout encoding verifies exact alpha and RGB at all visible pixels. Only hidden RGB under fully transparent pixels is discarded.

Work’s Education and Life’s Coffee, Cooking, seated Photography and Travel reuse the corresponding approved 1024 × 1536 full/cut WebP pairs. Keep identical intrinsic canvases for each pair; Life’s scene image reserves its own ratio in normal flow, with its cutout layered above it. Education uses a matched 2:3 canvas. Wellness and Music receive individually reviewed native-resolution scenes under `published-style-review/additional/`; serve approved pairs from `inner-approved/` using `scripts/prepare-inner-art.py`. Never encode an unapproved draft. Wellness selects the approved standing stretch scene; Music selects the approved relaxed cross-legged rug scene. Old reference files remain as historical assets. Preserve provenance and do not reintroduce inline base64 assets.

## Verification and publication

The primary requested viewport widths are 1440, 1024 and 390 px. Also check a short MacBook-like content window and narrow phones when changes affect fit. Confirm no horizontal scroll, readable names/titles, separate touch targets, keyboard routing, mode persistence, reduced motion, pop-out alignment, dialogs, bilingual content and the unchanged Travel collection.

Reserve image dimensions and the SVG viewBox; preload the single font and verify actual layout shift rather than assuming it is zero. Verify WCAG AA contrast in both modes. Lighthouse accessibility ≥95 is a target: only report a score after an actual audit, including the tested route/mode/viewport and any limitations. Browser viewport simulation is not physical-device or Safari testing.

Run `node --test prototype/tests/*.test.cjs`; retain existing content checks and add focused geometry, routing and interaction checks for the new implementation. Keep local screenshots/test harnesses under ignored `prototype/qa/`. The pre-arc snapshot is `prototype/qa/archives/editorial-before-arc/`, a local-only rollback reference, not a runtime dependency.

All work remains a **local preview awaiting Ying’s visual approval**. Do not push to the auto-deploying branch, retry a deployment or publish without her explicit approval of the current effect.

## Preview, selection and text roles — 2026-11-26

Projects listing uses a static, same-surface result figure: two sourced summary metrics and six project bars grouped as signed, in progress and available. It has one case link and no miniaturized dashboard controls. Text renders at its real UI size; do not shrink an entire app into a preview.

The single-project case retains monthly signed-contract counts/value and a cumulative curve. Source dates remain in prepared JSON. Every month has a visible value/date and a 44px or larger target; months scroll inside the chart. Preserve the chart offset by project and keep the selected month visible across filtering, language changes and resize. Floor and unit details remain disclosures. Old original screenshot assets stay immutable; complete v2 captures have separate provenance.

Work navigation uses real fragment links, one aria-current destination and one decorative sliding highlight. Capture the painted indicator before rerendering, translate its viewport position into the new track after revealing the destination, and cancel animations for reduced motion. Moving the horizontal navigator must never scroll the document.

Shared type roles: overview display 64–96px; focused-view titles use the shared view token; Life chapters 32–40px; item titles 22–28px at weight 600; leads 19–22px; body 16px; controls 14px; metadata 13px. Photography follows the same Life chapter role. Use secondary ink for body, muted ink for metadata; retain Music’s approved serif exception and unchanged Home SVG type.

## Life navigation and repository access — 2026-11-27

Work and Life share `section-navigation.css`, the semantic renderer and the measured selection controller. Life keeps its six continuous chapters; its sticky capsule tracks the current reading position without writing a history entry for each scroll. Selected labels are revealed inside the horizontal capsule on narrow screens. The collection view retains the same six links, with Travel selected. Fresh collection visits start at the top; Back retains a saved reading position. At maximum document scroll, Wellness is current even in a tall window.

The Sales tracking repository is linked beside View case on Projects and near the case introduction; its existing footer link remains. Use concise GitHub text and an accessible description without decorative arrows. Ying confirmed the four academic projects have no repositories yet; keep their existing project details until she supplies matching repository links.

## Approved audit follow-up — 2026-11-27/28

Home retains the continuous eight-sector SVG and immutable registered art. A single real Work/Life link pair is positioned over the decorative SVG labels on desktop and placed in normal flow above the bowl on phones. The same anchors remain mounted across responsive changes, preserving focus. Visible and accessible names use What I do / What I explore (我的工作 / 我的探索), with the Personal wording corrected at Ying's request on 2026-11-30. Phone text navigation exposes all eight chapter names with 44px targets; the corresponding artwork links remain tappable but leave the keyboard/accessibility route to the text links. A concise Applied AI / Analytics / Business line reads at normal UI size below the bowl on phones. The desktop center contains only the greeting and name, as refined by Ying on 2026-11-28. Phone content starts below the shared header rather than vertically centering a small bowl in a tall blank screen.

Music treats a finite positive duration reached as playback ended even when Spotify reports isPaused=false. Completion stays terminal until a new selection or confirmed playback_started. Explicit pause settles immediately and late progress cannot undo it before a provider pause acknowledgement. Invalid payloads and old entities are ignored. A track switch is a failure-safe command: failed loading cannot commit an ID and replay the old entity. Failed/timed-out initialization is retryable and late/disposed controllers are ignored. Playback availability is described as preview/full listening through Spotify. The disc still rotates only on actual playback feedback and preserves its angle when paused.

Sunlight introduces the sourced personal contribution before the interactive sample: shared tracking across 6 projects and nearly 1,000 units, consistent statuses/formula-driven rollups with Claude and Gemini assistance. Demo context appears before illustrative values in both preview and case. No new results are asserted. Work has a quiet Resume link; the preview has a visible Open PDF action and 44px Close target. Travel collection owns its h1 instead of repeating the Life header, while retaining the navigation, wooden frame, eleven destinations, exploring state and details.

## Approved visual balance refinement — 2026-11-28

Desktop Home removes the added capability line to restore the name-to-bowl whitespace; phone caption and navigation remain. The shared footer uses one compact group: Email, LinkedIn and GitHub icons, followed by Resume text. Use the original direct destinations, bilingual email accessible name/address tooltip, shared monochrome icon size and 44px targets; no standalone large email address. The pinned Phosphor 2.1.1 envelope icon shares the retained MIT license.

Music keeps its reviewed seated character and all sleeve/list/playback behavior. The actor now uses 220×330px desktop and 170×255px phone boxes with tokenized offsets, calibrated for a restrained visual scale beside the sleeve and the other Life poses. Preserve the native 2:3 ratio and object-fit containment; the figure cannot intercept interactions.

## Sunlight factual clarification — 2026-11-29

Ying confirmed participation in 10+ Sunlight projects overall. Experience metric and role-detail context describe this as projects contributed to / 参与项目. This total is distinct from the sales-tracking system scope: retain the existing six-project / nearly 1,000-unit tracking claim and unchanged illustrative sample. Do not expand tracking coverage to 10+ based on the overall participation count. New user confirmation supersedes the former overall 6-project statistic; original résumé bytes and frozen audit remain untouched.

## Approved Projects gallery direction — 2026-11-29

Ying selected Clean Professional (the first displayed Projects concept). The focused Projects view uses one featured Sunlight case and four compact academic cards in a2×2 desktop grid, with illustration/copy pairs and a single native detail action. Phone cards stack. This is the approved exception to the former no-card rule: low-contrast same-surface groups with modest tokenized corners, no heavy border or window chrome. Keep the shared site frame, Montserrat page display and navigation.

Source Sans 3 was initially introduced for the Projects gallery content and introductory sentence. It is a local unmodified official Adobe variable WOFF2 with OFL/provenance. Ying extended this reading-family role across the site on 2026-11-30; the shared display identity and Home SVG remain Montserrat. Projects-specific sizes/surfaces/spacing still live only in tokens.css.

Use descriptive bilingual academic titles in both gallery and details; preserve former editorial names as story_title and original source methods. Four local raster illustrations are conceptual method studies, not output screenshots or evidence of results. Native1254px masters,640px WebP derivatives and hashes live in assets/projects/method-studies/. Keep the native source-backed six-project sample, illustrative-data labels, case route and GitHub access.

Personal's “保持好奇、持续展开” concept is preview-only. It is not authorization to alter Home's eight sectors, Life's six chapters, approved figures or Travel magnets. The separate image board illustrates structure; existing registered artwork must be used for any later approved implementation.

## Personal character retention — explicit correction, 2026-11-29

Ying explicitly rejected the object-only Life overview: the repeatedly reviewed characters must remain visible at their existing approved prominence, sizes, poses and compositions. Preserve the six real character assets alongside their objects. Do not replace them with regenerated figures, small avatars, or an object gallery that moves the people out of the main experience. “保持好奇、持续展开” is a narrative direction, not permission to remove existing character compositions.

She separately likes the tiramisu-latte/receipt element. The revised isolated preview combines a transparent cutout derived from her own P12 photo with the original apron-clad coffee figure and existing scrolling receipts. The other five character scenes remain unchanged. This combination and opening copy are awaiting visual approval; no Personal runtime implementation or publication has been authorized.

## Approved Personal real-photo content — 2026-11-29

Ying approved the character-preserving preview, curiosity wording and lightweight material adaptation. Apply A curious life, still unfolding. / 保持好奇，持续展开。 with the short current-interests introduction. Keep all six exact original figures, sizes, poses, alternating layouts and object interactions; do not use the rejected object-only overview. Home/Work/Travel/Music source and approved art remain unchanged.

Coffee & Drinks retains #life/coffee and seven real receipts: tiramisu latte, rich coconut latte, matcha coconut water, matcha latte, strawberry matcha latte (glass-cup P23), Pomelo Garden / 柚见薄荷, Pineapple Breeze / 椰风菠影. P04is user-corrected matcha coconut water. P13andP14recipes use only Ying's supplied ingredients; P15duplicatesP13and is library-only. The approved P12cutout is on the receipt, while details show the actual photo. Cooking retains the book/character and #life/cooking;9source-backed dishes use a132pxscrollable menu and44pxtargets, defaulting to actualP06braised beef shank noodles. Real/edit attribution follows the selected photo.

Reusable materials live in assets/personal-photos/foods-drinks/, organized as drinks/coffee,drinks/cocktails,cooking. Manifest/source hashes and edit provenance are retained; catalog.mjs is generated by scripts/prepare-personal-catalog.py and includes only named nonduplicate records. There are35usable photographs,16namedincludingP15variantandP17alternate,14unique website photos and91WebPderivatives. Pending names remain off the page. This authorizes local implementation, not publication.

## Personal image bug-fix contract — 2026-11-29

All seven drink receipts must use the same transparent photo-cutout treatment, canvas ratio and existing image scale; do not isolate only the featured tiramisu latte while showing full rectangular photographs for the others. Full-context photographs remain in details. Five new siblings follow the approved P12reference; original full photos and all original character art/poses/sizes remain immutable.

P07homemade tiramisu uses the upright derivative in the menu and detail. Check actual visible candle/text direction, not just source dimensions or successful loading. Its original sideways photo stays in the library. New native PNGs, complete prompts, source SHA and serving derivatives are retained. This remains a local preview; publication requires Ying's approval.

## Strawberry matcha and cocktail naming — 2026-11-29

Ying identified the missing strawberry matcha latte, including its glass-cup version. P23 (glass tumbler + glass straw, beside cake roll) is the single receipt primary; P17 takeaway-cup version is named and saved as a library alternate. Both have independent transparent derivatives and prompt/hash provenance, while full original photos remain unchanged. Do not infer names for the other pending matcha photos. P13/P14cocktail receipt headings use the exact text “Ying's Bar”; other drinks retain Ying’s Café. Preserve the Coffee & Drinks chapter name, figure and carousel.

## Approved shared type, capability cards and open timeline — 2026-11-30

Ying approved unnumbered Skills capability cards and the final open Experience timeline, followed by local website implementation. Skills cards use low-saturation sage / blue / clay surfaces and matching keywords/evidence links, without shadows. This is an approved modest-corner card exception alongside Projects. Keep the three source capability descriptions and complete expandable toolset.

Experience uses a continuous thin line, small nodes and compact date labels. Only the current role's date/node and selected numeric results receive warm emphasis; past dates use quiet blue-gray. Each role remains on the page surface, with no enclosing colored card, border or background. Company is the primary heading; role, location, results and supporting context follow. Preserve all facts/qualifiers and distinguish 10+ overall Sunlight participation from the six-project / nearly 1,000-unit tracking scope. Preserve legacy destinations and detail actions.

Shared reading typography extends to Life, digital object titles, Music, dashboard controls and dialogs; content headings use 600 consistently. Material/art colors and all images, figures, geometry, photos, source content, routes, playback and resume bytes remain unchanged. Home's exact eight-sector bowl and eight matched pop-out figures are mandatory preservation items. The frozen initial tag/audit and published branches remain unchanged; the implementation lives in a separate managed worktree based on the current c910956 checkpoint.

This approval authorizes local implementation and preview only. Publish after Ying approves the resulting real website preview.

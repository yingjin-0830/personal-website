# Ying Jin — Arc edition v10

This edition reimplements Ying’s supplied `home-reference.html` in the existing static HTML/CSS/JavaScript project. It replaces the old cover, pinned Professional stage and Personal book with an SVG arc homepage and coherent Work/Life pages. No framework or heavy library is added. See [the design system](../DESIGN_SYSTEM.md) for the maintenance contract.

## Run locally

From the repository root:

```sh
python3 -m http.server 4174 --bind 127.0.0.1 --directory prototype
```

Open [http://127.0.0.1:4174/](http://127.0.0.1:4174/). Retain the server while reviewing. The project is a local preview; publication needs Ying’s explicit approval of the current visual result.

## Runtime map

`index.html` restores `yj-mode` through the synchronous `components/mode.js` script before stylesheet paint, preloads Montserrat and loads `editorial.js` as an ES module. Storage reads/writes are guarded. `editorial.css` imports `tokens.css`, `base.css`, and the Chrome/Home/Work/Life/Magnets/Dialog component stylesheets.

`editorial.js` imports the retained global content/localization/magnet files and composes the page modules. `components/routes.mjs` parses fragment routes; `components/site-chrome.js` renders the small wordmark, mode/language controls and one contact footer. Work/Life enter with the shared fade/upward-slide motion. Resume, project and destination details use the shared semantic dialog with focus return. Contact is direct email in the footer; the old Contact popup is removed.

The active routes are `#home`, `#work/<section>`, `#life/<hobby>` and `#life/travel/collection`. Examples: `#work/real-estate`, `#work/projects`, `#work/skills`, `#work/education`, `#life/reading`, `#life/wellness`. Legacy `professional` and `personal` fragments are accepted as aliases. Native browser back/forward and deep links remain part of verification.

## Homepage

`home.js` builds one fixed-viewBox SVG. `components/arc-model.mjs` provides the eight touching annular sectors, their scene rectangles/centers, and the distance-based Dock formula. Clipped scene backgrounds and unclipped matching figure cutouts use the same coordinate transforms. Left-half tiles represent Real Estate, Sales & Marketing, Data & Analytics and Education; right-half tiles represent Coffee, Cooking, Photography and Travel. Sales & Marketing uses the approved side-facing dashboard presentation, and Photography uses the seated-on-steps alternative. Figures paint from the outer edge toward the center on both sides; interaction temporarily promotes the closest figure and restores this resting order afterward without moving the keyboard-focused link.

Pointer/focus interactions activate a half, dim the opposite half and show a compact tooltip. Empty-space activation locks a half for touch use. Keyboard-focusable tiles navigate to the corresponding content. `components/typewriter.js` animates the homepage greeting and Work/Life accent lines, cancels stale timers on route replacement, and immediately shows final text for reduced motion.

## Work and Life

A cover transition carries the selected illustration into the page. Each chapter has its own line drawing, movement and particle path in the active palette. Photography loads five existing local thumbnails on entry. The chart marks are decorative and separate from dashboard data. Section changes use a shorter version and keep the section navigation available. The timing tokens live in `tokens.css`, the geometry in `components/particle-fields.mjs`, and the ink drawings in `components/chapter-print.mjs`. Direct links, scrolling and open dialogs stay immediate. Keyboard, pointer and wheel input can interrupt the motion. Reduced motion skips the particle and film animations. Use `?pace=study#home` for a slower preview.

Projects opens with the sales dashboard and Oura × Muse. Walmart leads the four academic team projects in both languages.

`components/work.js` presents four sourced roles with concise result-focused bullets, four academic projects, three skill groups and both degrees. Employment details come from the résumé and LinkedIn. The four interactive academic projects use the team materials and aggregate checks documented in [the course project notes](../docs/implementation/academic-studies.md). Keep Deloitte’s retention result qualified as estimated and distinguish Kuaishou’s two GMV-growth contexts.

Life presents Coffee, Photography, Travel, Cooking, Music and Wellness. The 16 photographs supplied by Ying on December 19 are grouped in three rolls. The travel album references 14 of them, including a Seattle daylight and evening pairing. Swipe the contact sheet or use its arrows to change rolls. Opening a frame shows the entire photograph at its original aspect ratio. Left and right keys also work within the sheet and viewer.

The original Health through data note sits alongside an interactive Oura × Muse case study. The case uses fictional readings and locally scripted summaries. It has no Oura credentials, personal screenshots, live Muse request or persistent journal. The 14-day view demonstrates a missing night as a gap omitted from the averages.

In Music, open the sleeve, drag the disc horizontally or use the arrow keys. Track selection is quiet while paused. The rotating record and moving needle respond to Spotify playback events. The alternate prints are original playlist artwork. The theme control uses a circular view transition and preserves the current page. Reduced motion skips the animation.

Travel opens the walnut frame with eleven individual destination magnets. The stamp book uses the same visit order stored on this browser under `ying-travel-magnets-v1`. Reopening a destination keeps its number. All eleven stamps unlock a postcard with the first and last stops on its reverse. With storage blocked, the collection lasts until the page reloads.

`magnet-art.js` retains the original artwork. The footer preserves `ying.jin0830@gmail.com`, Resume, GitHub and LinkedIn. Resume opens the rendered preview of the exact supplied PDF, with a top-right download; regenerate the preview if the source PDF changes.

## Fonts and illustrations

All interface type uses the Montserrat stack defined once in `tokens.css`. The self-hosted Latin variable WOFF2 is about 35 KB, comes from the official Google Fonts distribution and retains its OFL license. It is preloaded and uses `font-display: swap`. Do not request the old serif/Chinese display assets as independent site families.

The homepage uses paired `_full.webp` and `_cut.webp` files under `assets/illustrations/cover-approved/`, registered on identical 1024 × 1536 canvases. Six source PNGs come from the unchanged `published-style-review/approved/` set. Sales & Marketing selects the approved `sales-marketing-side-presentation-v1.png` and serves the `sales-marketing-presentation` full/cut pair. Photography selects `photography-seated-steps-v2.png` and serves the `photography-seated` pair. Both selected alternatives live under `published-style-review/alternatives/`. Data & Analytics keeps its original standing artwork. The original eight-scene gallery, front-facing Sales & Marketing assets, standing Photography assets and seated Data alternative remain unchanged and available.

Backgrounds use quality-92 WebP without resizing; cutouts use lossless WebP, with exact alpha and visible RGB verified against the generated PNG derivatives. The generated extraction can differ slightly in hair/texture from the scene. See the cover directory’s README and manifest for selected-source provenance and regeneration.

Work’s Education and Life’s Coffee, Cooking, seated Photography and Travel share the corresponding approved 1024 × 1536 WebP pairs. Their dimensions reserve layout space and keep the full/cut layers registered; Life uses the image’s intrinsic aspect ratio. Wellness and Music use individually confirmed additional scenes from `published-style-review/additional/`, encoded to `inner-approved/` by `scripts/prepare-inner-art.py`. The encoder validates approval flags, source hashes, dimensions and visible RGBA. Wellness uses the approved standing stretch scene, and Music uses the approved cross-legged rug scene; unapproved drafts remain outside the runtime. Old reference files and Travel’s wooden frame/magnets remain intact.

Interface colors, type, spacing and general motion durations belong only in `tokens.css`. Component styles reference custom properties. Preserved illustration/magnet pigments are artwork rather than separate UI themes. No inline base64 images or rounded/shadowed interface cards.

## Validation and publication

```sh
node --test prototype/tests/*.test.cjs
```

Keep existing content/localization tests and the new arc geometry/routing tests. Browser QA must include 1440, 1024 and 390 px widths, dark/light modes, no horizontal overflow, name readability, hover/focus/touch activation, keyboard routing, mode persistence, reduced motion, bilingual content and Travel. Reserve image dimensions and the SVG viewBox; verify layout shift after font loading.

WCAG AA contrast in both modes and Lighthouse accessibility ≥95 are requirements to measure. Do not state a Lighthouse score without running the audit, and do not equate viewport simulation with real-phone or Safari testing. Store local screenshots/harnesses under ignored `qa/`; the pre-arc snapshot is `qa/archives/editorial-before-arc/` and is not loaded by the site.

Do not push to the auto-deploying branch or publish until Ying approves the local effect. The existing GitHub Actions workflow deploys `prototype/` from `editorial-flat` only after its checks pass.

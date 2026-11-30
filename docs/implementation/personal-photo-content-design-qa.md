# Personal photo content QA — 2026-11-29

final result: passed

Approved scope: character-preserving Personal preview and curiosity copy, lightly adapted real photo content and reusable library. Original figures remain primary scene elements. No publication, commit or push.

## Source, implementation and comparison

Source visual truth: accepted `personal-character-preview/03-coffee-tiramisu-composition.jpg` under the shared visualization root `/Users/jinying/.codex/visualizations/2026/11/26/01a21572-1515-7fc0-a303-81f79ad7f232/`. It shows the original apron character beside a tiramisu cutout receipt. Main structure is the existing six-character Life page. User explicitly rejects the earlier object-only overview.

Implementation: http://127.0.0.1:4177/#life and #life/cooking, runtime18.0-personal-content. Evidence directory: same visualization root, `personal-photo-content-2026-11-29/`.

Source and live Coffee images are both1440×1000native screenshots, English/light, first receipt01/06, same CSS viewport and screenshot pixel density. Combined input `12-approved-current-comparison.jpg` normalizes both to the same displayed width. Focused input `13-focused-figure-comparison.jpg` shows454×530regions from source/live at native1:1scale (x454,y180). The figure's full pose and first receipt are directly comparable; no image editing was used to create the comparison. Native current views `10-drinks-desktop-final.jpg` and `11-cooking-desktop-final.jpg` were also opened at full size for readable text and asset inspection.

## Findings and fidelity surfaces

No remaining actionable P0/P1/P2 visual findings. Expected content changes: Coffee & Drinks title wraps to two lines; actual coconut/matcha/cocktail images replace the sample tickets; source captions can add about one text line of card height. Card/group hierarchy and original figures remain intact. Cooking retains the original book and figure, with real P06 noodles, a bounded menu and concise scroll cue.

- Typography: retained Montserrat and shared display/chapter/body/meta roles, weights, leading, tracking and bilingual fallback. Existing Music/Projects font exceptions unchanged. No new UI font literals or color/spacing layer.
- Spacing/layout: existing alternating chapters, shared frame, receipt rail, physical menu pages, navigation and figure placements. First cutout keeps its approved overlap. Nine dish names scroll within132px;44pxminimum controls stay individually reachable. No new object grid or window/iframe frame.
- Colors/tokens: existing light/dark UI, paper/ink, accent, focus and materials retained. Added only cutout scale/menu-height tokens. Visual readability checked; this is not a new exhaustive contrast audit.
- Image quality: all6original figure files and every original actor CSS rule unchanged. All78protected hashes and81previousWebP hashes match. P12servingcutout640×800RGBA WebP retains the native approved PNG/provenance; P14receives an upright4:5light edit retaining the actual glass/hand/mint/ice and source/master/provenance. Photos fit their containers and reserve dimensions; no character was regenerated.
- Copy/content: exact approved opening A curious life, still unfolding. / 保持好奇，持续展开。 Current interests are explicitly partial. Six real drink entries and nine dishes use user-confirmed names, notes and photographs. P04is corrected to matcha coconut water; P13/P14names are original designer names requested by Ying, with only supplied ingredients. P15same-drink variant remains library-only. No invented recipes, prices, dates or personal achievements.

## Interaction and responsive evidence

In-app Chromium viewport simulation1440×1000,1024×768,390×844,320×640 and short1440×720. English/light and Chinese/dark inspected; no document horizontal overflow. Normal vertical scrolling reveals full chapters.

All9menu choices: selected title, image/alt, data-life-object and native dialog title/image match. Original-photo and AI-edited notes switch with the selection in both menu and detail. Native keyboard Enter selects the final menu item, Tab reaches its photo, Enter opens the matching dialog and Escape restores focus. Exactly one dish has aria-pressed=true; menu controls are at least44px.

All6drink details match their real sources; pomelo/brandy/mint/lime and white-rum/coconut-water/mint/pineapple captions verified. P12detail uses the actual photograph instead of the cutout. Receipt navigation reaches both ends, returns01/06with Previous disabled at0, and remains native touch/keyboard/drag capable. One rapid automation click reached a control after it became disabled during smooth scrolling; fresh state confirmed the expected0boundary, not an application error.

Chinese320pxcocktail dialog has0horizontal overflow and shows the uprightP14photo/recipe. Native menu at320px has232pxcontent width and130pxscroll area. Six figures and Travel's11destinations+exploring remain in DOM; protected Music/Travel/Home/Work source files are unchanged. Current browser warning/error log empty.

## Source review and automated checks

One fresh scoped review: noCritical/Minor, twoImportant findings. Both fixed in one pass: corrected P04public catalog/worksheet with Ying's clarification; made image-edit attribution selection-aware. Existing semantic tests failed2/10for the old public name/missing edit note, then passed10/10. Final full suite88/88passes; syntax and git diff --check pass. No new mirror tests for the reversible content change.

Library:35photos,14namedrecords including one variant,13unique named records used,83WebPfiles. Categories drinks/coffee,drinks/cocktails,cooking; mixed breakfast collections reference one physical file. P08excluded. Pending names stay in the library and off the page. Raw historical provenance is preserved; latest user approval/corrections are recorded by the manifest/design contract.

Physical device: not tested. Safari: not tested. Lighthouse: not run. Reduced-motion behavior remains existing; no new animation and no new browser media-emulation claim. Spotify playback and unrelated dialogs not repeated; existing state/motion tests pass.

- [x] Source/current full and focused visual comparison.
- [x] Real data/source/deduplication checks.
- [x] Viewports, locales, themes, selection, native dialogs and keyboard.
- [x] Existing88tests, original asset integrity and fresh scoped review.
- [x] Local preview only; no publication.

Material archive: local ZIP CRC/inventory verified (83WebP); return the direct filesystem artifact link. Shell HTTP verification was unavailable under the sandbox; site rendering itself was verified in the in-app browser.

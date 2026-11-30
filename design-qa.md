# Personal image fixes QA — 2026-11-29

final result: passed

Scope: user's two reported defects only. No publication. Runtime18.1-drink-cutouts; existing styles/tokens/figures unchanged.

## Reproduced defects

1. Only1of6drink tickets had a transparent source; the remaining5were ordinary full-context photographs. The renderer selected sources correctly, but material preparation was inconsistent with the approved P12look.
2. P07cooking/detail selected its original1600×1200sideways photo. Actual candle and birthday text pointed sideways. Prior QA checked item/data binding but missed both visual defects.

## Fixes and post-fix evidence

Five photo-based transparent derivatives now join the original unchanged P12cutout. All6ticketimages are640×800RGBA with transparent corners/background; identical existing cutout CSS applies. Native PNGs/full prompts/source hashes retained. Full-context drink photographs still open in details. P07uses the upright1086×1448AI-assisted sibling in both menu and dialog, with original sideways source preserved. Nothing was embedded or redrawn as CSS/SVG art.

Evidence: `/Users/jinying/.codex/visualizations/2026/11/26/01a21572-1515-7fc0-a303-81f79ad7f232/personal-photo-fixes-2026-11-29/`.

- `01-tiramisu-before.jpg`: initial defect.
- `02-tiramisu-menu-fixed.jpg`, `03-tiramisu-detail-fixed.jpg`: upright candle/text and matching source in both views.
- `04-drinks-first-three-fixed.jpg`, `05-drinks-last-three-fixed.jpg`: actual first/last groups inspected, all six glasses have the same frameless photo-cutout treatment; real glass shapes/colors retained.
- `06-drinks-1024-zh-dark.jpg`, `07-tiramisu-phone-fixed.jpg`, `08-drinks-phone-fixed.jpg`:1024×768and390×844Chinese/dark checks. Desktop1440×1000English/light. No horizontal overflow. Phone coffee figure140×210matches original.

Native source/outputs were opened before integration. Original P12serving/cutout byte hash is unchanged. All83previousWebPfiles and protected artwork/CSS/tokens/source hashes match. Drink full-photo P14dialog retains p14-edited.webp; P07dialog and selected menu both resolve p07-upright.webp with natural1086×1448dimensions. All6new/retained receipt images loaded.

An initial local validation over-required alpha max255. Native PNGs have0–255alpha; all six resizedWebP, including the old approvedP12, have0–254alpha. Corrected the validation to check actual alpha channel, transparent background/corners and visible subject. No asset was altered to satisfy that check.

## Visual surfaces and interaction

Typography, whitespace, colors/tokens, art registration and original figure scales are unchanged. Source-specific drink appearance remains natural; uniform treatment means transparent material/canvas/placement, not forcing identical cups or ingredients. P07upright photo is an AI-assisted derivative, not claimed as a lossless pixel rotation. No new names, recipes, text or behavior. Existing carousel still scrolls through6tickets, and native details/close/focus operate. Menu selection and full-photo detail tested for P07on desktop and phone. No new test files for reversible asset changes;88existingNode tests pass, syntax and diff checks pass.

Physical device: not tested. Safari: not tested. Lighthouse: not run. Reduced motion and Spotify behavior unchanged, not re-exercised. Original human figures, Travel magnets, Home and unrelated content are untouched.

Reusable library now has89WebPfiles plus native masters/provenance. Local v3ZIP integrity verified; old archives retained. No commit/push/publication.


## Follow-up: glass-cup strawberry matcha and Ying's Bar

Runtime18.2-strawberry-bar. User clarified that the missing drink includes a glass-cup version. P23is the actual glass tumbler + glass straw beside a cake roll; it is now the one strawberry matcha receipt. P17takeaway photo/cutout stays in the named reusable library and does not duplicate the receipt. Root cause was unnamed metadata excluding the drink from the generated catalog and explicit receipt list. Names are user-confirmed, short captions describe visible layers. No other pending names were inferred.

Both new transparent derivatives and native PNG/full-prompt/source-hash records are in drinks/coffee/source. P23receipt uses p23-cutout.webp at640×800; the actual full p23-original.webp remains its detail photo. P13/P14receipt headings use exact Ying's Bar via item metadata; café receipts retain Ying’s Café. No CSS, token, figure, route or interaction logic changed. Library now91WebP,16named inventory records,15nonduplicate catalog records and14unique photos used on the website.

Verification:88existingNode tests pass; git diff --check passes. All370protected pre-change CSS/artwork/previousWebP hashes match. Actual browser1440×1000English/light and1024×768Chinese/dark show7loaded transparent receipt images with the correct two bar headings.390×844Chinese/dark full-photo detail displays the glass-cup photo and 草莓抹茶拿铁 title; carousel navigation works without horizontal document overflow. Native close/Escape tested. Browser warning/error log empty. Physical device, Safari and Lighthouse not tested. Local only; no commit/push/publication.

Proof screenshots: /Users/jinying/.codex/visualizations/2026/11/26/01a21572-1515-7fc0-a303-81f79ad7f232/strawberry-matcha-bar-2026-11-29/ (01desktop receipts;02full-photo detail;03tablet;04phone detail;05phone rail;06final desktop). Existing v3ZIP predates this follow-up; current reusable project folder includes both new assets and provenance.

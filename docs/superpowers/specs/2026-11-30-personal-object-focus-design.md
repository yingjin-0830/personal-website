# Personal object focus and interaction design

Ying approved the Coffee/Travel composition and interactive local study on 2026-11-30 with “可以，你做吧”. This is authorization to implement that reviewed direction locally. Publication still requires approval of the implemented preview.

## Intent and scope

Give the original people, receipts, contact sheet, wooden magnet frame, kitchen menu, record and notebook the primary visual space. Use approximately 23% copy / 77% object columns on desktop, compact chapter introductions and earlier object visibility on phones. Preserve all six continuous chapters, navigation, hash aliases, source text/localization, photos, original figure dimensions and the full Travel collection. Keep the page introduction compact; retain LIFE as its page identity and all approved introductory wording.

## Approaches and selection

1. Keep the previous paragraph-led presentation and reduce only column width. This increases line wrapping without improving the reading rhythm.
2. Compact title/one-line introductions beside the existing scene; offer the original longer text through an accessible native disclosure. Ying selected this object-led direction in the reviewed study.
3. Replace the page with separate topic screens. This was discussed but is not needed to deliver the selected composition. Keep continuous browsing.

## Interaction contract

- Receipts, photographs, selected kitchen dishes and magnets open existing native details through a short movement from their original image. Close returns the object to its source when still visible. Preserve the actual full photo in existing detail content and image attribution.
- The source layout remains fixed; a temporary decorative image travels in the modal's top layer. After movement, restore the destination and remove the decorative image. The source remains picked up while the matching modal is open, as in the approved interactive study; restore it when that session ends through close, cancellation, route or language change. Repeated close, Escape, quick open/close and detached sources cannot leave hidden images or close a newly reused dialog.
- Use existing 350ms/easing tokens for the object movement and 200ms for dish-image changes. Selected menu text and state update immediately; only the latest decoded image may animate. Do not animate initial menu restoration.
- Reduced motion uses final states immediately; changes to that preference settle active motion. Touch, keyboard, focus return and ordinary scrolling remain available.
- Keep Home's continuous bowl and figures, sourced results, Music's real-playback feedback, Travel's eleven destinations/exploring state and Resume unchanged.

## Implementation and review

All new interface dimensions/spacing/motion decisions go in prototype/tokens.css. Reuse the existing renderers, disclosures, dialog and ES modules. No framework, dependency, new artwork or base64 embedding. Check 1440, 1024, 390 and relevant short/narrow views in both languages/themes, plus modal cancellation and menu selection races. Other-page motion opportunities are recommendations until reviewed separately.

The work continues on the existing isolated codex/site-type-skills-timeline branch to retain the approved uncommitted typography/Skills/Experience changes. Leave main, deployment branches and the frozen baseline audit untouched. The explicit instruction above is implementation approval; no repeated execution-method or publication prompt is needed.

Phone verification refined the same selected composition: optional chapter stories follow their objects in both DOM and phone visual order, and the existing opening line is a native disclosure for the full original introduction. The compact desktop caption/story group stays beside its object. No original text is removed.

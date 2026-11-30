# Life object chapters — local preview

Implemented on `codex/life-object-chapters` from frozen baseline `ebccccf`. The user authorized local implementation and confirmed the Music direction on 2026-11-26. Publication remains unapproved.

Preview: http://127.0.0.1:4177/#life

Music: http://127.0.0.1:4177/#life/music

## Result

Six alternating object chapters preserve bilingual content, shared chrome, mode persistence and fragment routes. Coffee has six horizontally scrollable example receipts with details. Photography has a contact sheet and expanded-image detail. Travel retains the wooden frame, eleven destinations and exploring item. Cooking opens with beef noodles and supports selecting another dish. Wellness presents nutrition, health-data observation and a possible future in nutrition without claiming a qualification.

Music uses a generated paper sleeve, the unchanged approved listening character, a frameless native scroll region, consistent title/artist columns and a playlist-only serif. A fixed-size disc pocket contains transformed bounds while leaving the character unclipped. Clicking a song drives Spotify's official single-track iframe API. Its playback updates control rotation, pause and selected-row state. A pin state separates deliberate sleeve activation from transient hover/focus expansion. Escape closes the list. The native playback disclosure remains available; if Spotify fails, the external playlist link remains usable. No account application, credentials or autoplay were added.

Playlist titles/artists are a verified snapshot of the user's supplied seven-track playlist on 2026-11-26; they do not update automatically. Spotify served previews in the tested browser. Full playback depends on Spotify and the visitor's environment.

## Verification

- Automated: 50 Node tests, including carousel limits, drag lifecycle, safe URLs, bilingual details and real/stale/malformed playback state.
- In-app browser: 1440×900, 1440×720, 1024×768, 390×844 and 320×568. Also captured at the reference's 1487×1058 dimensions. No horizontal document overflow at the checked widths; 390px also checked during rotation near 45°.
- Music: actual custom-row playback, sixth/seventh track selection, native-first playback, pause/resume, stable paused transform, wheel scroll confined to the list, disabled end controls, first sleeve click, Enter and Escape.
- Life: receipt controls/keyboard/end position, photo expansion, menu selection and matching detail, notebook details, magnet details, modal Escape/focus restoration, Chinese/light mode and route/language lifecycle.
- Shared: homepage eight-sector rendering; old `professional`/`personal` aliases; Resume preview/download controls; direct Music route.
- Console: no errors or warnings captured in the final local browser session.
- Reduced motion: source reviewed; no forced browser emulation performed. Existing global final-state rules and Music's explicit animation/transition rules remain in place.
- Physical-device, Safari and Lighthouse testing: not performed. No Lighthouse score claimed.

Generated sample food/photographic imagery is labelled in the page/details. Asset source files, hashes, dimensions, alpha encoding and licenses are retained. The baseline audit, original approved scene pairs, homepage art, Work content, `main` and deployment branch were not changed.

See `design-qa.md` for source/implementation comparison evidence and iteration history.

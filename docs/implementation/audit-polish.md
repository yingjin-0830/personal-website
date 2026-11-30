# Audit follow-up — 2026-11-27/28

User approved the screenshot-based audit recommendations. Runtime preview: 16.4-audit-polish. Local only; no commit/merge/push/publication.

Playback root cause: a real owned Spotify preview finished with position=29713,duration=29713,isPaused=false,isBuffering=false. The old predicate ignored the endpoint. The matching regression now stops state and disc. Explicit pause, stale/end guards, invalid input handling and provider-confirmed restart are covered. The API loader retries after script failure/timeout; a command wrapper never commits a failed loadEntity switch. Late initialization/disposal and failure recovery remain scoped to the mounted component. Native complete preview, replay and immediate pause were verified.

Reference: [Spotify iFrame API methods and playback events](https://developer.spotify.com/documentation/embeds/references/iframe-api). Its documented duration/position fields are interpreted with the actual captured endpoint above; no fixed 30-second timer fabricates playback.

Home uses one persistent Work/Life anchor pair, desktop overlay/phone flow, with label-in-name and eight visible phone chapter links. A resize-focus failure was reproduced before consolidating the duplicate responsive anchors; the unified pair preserves focus in the browser. The arc geometry, all image pairs and stack behavior stay intact.

Sourced contribution and demo labels were moved into the case introduction/preview eyebrow. Resume has direct Open PDF, original download and a wider Close target; Travel has one primary heading and a semantic section index. Academic outcomes, photos and credentials are unchanged pending the user's next content phase.

Validation: 88 tests, entry/controller syntax checks, diff check and source image hashes/dimensions. Approved art, magnets, résumé and frozen audit have no baseline diff. Fresh review findings were reproduced and fixed in one pass. See design-qa.md for actual browser captures and limits.

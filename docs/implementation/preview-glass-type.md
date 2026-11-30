# Preview/glass/type implementation

Local preview version: 14.1-glass-type.

Static preview: `work-preview.mjs` and reproducible tiny `preview-data.mjs`, calculated from retained source CSVs by `scripts/prepare-work-sample.py`. No nested controls or asynchronous mini-app.

Navigation: `work-navigation.js` captures the painted indicator before route replacement, translates it after scroll containment and uses built-in Web Animations. Resize/font-ready and reduced-motion lifecycle are disposed safely. Real fragment links and aria-current provide fallback semantics.

Case: prepared source dates feed monthly/cumulative figures; visible month labels/values, month selection, floor/unit disclosures, count/value filtering and language snapshots. Per-project chart scroll survives updates, selected months remain visible on resize. Complete new screenshot assets preserve original files and provenance.

Typography: tokens define consistent display/chapter/item/lead/body/control/metadata roles. Cascade fixes retain actual 13px method text and disclosure text. Photography follows the common Life chapter scale.

Validation: 72 Node tests, syntax checks, diff check, source hashes, current browser screenshots and one fresh code review. Details and actual environment limitations: root design-qa.md.

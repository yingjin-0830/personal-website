# Approved site typography, Skills and Experience

Ying approved implementation on 2026-11-30 after reviewing the typography study, soft-color Skills cards and the final open Experience timeline. Implement locally; publication is not authorized.

## Design

- Skills: three equal capability cards, without 01/02/03 labels. Applied AI uses a muted sage tint, Data & analytics a blue tint, Business & product thinking a warm clay tint. Retain the existing descriptions, tool keywords, evidence links and expandable complete toolset. Use matching low-emphasis keyword outlines and no shadows.
- Experience: a thin continuous chronological line with small nodes. Use small date labels, an explicit bilingual Current label on the present role and restrained emphasis within existing results. Keep the content open and unframed. No large colored role backgrounds, borders or surrounding cards. Company is the primary item heading, role the secondary heading. Preserve all source claims, qualifiers, dates, destinations and role-detail controls. Keep the overall 10+ projects contribution distinct from tracking across six projects/nearly 1,000 units.
- Typography: Montserrat for branding and page/display titles; the existing self-hosted Source Sans 3 for reading content and controls throughout Work, Life, details and dashboard. Use one coherent semantic scale: content headings at 600, body at 400 with comfortable leading, 14px supporting text, and existing display scale. Compact cards can retain the 16px body role. Chinese shares the roles with PingFang SC/Microsoft YaHei sans-serif fallbacks. Music digital track titles join the content family; source fonts and artworks remain preserved in the asset library.
- Home: retain the exact continuous eight-sector bowl, all approved people, matched full/cut pairs, sizes, ordering, pop-out registration, interaction and responsive navigation. Display type remains Montserrat.
- Preserve Projects composition, Education structure/logos, all six Life character/object compositions, photos, Travel magnets, bilingual content, routes, dialogs, resume bytes and playback behavior.

## Approaches and decisions

The earlier uniform numbered Skills columns were rejected in favor of soft capability cards and keywords. The large colored Experience cards were explicitly rejected; use the approved open timeline with color limited to dates, nodes and a few current-role result values. Coordinate type roles globally rather than replacing every text role with one font/size.

## Implementation constraints

Use the current published-source checkpoint c910956 as the base; the older frozen tag remains untouched. This is a deliberate continuation of later approved work, not a reset to the initial audit. Buildless HTML/CSS/ES modules; no dependencies. All new palette/type/spacing decisions live in tokens.css, and component styles consume tokens. Keep iteration local on the managed worktree.

## Acceptance

Run the repository suite, verify bilingual capability links and timeline content/deep links, and inspect actual browser layouts at 1440, 1024 and 390px in both modes. Check Home's exact art/geometry source preservation and visible people, plus representative Life/details/dashboard routes under the shared type system. No horizontal document overflow or hover-only essential interactions.

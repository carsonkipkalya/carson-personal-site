# Typography and reading

Written against: commit `40b94c5` (chore: add project-level agent skills)

## Evidence chain
- Surface: all body copy and headings, governed by `src/styles/global.css`.
- Problem: `body { line-height: 1.2 }` (`global.css:48`) applies display line-height to paragraphs; `p { font-size: clamp(1.125rem, 2.5vw, 1.4rem) }` (`global.css:83-86`) is fine, but the 1.2 line-height makes long paragraphs (About, Services, project dialogs) cramped. Measured body line-height 19.2px on 16px base. Only `h1` gets `text-wrap: balance` (`index.astro:341`); other headings can wrap awkwardly.
- Design evidence: `src/styles/global.css:41-86`, `src/pages/index.astro:336-342`.
- Owner: `src/styles/global.css` typography section + `index.astro` hero h1 rule.
- Scope and affected surfaces: every paragraph site-wide (hero supporting, about, services, project dialogs, writing body, contact) and all headings.
- Uncertainty: exact line-height (1.5 vs 1.55 vs 1.6) is a taste call; 1.55 is recommended. Heading line-height 1.1 is fine and stays.

## Design decision
Treat 1.2 as a heading value, not a body value. Set body line-height to 1.55, keep heading override at 1.1, extend `text-wrap: balance` to h2/h3, and add `text-wrap: pretty` to paragraphs for better last-line wrapping. No font changes here (fonts are plan 06).

## Reuse
- Existing tokens: `--font-heading`, `--font-body`.
- Existing rules: `h1,h2,h3,h4 { line-height: 1.1 }` (`global.css:74-81`).
- No new tokens needed.

## Changes
1. `src/styles/global.css` (lines 41-86)
   - Change: `body { line-height: 1.2; }` → `line-height: 1.55;`.
   - Change: add `text-wrap: pretty;` to the `p` rule.
   - Change: extend `text-wrap: balance;` to headings by adding it to the `h1,h2,h3,h4` rule.
   - Preserve: font families, weights, sizes, heading line-height 1.1, paragraph font-size clamp.
   - Verify: rendered body line-height = 1.55× (≈24.8px on 16px); paragraphs visibly more open; no layout breakage in dialogs.

2. `src/pages/index.astro` (hero h1 block, ~line 336-342)
   - Change: keep `text-wrap: balance` (already present); no edit needed unless consolidating into global.css.
   - Preserve: clamp size, weight 700.
   - Verify: hero title wraps cleanly at all widths.

## Scope
- Inherit: all paragraphs and headings site-wide.
- Verify: dialog body copy (project/writing) still fits in 70svh scroll container; services list; about.
- Exclude: font loading (plan 06); letter-spacing; font-size scale.

## Validation
- Product: read the About and Services sections top to bottom on mobile; copy should feel unhurried.
- Interface: 1440/768/390; check dialog scroll heights unchanged enough to remain usable.
- System: no per-component line-height overrides introduced.
- Repository: `npm run build` → success.

## Stop conditions
- Stop if the user prefers 1.5 or 1.6; adjust the single value.
- Stop if dialog scroll containers become too tall (unlikely).

## Design documentation
- After acceptance: note body line-height 1.55 and heading 1.1 in `AGENTS.md`.
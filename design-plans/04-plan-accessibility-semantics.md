# Accessibility semantics and small UX fixes

Written against: commit `40b94c5` (chore: add project-level agent skills)

## Evidence chain
- Surface: homepage navigation, project/writing cards, hero socials, Myston, in-page anchors.
- Problems:
  1. No skip link; `<main>` has no id (`BaseLayout.astro:33`). Rendered `hasSkip: false`, `mainId: null`.
  2. Lighthouse `label-content-name-mismatch` on 4 card toggles (ProjectCard.astro:28-36, ExpandablePost.astro:18-26): aria-label "Open project details for …" does not contain the visible title.
  3. Broken heading order: `role="heading"` spans duplicate titles and create ghost headings; dialog titles are h2/h3 inconsistently; writing sub-sections are h3 under an h2 (acceptable) but the span adds a level-4 ghost. Rendered headings list confirms duplicates.
  4. Hero social labels are hover-only and overflow at 375px (`index.astro:414-434`): measured right edge 378 > 375 client width.
  5. `scroll-margin-top` too small (`global.css:121`): 5.5rem vs header bottom 7.5rem → anchors land under the header.
  6. Myston overlaps content 1200–1680px (Myston.astro:26 + container rule): 152px overlap at 1440px.
- Design evidence: rendered accessibility tree, Lighthouse audit, computed measurements, source.
- Owner: `BaseLayout.astro`, `ProjectCard.astro`, `ExpandablePost.astro`, `index.astro`, `global.css`, `Myston.astro`.
- Scope and affected surfaces: all pages (only one page), all card instances, header anchor targets.
- Uncertainty: Myston hide threshold (1680 vs repositioning) is a judgment call; 1680px is simplest and keeps the robot off phones/tablets/small laptops.

## Design decision
Fix semantics without changing visual design: add skip link + main id; align accessible names with visible labels; remove ghost headings and normalize dialog title levels; make social labels touch-visible and viewport-safe; correct scroll offset; and keep Myston out of the content column by raising its show breakpoint.

## Reuse
- Existing `:focus-visible` rule (plan 02) for skip link focus.
- Existing `Myston` media query pattern (`desktop = matchMedia("(min-width: 1200px)")` in myston.ts:1).
- No new components.

## Changes
1. `src/layouts/BaseLayout.astro`
   - Change: `<main>` → `<main id="main">`; add `<a href="#main" class="skip-link">Skip to content</a>` as first child of `<body>` (before Header) or inside header. Style `.skip-link` off-screen until focus.
   - Preserve: layout, metadata, font links.
   - Verify: Tab from page load lands on skip link first; activating it moves focus to main.

2. `src/components/ProjectCard.astro` (lines 28-36, 27)
   - Change: `aria-label={`Open project details for ${title}`}` → `aria-label={`${title}: open details`}` (visible title first). Remove `role="heading" aria-level="3"` from the title span (line 27 region) — keep the span as plain text; the dialog's `<h3>` (line 79) remains the heading.
   - Preserve: button behavior, dialog, animation binding.
   - Verify: Lighthouse `label-content-name-mismatch` no longer flags project cards; headings list no longer shows ghost level-3 spans.

3. `src/components/ExpandablePost.astro` (lines 17-27, 54)
   - Change: `aria-label={`Open writing: ${title}`}` → `aria-label={`${title}: open`}`. Remove `role="heading" aria-level="4"` from the title span. Change dialog title `<h2 id={titleId}>` (line 54) to `<h3>` for consistent nesting under the section h2.
   - Preserve: dialog structure, publication info.
   - Verify: writing card no longer flagged; dialog title is h3.

4. `src/pages/index.astro` (hero socials, ~lines 414-434)
   - Change: `.hero-social-label` — on mobile show inline: add a media query `@media (max-width: 639px)` making labels visible (opacity 1, position static, transform none) and add `max-width: calc(100vw - 2rem)` + `overflow-wrap: anywhere` to the base rule to prevent the 375px overflow.
   - Preserve: hover/focus reveal on desktop.
   - Verify: at 375px no horizontal scroll; social labels readable on phones.

5. `src/styles/global.css` (line 121)
   - Change: `scroll-margin-top: calc(var(--site-header-height) + var(--space-md))` → `calc(var(--site-header-height) + var(--space-2xl) + var(--space-sm))` (~8rem).
   - Preserve: section padding.
   - Verify: clicking #about etc. lands the heading fully below the fixed header.

6. `src/components/Myston.astro` (line 26) and `src/scripts/myston.ts` (line 1)
   - Change: media query from `min-width: 1200px` to `min-width: 1680px` in both the CSS and the JS matchMedia, so Myston only appears when the content column has a wide enough right gutter.
   - Preserve: all other Myston behavior.
   - Verify: at 1440px Myston is hidden; no overlap; at 1920px it shows in the gutter.

7. `src/layouts/BaseLayout.astro` (skip link styles) — add to global.css or BaseLayout style:
   - `.skip-link { position: absolute; left: -9999px; top: 0; z-index: 100; padding: …; background: var(--color-text); color: var(--color-background); }`
   - `.skip-link:focus { left: 1rem; top: 1rem; }`

## Scope
- Inherit: all card instances and all anchor targets.
- Verify: screen reader heading navigation (no duplicates, sensible order); Lighthouse a11y ≥0.99; mobile no horizontal scroll; anchor scroll offset.
- Exclude: dialog focus trapping (already handled via inert on main/footer); mobile menu (already has inert + Escape).

## Validation
- Product: tab through the page with a keyboard only; skip link works; cards announce title then "open details".
- Interface: 1440/768/390/375; check scroll offset and Myston visibility.
- System: no duplicate heading elements in the a11y tree.
- Repository: `npm run build` → success.

## Stop conditions
- Stop if removing `role="heading"` from card titles is judged to hurt the visual design (it does not change visuals).
- Stop if the user wants Myston visible at 1440px; then instead reposition it (more complex).

## Design documentation
- After acceptance: record skip-link and heading-level conventions.
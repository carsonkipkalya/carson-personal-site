# Design audit — homepage (single-page site)

Written against: commit `40b94c5` (chore: add project-level agent skills)
Audited surface: `/` (single Astro page, `src/pages/index.astro`) plus shared components `Header.astro`, `Footer.astro`, `ProjectCard.astro`, `ExpandablePost.astro`, `SectionHeading.astro`, `Button.astro`, `Myston.astro`, and `src/styles/global.css`.

Rendered evidence: desktop ~1000–1440px, tablet 768px, mobile 390/375px, Lighthouse (a11y 0.96, best-practices 1.0, SEO 1.0), console (0 errors), network (image sizes), computed styles, contrast calculations, accessibility tree.

## Design language
- Audited surface: homepage `/` and its shared component set.
- Design sources: none formal. No `DESIGN.md`. Governing sources are `AGENTS.md`/`CLAUDE.md` (dev instructions) and `README.md` (stale Netlify claim). Design intent lives only in conversation.
- Documented decisions: static Astro, minimal JS, plain CSS, content collections, no unnecessary dependencies, accessibility matters, voice rules (plain, first-person, specific, honest). Design freedom explicitly granted, including challenging color shades.
- Governing owners and consumers: tokens in `src/styles/global.css` `:root` (4 colors, 2 fonts, container, spacing). Component-scoped `<style>` in each `.astro`. Content in `src/content/*`.
- Explicit exceptions: none documented.

## Method
12 areas assessed: visual identity/direction; typography and hierarchy; palette/contrast/harmony; layout/spacing/composition; navigation and IA; every homepage section; copy quality/voice; project presentation/credibility; services presentation/conversion path; responsive/mobile; interactions/animations/accessibility; code structure/components/CSS/maintainability.

Findings are tiered: **Critical (P0)** blocks a credible launch; **Important (P1)** measurably harms quality; **Optional (P2)** is polish. Confidence reflects evidence strength.

---

## Critical (P0)

### C1. Body text line-height 1.2 makes paragraphs unreadable
- Surface: `src/styles/global.css:48` (`body { line-height: 1.2 }`); `src/styles/global.css:83-86` (`p { font-size: clamp(1.125rem, 2.5vw, 1.4rem) }`).
- Evidence: measured body line-height 19.2px on 16px base = 1.2. Headings already override to 1.1 (`global.css:80`). Long paragraphs (About, Services, project descriptions, dialogs) render at 1.2, which is display-line-height, not body-line-height. Verified in rendered output.
- Impact: dense, hard-to-read body copy; undermines the writing-forward personality of the site.
- Correction: set `body { line-height: 1.55 }` (or 1.6); keep heading override 1.1–1.15.
- Confidence: high.

### C2. Muted color `#678d58` fails WCAG AA for all small text that uses it
- Surface: `global.css:5` (`--color-muted: #678d58`); consumers: section labels (`global.css`/`SectionHeading`), nav links (`Header.astro:242`), tags (`ProjectCard.astro:341`), writing descriptions/types, contact card descriptions, hero social labels, footer.
- Evidence: measured 4.19:1 on `#162521`; 3.94:1 on card bg. Lighthouse `color-contrast` audit returned 21 failing nodes, all `section-label` and tags. WCAG AA requires 4.5:1 for normal text (<18pt / <14pt bold). These are 0.875rem (14px) non-bold → fail.
- Impact: low-vision and older users cannot read labels, nav, tags, descriptions. Systemic: one token change fixes ~20 surfaces.
- Correction: raise muted to `#74a063` (5.26:1 on bg, 4.96:1 on card) — keeps sage hue, clears AA with margin. (Plan 02.)
- Confidence: high.

### C3. Accent `#b7410e` fails contrast as a UI color and focus indicator
- Surface: `global.css:6`; `Button.astro:28-43`; `ProjectCard.astro:301-308`; focus rule `global.css:126-129` (`outline: 2px solid var(--color-accent)`).
- Evidence: accent on bg = 2.86:1 (fails UI 3:1). Hover `#e45011` on bg = 4.13:1 (passes large only); text on hover = 3.37:1 (fails). Focus ring uses accent → fails 3:1 for UI components.
- Impact: keyboard focus is not visible enough; non-text contrast failure.
- Correction: (a) focus ring becomes `--color-text` (`#e5f4e3`, 13.92:1); (b) add `--color-accent-hover` token (darker, `#9a3609`) so hover text stays readable (6.33:1); (c) keep rust for button fills where text-on-accent already passes (4.87:1). (Plan 02.)
- Confidence: high.

### C4. Hard-coded `#e45011` in two components instead of a token
- Surface: `Button.astro:43` (`.button:hover { background: #e45011 }`); `ProjectCard.astro:307` (`.project-link--primary:hover { background-color: #e45011 }`).
- Evidence: grep shows two literal occurrences; no `--color-accent-hover` token exists.
- Impact: drift; hover cannot be tuned in one place; contributes to C3.
- Correction: add `--color-accent-hover` to `:root` and replace both literals. (Plan 02.)
- Confidence: high.

### C5. Lighthouse `label-content-name-mismatch` on card toggles
- Surface: `ProjectCard.astro:28-36` (`aria-label={`Open project details for ${title}`}`); `ExpandablePost.astro:18-26` (`aria-label={`Open writing: ${title}`}`).
- Evidence: Lighthouse accessibility audit flagged 4 instances. Visible label is the title; accessible name is "Open project details for …", which does not contain the visible text as a substring → mismatch rule.
- Impact: screen reader users hear a different name than the visible label; confusing.
- Correction: make the accessible name start with the visible title, e.g. `aria-label={`${title}, open details`}` or use `aria-labelledby` pointing at the title element. (Plan 04.)
- Confidence: high.

### C6. Heading structure is broken: duplicate and out-of-order headings
- Surface: `ProjectCard.astro:27` (span `role="heading" aria-level="3"` title) + `:79` (`<h3>` same title in dialog); `ExpandablePost.astro:27` (span `role="heading" aria-level="4"`) + `:54` (`<h2>` title in dialog); `index.astro:178-221` (writing section h3 "Notes"/"Creative Work" under h2 "Notes and Creative Work").
- Evidence: rendered headings list: H1 → H2 (about) → H2 (projects) → SPAN[role=heading,level=3] → H3 → H4×4 → SPAN[role=heading,level=3] → H3 → … → H2 (writing) → H3 (Notes) → SPAN[role=heading,level=4] → H2 (dialog title). Level jumps: H2→level3 span→H3; dialog opens an H2 inside an H4 context.
- Impact: screen reader heading navigation is unreliable; "Notes and Creative Work" h2 then h3 then level-4 span.
- Correction: remove `role="heading"` spans (use a real heading outside the button or drop heading semantics for card titles); make dialog titles `h3` (project) / `h3` (writing) consistently; nest writing subheadings as h3 under the section h2. (Plan 04.)
- Confidence: high.

### C7. Services heading contradicts its own list
- Surface: `index.astro:155-170` (SectionHeading title="Landing pages" with list items "Landing page…", "Structuring your content…", "Full websites, when one page isn't enough", "CRM cleanup").
- Evidence: direct contradiction in user-facing content within the same section.
- Impact: visitors cannot tell what is actually offered; undermines credibility and the conversion path.
- Correction: either scope services to landing pages only (remove "Full websites"/"CRM cleanup") or rename heading to "Services"/"What I can help with" and keep the list. Requires user decision (brief P0 #2). Plan 05 implements the chosen option.
- Confidence: high (problem); correction depends on decision.

### C8. Placeholder Substack link and arbitrary date in writing entry
- Surface: `src/content/writing/the-travellers-codex.md` (externalUrl `https://example.com/replace-with-substack-url`, publishedDate `2026-01-01`, publishedOn "Substack").
- Evidence: link resolves to example.com; date is clearly fabricated; rendered "Originally published on Substack" links to example.com.
- Impact: broken outbound link; dishonest metadata; the whole "Creative Work" section currently consists of one placeholder poem.
- Correction: replace URL with real Substack URL, set a real date, or remove the entry. Requires user decision (brief P0 #1 and #3). Plan 05 implements the chosen option.
- Confidence: high.

### C9. Project titles forced to lowercase
- Surface: `ProjectCard.astro:244-246` (`.project-title { text-transform: lowercase; }`).
- Evidence: renders "Colkt Landing Page" → "colkt landing page", "Solen" → "solen". Proper nouns lose capitalization.
- Impact: reads as a stylistic affectation that conflicts with credibility and the honest, plain voice; also inconsistent with writing card titles (not lowercased).
- Correction: remove the `text-transform: lowercase` rule. (Plan 05.)
- Confidence: high.

### C10. Curly quotes inside `alt` text
- Surface: `src/content/projects/colkt-landing-page.md` artifact alt uses `“…colour…”` (smart quotes).
- Evidence: frontmatter string contains literal curly quotes; they render into the `alt` attribute value.
- Impact: screen readers announce "left double quotation mark"; alt text is noisy.
- Correction: replace with straight quotes or remove quotes. (Plan 05.)
- Confidence: high.

### C11. No skip link and `<main>` has no id
- Surface: `src/layouts/BaseLayout.astro:33` (`<main>` no id); no skip link anywhere.
- Evidence: rendered `hasSkip: false`, `mainId: null`. Keyboard users must tab through the whole header nav before reaching content.
- Correction: add `<a class="skip-link" href="#main">Skip to content</a>` in BaseLayout and `id="main"` on `<main>`. (Plan 04.)
- Confidence: high.

### C12. Horizontal overflow at 375px from hero social label
- Surface: `index.astro:414-434` (`.hero-social-label` absolute, `left: 50%; width: max-content; max-width: 12rem; transform: translateX(-50%)`).
- Evidence: measured at 375px client width: `span.hero-social-label` right edge 378 > 375; `scrollWidth` 378. The "Substack" label (longest) overflows.
- Impact: 3px horizontal scroll on small phones; the label is invisible (opacity 0) until hover, so the overflow is latent but real.
- Correction: constrain label to viewport (`max-width: calc(100vw - 2rem)` and `overflow-wrap: anywhere`) or hide labels below 640px. (Plan 04.)
- Confidence: high.

### C13. Myston overlaps page content between 1200–1680px
- Surface: `Myston.astro:26` (`right: max(2rem, calc((100vw - 1200px) / 2 + 2rem))`); `global.css` container at ≥1200 (`width: min(calc(100% - 30rem), 1200px)`).
- Evidence: measured at 1440px: container right edge 1185, Myston left edge 1033 → 152px overlap. At 1200px: 32px overlap. Myston is `position: fixed; z-index: 2`.
- Impact: the robot sits on top of project cards/content in the 1200–1680px range, obscuring content.
- Correction: either (a) hide Myston until ≥1680px (when container reaches full 1200 and the right gutter is large enough), or (b) reposition using the actual container right edge. Simplest: change media query to `@media (min-width: 1680px)`. (Plan 06 or a small CSS fix in plan 04.)
- Confidence: high.

### C14. Images have no dimensions → CLS; solen.png is 1.2MB
- Surface: `ProjectCard.astro:39` (`<img src={artifact.src} alt={artifact.alt} loading="lazy" decoding="async" />`); `public/images/projects/solen.png` 1,221,195 bytes; `solen-landing-page.webp` 458,000; `colkt-landing-page.webp` 191,312.
- Evidence: no `width`/`height` attributes; natural sizes 1536×1024 etc. Lighthouse CLS risk. No `srcset`.
- Impact: layout shift on load; 1.2MB PNG on a page that otherwise ships ~6KB JS.
- Correction: use Astro's `<Image>` component (built-in, no new dependency) for automatic optimization, dimensions, and srcset; convert solen.png to WebP/AVIF. (Plan 06.)
- Confidence: high.

### C15. No `site` URL, sitemap, canonical, Open Graph, or Twitter metadata
- Surface: `astro.config.mjs` (`defineConfig({})`); `BaseLayout.astro:18-29` (only charset, viewport, description, title, fonts, favicon).
- Evidence: no `site` property; no `@astrojs/sitemap`; no canonical/OG/Twitter tags in head.
- Impact: no sitemap for crawlers; social shares have no preview card; canonical URL undefined (risk of duplicate content if deployed to multiple hosts).
- Correction: add `site: "https://carsonkipkalya.com"` (or actual domain) to astro.config; add canonical + OG + Twitter meta to BaseLayout; optionally add `@astrojs/sitemap` (one dependency — needs user approval per no-unnecessary-deps rule). At minimum, static meta tags. (Plan 06.)
- Confidence: high.

---

## Important (P1)

### I1. Hero sentence has awkward commas
- Surface: `index.astro:35-37`.
- Evidence: "I study systems, build software, and spend a lot of my time reading about philosophy, and fiction." and "Right now, most of what I build is practical — software projects, and websites for small businesses and startups."
- Impact: chips at the otherwise strong plain voice.
- Correction: "I study systems, build software, and spend a lot of my time reading philosophy and fiction." / "Right now, most of what I build is practical: software projects and websites for small businesses and startups." (Plan 05.)
- Confidence: high.

### I2. Services copy/heading contradiction (see C7) plus "CRM cleanup" scope creep
- Surface: `index.astro:154-175`.
- Evidence: services promises landing pages, then lists "Full websites" and "CRM cleanup".
- Impact: unclear offer; conversion path muddied.
- Correction: decide scope; align heading and list. (Plan 05, gated on decision.)

### I3. Writing section overstates output
- Surface: `index.astro:177-222`; `src/content/writing/` contains one entry (a poem with placeholder URL).
- Evidence: heading "Notes and Creative Work"; only "Creative Work" group renders with one poem; "Notes" group is empty and hidden.
- Impact: section promises more than exists; the poem has typos ("isn't not unworthy", "Dance Davidly") and a placeholder link.
- Correction: either ship a corrected poem with a real URL and date, or remove the entry and rename the section to match what exists (e.g. "Writing" with a single piece, or hide until ready). Gated on user decision (brief P0 #3). (Plan 05.)

### I4. Body font loading: no preload, no self-hosting, large Fraunces axis range
- Surface: `BaseLayout.astro:25-27` (Google Fonts link with `Fraunces:opsz,wght,SOFT,WONK@9..144,400..800,50,1`).
- Evidence: font file covers 9–144 optical size and 400–800 weight with SOFT/WONK axes; `display=swap`; no `rel=preload`. FOUT on first load.
- Impact: CLS from font swap; large font download; render-blocking-ish (link is render-blocking CSS).
- Correction: add `rel=preload` for the font CSS or self-host subsetted fonts; reduce axis range to actually used (opsz 9–144 is needed for display/body, weights 400/500/600/700). At minimum, add `media="print" onload` swap pattern or `font-display` via URL param (already `display=swap`). (Plan 06.)

### I5. Social SVGs duplicated verbatim; icons coupled to array order
- Surface: `index.astro:41-113` (hero) and `index.astro:235-307` (contact) duplicate the three SVGs; `index.astro:26` (`const [github, x, substack] = socials`).
- Evidence: same path data appears 2× per icon; destructuring assumes array order matches icon order.
- Impact: maintenance hazard; renaming/reordering socials breaks icons silently.
- Correction: create `src/components/SocialIcon.astro` (or an icon map keyed by `social.name`) and render from `socials` data; remove positional destructuring. (Plan 07, optional.)

### I6. `bind-expandable-dialog.ts` uses module-level mutable state
- Surface: `src/scripts/bind-expandable-dialog.ts:9-10` (`let activeDialog`, `let previousOverflow`).
- Evidence: state shared across project and writing instances (both import the module once, so effectively singleton). Works because only one dialog open at a time is enforced, but the state is global and not reset on navigation.
- Impact: fragility if a second instance or a second page is added; hard to test.
- Correction: scope state per `bindExpandableDialogs` call (closure) or per dialog. (Plan 07, optional.)

### I7. Hero social labels are hover-only → invisible on touch
- Surface: `index.astro:414-434` (opacity 0 until hover/focus).
- Evidence: on touch there is no hover; labels never appear; icons alone (especially Substack) are ambiguous.
- Impact: mobile users cannot identify the socials.
- Correction: show labels inline (or always visible) below 640px, or add `aria-label` (already present) and accept icon-only. Recommended: inline labels on mobile. (Plan 04.)

### I8. No `color-scheme` declaration
- Surface: `global.css` (no `color-scheme`); `BaseLayout.astro` head.
- Evidence: computed `colorScheme: normal` (measured). Browser UI (scrollbars, form controls) defaults to light.
- Impact: minor visual inconsistency; native controls look light on a dark site.
- Correction: `html { color-scheme: dark; }` in global.css. (Plan 06.)

### I9. Nav active state not indicated; scroll-margin too small
- Surface: `Header.astro` (no active link styling); `global.css:121` (`scroll-margin-top: calc(var(--site-header-height) + var(--space-md))` = 5.5rem) vs header bottom at 7.5rem.
- Evidence: anchor targets land ~2rem under the fixed header.
- Impact: section headings hidden behind header on in-page navigation.
- Correction: set `scroll-margin-top` to `calc(var(--site-header-height) + var(--space-2xl) + var(--space-sm))` (~8rem) or measure header bottom. Active state optional. (Plan 04.)

### I10. `text-transform: lowercase` is a design decision encoded in CSS, not data
- Surface: `ProjectCard.astro:244-246`.
- Evidence: affects all project titles regardless of content.
- Impact: cannot vary per project; couples presentation to a global rule.
- Correction: remove the rule (C9) and, if the lowercase look is wanted for one project, handle in content. (Plan 05.)

---

## Optional (P2)

### O1. Container side padding grows to 30rem at ≥1200px
- Surface: `global.css:112-117`.
- Evidence: at 1440px container is 960px (240px gutters each side).
- Impact: very wide gutters on large screens; Myston collision (C13) is a symptom.
- Correction: consider capping gutters at 4–6rem and letting content reach ~1100–1200px earlier. Optional; affects composition. (No plan; revisit if desired.)

### O2. Index page is 685 lines with all section CSS in one file
- Surface: `src/pages/index.astro`.
- Impact: harder to maintain; but single page, acceptable for Astro.
- Correction: extract section components (`AboutSection`, `ServicesSection`, etc.) only if the file grows further. (Plan 07, optional.)

### O3. No tests, lint, or format; README claims Netlify with no config
- Surface: `package.json` (no test/lint scripts); `README.md`; `AGENTS.md`/`CLAUDE.md` symlink.
- Impact: hygiene; not a user-facing issue.
- Correction: add a minimal lint/format (Biome or Prettier) and update README. Optional, out of design scope. (No plan.)

### O4. `SectionHeading` h2 size clamp and project title clamp could be tuned
- Minor typography polish. (No plan.)

### O5. Contact heading "Let's Work Together" is slightly generic
- Surface: `index.astro:225-226`.
- Impact: small tone mismatch with the otherwise specific voice.
- Correction: e.g. "Get in touch" or "Contact". (Plan 05, optional.)

### O6. Stack lists include non-stack items ("VS Code", "Figma")
- Surface: project frontmatter `stack`.
- Impact: "Full stack" section lists tools, slightly inflated.
- Correction: trim to runtime stack; move tools to a separate "Tools" field or omit. Optional. (No plan.)

### O7. `aria-live="off"` on Myston terminal is fine; no change needed.
- Not a finding.

### O8. Reduced motion is broadly handled — good. Keep.

### O9. `backdrop-filter: blur` on header/nav/dialog may cost mobile performance
- Minor. (No plan.)

---

## Improve first

**C2 (muted contrast)** has the highest leverage: one token change fixes ~20 surfaces and the Lighthouse a11y score. It is also the single biggest accessibility defect. Pair with C3/C4 (focus ring + accent hover) in one color-token plan, since they share the same `:root` owner and the same review.

## Plans

| Plan | Findings | File |
|---|---|---|
| Color tokens, contrast, focus | C2, C3, C4, I8 | `02-plan-color-contrast-and-focus.md` |
| Typography and reading | C1, I4 (partial) | `03-plan-typography-and-reading.md` |
| Accessibility semantics | C5, C6, C11, C12, I7, I9, C13 | `04-plan-accessibility-semantics.md` |
| Content and identity | C7, C8, C9, C10, I1, I2, I3, I5? no, O5 | `05-plan-content-and-identity.md` |
| Performance and metadata | C14, C15, I4, I8 | `06-plan-performance-and-metadata.md` |
| Code maintainability (optional) | I5, I6, O2 | `07-plan-code-maintainability.md` |

Implementation is blocked pending user review of findings and the open P0 content decisions in `00-project-brief.md`.
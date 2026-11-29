# Color tokens, contrast, and focus

Written against: commit `40b94c5` (chore: add project-level agent skills)

## Evidence chain
- Surface: homepage `/` and all components consuming `--color-muted`, `--color-accent`, and the global focus rule.
- Problem: muted text `#678d58` measures 4.19:1 on `#162521` (3.94:1 on card bg), below the 4.5:1 required for the 0.875rem non-bold text that uses it; accent `#b7410e` measures 2.86:1, below the 3:1 required for UI components and focus indicators; hover `#e45011` gives 3.37:1 text-on-bg; Lighthouse `color-contrast` audit returned 21 failing nodes (section labels and tags).
- Design evidence: `src/styles/global.css:3-7` (tokens), `src/styles/global.css:126-129` (focus rule), `src/components/Button.astro:43`, `src/components/ProjectCard.astro:307`.
- Owner: `src/styles/global.css` `:root` color tokens + global `:focus-visible` rule.
- Scope and affected surfaces: every component that reads `--color-muted` or `--color-accent` (Header, SectionHeading, ProjectCard, ExpandablePost, index.astro hero/contact, Footer, Button). No component defines its own color.
- Uncertainty: the exact replacement shades are recommendations; the user may prefer a different hue as long as the contrast targets hold.

## Design decision
Keep the dark-green + cream + rust identity. Raise the muted sage to a shade that clears AA with margin, and split the accent's two jobs (button fill vs. focus indicator) so each can pass independently: keep rust for button fills (text-on-accent already passes at 4.87:1), move the focus ring to the text color (13.92:1), and introduce a darker accent-hover token so hover text stays readable. Add a `color-scheme: dark` declaration so native UI matches.

## Reuse
- `--color-muted`, `--color-accent` (existing tokens, values changed).
- `--color-text` reused as focus color (no new token needed beyond aliasing).
- New token: `--color-accent-hover` (replaces two hard-coded literals).
- New declaration: `html { color-scheme: dark; }`.
- Exemplar: `src/styles/global.css:1-7`.

## Changes
1. `src/styles/global.css`
   - Change: `--color-muted: #678d58` → `#74a063` (5.26:1 on bg, 4.96:1 on card bg).
   - Change: add `--color-accent-hover: #9a3609;` to `:root`.
   - Change: `:focus-visible { outline: 2px solid var(--color-text); outline-offset: 4px; }` (was `var(--color-accent)`).
   - Change: add `html { color-scheme: dark; }` (in the reset/base block).
   - Preserve: `--color-background`, `--color-text`, `--color-accent` values; spacing/typography tokens.
   - Verify: Lighthouse `color-contrast` audit passes (0 failing nodes); computed muted ratio ≥4.5 on both bg and card bg.

2. `src/components/Button.astro` (line 43)
   - Change: `.button:hover { background: #e45011; }` → `background: var(--color-accent-hover);`.
   - Preserve: transform, transition, reduced-motion block.
   - Verify: button hover text contrast ≥4.5:1 (cream on `#9a3609` = 6.33:1).

3. `src/components/ProjectCard.astro` (line 307)
   - Change: `.project-link--primary:hover { background-color: #e45011; }` → `var(--color-accent-hover)`.
   - Preserve: secondary link hover (muted bg) unchanged.
   - Verify: primary link hover text readable.

## Scope
- Inherit: all components reading the tokens (automatic).
- Verify: Header nav hover (muted→text), tags, contact cards, writing cards, hero social labels, footer, focus rings on every interactive element.
- Exclude: accent value itself (kept); no new color families; no light mode.

## Validation
- Product: keyboard tab through the whole page; every focus ring clearly visible; Lighthouse a11y ≥0.98.
- Interface: desktop 1440, tablet 768, mobile 390; verify no contrast regressions on card backgrounds.
- System: only `:root` defines colors; no component-level color literals remain except `rgb(...)` overlays (intentional).
- Repository: `npm run build` → success, no errors.

## Stop conditions
- Stop if the user wants to change the accent hue itself (rust → another color); that reopens C3 and needs a new plan.
- Stop if `--color-muted` change makes the sage too bright against the dark green in the user's judgment.

## Design documentation
- After acceptance: record the new token values and the focus-color decision in `AGENTS.md` or a future `DESIGN.md`.
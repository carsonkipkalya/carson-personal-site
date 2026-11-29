# Code maintainability (optional)

Written against: commit `40b94c5` (chore: add project-level agent skills)

## Evidence chain
- Surface: `src/pages/index.astro`, `src/scripts/bind-expandable-dialog.ts`, social data flow.
- Problems:
  1. Social SVGs duplicated verbatim in hero and contact despite `src/data/socials.ts`; `index.astro:26` destructures `[github, x, substack] = socials`, coupling icons/labels to array order.
  2. `bind-expandable-dialog.ts:9-10` uses module-level mutable state shared across instances.
  3. `index.astro` is 685 lines (markup + all section CSS).
- Design evidence: source inspection.
- Owner: `src/pages/index.astro`, `src/scripts/bind-expandable-dialog.ts`, `src/data/socials.ts`.
- Scope and affected surfaces: homepage only.
- Uncertainty: whether the icon duplication is worth a new component; low risk either way. This plan is optional and lower priority than plans 02–06.

## Design decision
Reduce duplication and coupling without changing output: introduce a small `SocialIcon` component keyed by `social.name`, scope dialog state per call, and leave section extraction until the file grows further.

## Reuse
- Existing `socials` data.
- Existing dialog binding API.

## Changes
1. Create `src/components/SocialIcon.astro`
   - Accept `name: "Github" | "X" | "Substack"` (or generic `name: string`).
   - Render the corresponding SVG (moved verbatim from index.astro).
   - Verify: output identical to before.

2. `src/pages/index.astro`
   - Change: replace positional destructuring with `socials.map(...)` rendering `<SocialIcon name={social.name} />` and labels from data; remove duplicated SVG blocks in hero and contact.
   - Preserve: class names, href, aria-label, target/rel.
   - Verify: build passes; rendered HTML equivalent (icon paths identical).

3. `src/scripts/bind-expandable-dialog.ts`
   - Change: move `activeDialog`/`previousOverflow` into the `bindExpandableDialogs` closure (or per-dialog) instead of module scope.
   - Preserve: open/close/animation/focus behavior.
   - Verify: dialogs still open/close one at a time; no regressions.

4. (Optional, deferred) Extract section components from `index.astro` — only if the file exceeds ~800 lines or a section is reused.

## Scope
- Inherit: hero and contact socials.
- Verify: no visual or behavioral change; build passes.
- Exclude: no new dependencies; no styling changes.

## Validation
- Product: social links still open correct URLs; icons identical.
- Interface: n/a.
- System: no positional array coupling remains.
- Repository: `npm run build` → success; diff shows only refactor.

## Stop conditions
- Stop if the refactor risks changing icon output; prefer leaving duplication.

## Design documentation
- After acceptance: note the SocialIcon component and the data-driven rendering.
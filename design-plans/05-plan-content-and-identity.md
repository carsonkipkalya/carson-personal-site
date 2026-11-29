# Content and identity

Written against: commit `40b94c5` (chore: add project-level agent skills)

## Evidence chain
- Surface: hero, services, writing, projects, contact sections and their content files.
- Problems:
  1. Services heading "Landing pages" contradicts list items "Full websites" and "CRM cleanup" (`index.astro:155-170`).
  2. Writing section ships one poem with a placeholder URL (`https://example.com/replace-with-substack-url`), a fabricated date (`2026-01-01`), and typos ("isn't not unworthy", "Dance Davidly") (`src/content/writing/the-travellers-codex.md`).
  3. Project titles forced to lowercase (`ProjectCard.astro:244-246`) — proper nouns lost.
  4. Curly quotes in colkt `alt` (`src/content/projects/colkt-landing-page.md`).
  5. Hero sentence awkward commas (`index.astro:35-37`).
  6. Contact heading "Let's Work Together" slightly generic (`index.astro:225-226`).
- Design evidence: source + rendered output.
- Owner: `src/pages/index.astro`, `src/content/projects/colkt-landing-page.md`, `src/content/writing/the-travellers-codex.md`, `src/components/ProjectCard.astro`.
- Scope and affected surfaces: homepage sections, one project entry, one writing entry.
- Uncertainty: three P0 content decisions are unresolved (see brief). This plan specifies both branches where needed so the executor can apply the chosen one.

## Design decision
Keep the honest, plain, first-person voice. Fix unambiguous copy and casing bugs now. Gate the scope/ship decisions on the user (brief P0 #1–#3) and specify both branches so no one has to re-derive the plan.

## Pending decisions (must be resolved before applying gated changes)
- D1. Substack URL: provide real URL, or remove the writing entry.
- D2. Services scope: landing pages only, or "Services" with the full list.
- D3. Poem: ship (corrected), or remove until ready.

## Reuse
- Existing `SectionHeading` component.
- Existing content collection schema (`src/content.config.ts`).
- No new components.

## Changes

### Unambiguous (apply regardless of decisions)
1. `src/components/ProjectCard.astro` (lines 244-246)
   - Change: remove `.project-title { text-transform: lowercase; }` rule.
   - Preserve: title font styling.
   - Verify: "Colkt Landing Page", "Solen", "Solen Landing Page" render with normal casing.

2. `src/content/projects/colkt-landing-page.md` (artifact alt)
   - Change: replace curly quotes `“…colour…”` with straight quotes or remove quotes.
   - Verify: alt text contains no curly quotes.

3. `src/pages/index.astro` (lines 35-37)
   - Change: hero supporting paragraph to "I study systems, build software, and spend a lot of my time reading philosophy and fiction. Right now, most of what I build is practical: software projects and websites for small businesses and startups."
   - Verify: renders as one sentence each, no stray commas.

4. `src/pages/index.astro` (lines 225-226) — optional
   - Change: SectionHeading title "Let's Work Together" → "Get in touch".
   - Preserve: section label "Contact".
   - Verify: heading reads "Get in touch".

### Decision-gated

5. Services section (`index.astro:154-176`)
   - If D2 = landing pages only: remove list items "Full websites, when one page isn't enough" and "CRM cleanup"; keep heading "Landing pages".
   - If D2 = full services: change heading to "Services" (or "What I can help with"); keep the list.
   - Verify: heading and list agree.

6. Writing entry (`src/content/writing/the-travellers-codex.md`)
   - If D3 = ship: fix typos ("isn't not unworthy" → "isn't unworthy" or "is worthy"; "Dance Davidly" → a clearer phrase; "You're alike, remember not your father's" → rewrite the line), set a real `publishedDate`, replace `externalUrl` with the real Substack URL (D1).
   - If D3 = remove: delete the file; the writing section will be empty — then also hide the section or rename. Recommend: keep section hidden via a guard or remove the section from `index.astro` until content exists.
   - Verify: no placeholder URL remains; `npm run build` passes with the collection (empty collection is fine).

## Scope
- Inherit: all project cards (casing), all hero readers (copy).
- Verify: services heading/list agreement; no example.com links; build passes with empty writing collection.
- Exclude: project descriptions/summaries (already strong); about section (no change); poem rewrite beyond typo fixes (user owns creative content).

## Validation
- Product: read hero, services, writing, contact top to bottom; voice stays plain and honest.
- Interface: n/a (copy only).
- System: content collection schema still validates.
- Repository: `npm run build` → success; grep for `example.com` in src/content → none.

## Stop conditions
- Stop if the user has not resolved D1–D3; apply only the unambiguous changes.
- Stop if removing the poem leaves an empty Writing section; confirm whether to hide the section.

## Design documentation
- After acceptance: record the services scope decision and the writing ship decision.
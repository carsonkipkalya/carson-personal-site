# Project brief (reconstructed)

No brief file exists in the repository. This brief is reconstructed from conversation history, `AGENTS.md`, `CLAUDE.md`, `README.md`, and the codebase. It governs the audit and any implementation that follows.

Written against: commit `40b94c5` (chore: add project-level agent skills)

## Purpose
- A personal home base for Carson Kipkalya: a single-page site that says who he is, shows selected work, offers services, and collects writing.
- Not an agency site and not a generic developer portfolio. Low-key, personal, exploratory.

## Audience
- Anyone curious: potential collaborators, small business / startup owners who might hire for landing pages, readers of the writing, and Carson himself as a record of work.
- No analytics or tracking are in place; success is not measured by conversion funnels.

## Personality / voice
- Plain, first-person, specific, honest about status (e.g. Solen "most of what I'd call a real lesson is still ahead of me").
- No marketing language, buzzwords, or unsupported claims.
- Curious, theory-and-practice, reading-heavy. Design and storytelling matter as much as code.

## Constraints
- Astro, static output, single dependency (`astro`), no integrations, no tests/lint/format, no CI.
- Prefer simple, explicit code: Astro static-first, minimal JavaScript, plain CSS, content collections, no unnecessary dependencies.
- Accessibility matters; verify contrast rather than assume.
- Content is authored in Markdown content collections (`src/content/projects`, `src/content/writing`).
- Dev server: `astro dev` (background mode per AGENTS.md).

## Design freedom granted
- The audit may challenge the current visual direction, including individual color shades, when recommendations have clear design reasoning.
- The critique is not limited to conformance with the existing design system; the design system itself may be judged inadequate.
- Rendered evidence (screenshots, responsive, mobile) is authorized.

## Open content decisions (P0, need user input before implementation)
1. Substack placeholder URL in `src/content/writing/the-travellers-codex.md` (`https://example.com/replace-with-substack-url`) — replace or remove the entry.
2. Services contradiction: heading "Landing pages" vs list items "Full websites" and "CRM cleanup" — scope services to landing pages only, or rename the heading and keep the list.
3. Whether the poem ("The Traveller's Codex") ships at all, given typos and placeholder link.
4. Accent color: keep rust `#b7410e` (fails contrast on background) or move to a higher-chroma accent. Recommendation in plan 02 keeps rust for button fills and changes focus ring to text color.

## Non-goals
- No new dependencies, no framework components, no CMS, no i18n, no dark/light toggle (site is intentionally dark).
- No rewriting the visual identity from scratch; refine, don't replace.
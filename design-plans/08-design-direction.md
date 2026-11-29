# Design direction — personal website (redesign proposal)

Written against: commit `5252404` (fix: make Myston responsive across desktop, tablet, and mobile)

## Status
**Proposal.** The redesign has not been implemented yet. This document is the design-direction artifact required before implementation. Implementation should follow this direction, not the previous audit-plan sequence.

## References inspected
- User-supplied reference image: `/home/carsonkipkalya/Pictures/em.png` — a three-state Myston study: larger cream rounded robot on desktop, smaller cream robot with a small red heart on tablet, tiny line-art launcher on mobile. Used as reference, not copied.
- Five reference sites, inspected in the browser at rendered widths and via computed styles:
  - `https://maggieappleton.com/`: warm near-black `#1c1b18`, warm grey text `#c2bfba`, huge Canela Deck serif statement ("Maggie makes visual essays about programming, design, and anthropology."), tiny sans nav, one pink accent used sparingly (logo mark + one link). **Theme-first identity.**
  - `https://ethanmarcotte.com/`: warm red/ink texture, serif statement paragraphs, underlined inline links, small two-line wordmark + fox mark, pill "Read more about me" button. **Practice-led homepage.**
  - `https://robbowen.digital/`: pale blue-white, centered composition, line-art portrait as hero character, "HIRE ME" with speech bubble top-right, serif "Hi, my name is Robb.", letter-spaced SCROLL label. **Availability immediately clear.**
  - `https://hakim.se/`: white, oversized serif self-description with one blue link accent, then a grid of clearly named projects with thumbnails. **Clear project names.**
  - `https://leerob.com/`: dark warm neutral `#1b1a19`, warm off-white `#e8e5df`, Iowan Old Style serif body, narrow ~600px column with wide side margins, hairline rules, underlined links, two-column notes list. **Minimal identity statement.**
- User-authored design systems used as taste reference:
  - `colkt-landing-page/css/styling.css` (`--color-primary: #C6F432`, `--color-secondary: #FF6B4A`, `--color-accent: #7CE0C3`, bg `#0E0F0C`, text `#F1F2E9`, muted `#A0A395`, fonts Bricolage Grotesque + DM Sans, line-height 1.6, section spacing 5rem).
  - Solen landing page (atmospheric, dark, editorial).

## Design principles extracted from references
1. **Statement-led hero.** Maggie, Ethan, Hakim and Lee all open with a first-person statement of what the person does — not just a name and a paragraph. The hero is the thesis.
2. **Availability is a design element, not a buried paragraph.** Robb's "HIRE ME" and Ethan's "working designer" make current practical work visible immediately.
3. **Narrow reading column + wide margins.** Lee's ~600px column with generous side space creates focus and calm; text is left-aligned, not centered.
4. **Hairline rules as structure.** Lee's "Bio" underline and section dividers, Ethan's underlined links: lines carry hierarchy without decoration.
5. **One accent, used sparingly.** Maggie's pink, Hakim's blue: a single accent appears in a mark and one or two links/CTAs.
6. **A character can be the hero anchor.** Robb's portrait occupies the hero centre. Myston should have a deliberate composed role, not be a floating overlay.
7. **Serif-led typography.** All five use serif for primary text; sans is reserved for small labels/nav. Within our identity, Fraunces can carry hero headings and statement text; IBM Plex Sans carries UI/small copy.
8. **Generous whitespace and large display type.** Colkt uses 5rem section spacing and 1.6 body line-height; references use large clamp-based headings.

## Additions found by comparing references against the earlier direction
The earlier direction missed these concrete ideas, now incorporated:
- Hero should be a **statement**, with the name reduced to a wordmark in the header rather than the hero headline.
- An explicit **availability line** near the hero ("Available for websites and landing pages").
- A **narrow reading column** (~48rem) with wide margins, instead of a wide 1200px container with large inner gutters.
- **Hairline rules** between sections, and underlined inline links, as the structural system.
- Projects should show **clear names + thumbnails** (Hakim), not lowercase titles hidden behind a uniform card kit.
- Myston should be the **character anchor** in the hero on desktop/laptop, with the already-implemented tablet/mobile launcher behavior retained.

## What's currently weakening the visual quality (revisited)
- Composition is still largely generic/centered-card-based rather than intentionally designed. Stages 1–2 fixed correctness (contrast, typography, semantics, Myston overlap), which is why the design did not visibly improve.
- Hero is centered, text-only, no character anchor; section treatments repeat (cards, lists, centered CTAs).
- Project presentation is uniform card treatment; no art direction variation.
- Content/copy still pending plans 05 (services heading contradiction, poem placeholder, etc.) — a redesign should not paper over those.

## Proposed visual direction (revised)
- **"Statement-led editorial field + character."** Keep the dark forest-green field (`#162521`), warm light text (`#e5f4e3`), rust (`#b7410e` fills; `--color-accent-hover: #9a3609`), muted `#74a063`. Rust remains a deliberate accent, never dominant.
- **Hero**: the name lives in the header wordmark; the h1 is a first-person statement in large Fraunces. Below: a small availability line, one supporting paragraph in IBM Plex Sans, a rust CTA and plain social links. Myston is the character anchor on the right on desktop/laptop.
- **Column**: one reading column `min(100% - 2rem, 48rem)` (768px), left-aligned, with wide side margins. This gives Myston its gutter and removes the 1200–1679px overlap without hiding him.
- **Rhythm**: sections separated by hairline rules, generous vertical padding (~6rem).
- **Projects**: editorial rows — thumbnail + clear title + summary + tags; details open in the existing dialog. No lowercase titles.
- **Services**: "Websites and Landing Pages" (approved decision), a statement plus rule-separated list and one CTA.
- **Writing**: pull-quote treatment for the single poem; no invented date; real Substack URL.
- **Contact**: quiet statement, email CTA, plain social links.
- **Links**: underlined in body copy; rust reserved for the CTA and one inline emphasis.

### Wireframe (desktop, ~1440px)
```
┌──────────────────────────────────────────────────────────┐
│  C.K.                                  About Work …     │
├──────────────────────────────────────────────────────────┤
│                                                          │
│   I study systems, build software, and read.   [Myston]  │
│   Available for websites and landing pages.              │
│   Supporting paragraph.                                  │
│   [ See selected work ]   GitHub  X  Substack            │
│                                                          │
│  ────────────────────────────────────────────────────      │
│  About          A Little Context                         │
│  ────────────────────────────────────────────────────      │
│  Work           Selected Work                            │
│   [thumb]  Project name — summary — tags                 │
│   [thumb]  Project name — summary — tags                 │
│  ────────────────────────────────────────────────────      │
│  Services / Writing / Contact                            │
└──────────────────────────────────────────────────────────┘
```
Alignment: left-aligned throughout; no centered card kit; sentence-case labels; no numbered markers (content is not a sequence).

## Quality gates for the redesign
- Preserve: stage 1–2 fixes (contrast, focus, typography, semantics, Myston responsive, scroll offset), Myston responsive behavior, content accuracy (decisions from plan 05), performance decisions (plan 06).
- Preserve: color direction (forest green / rust / warm light; rust accent), typography (Fraunces + IBM Plex Sans).
- Preserve: accessibility (Lighthouse 1.0 achieved at stages 1–2; keep).
- Do not reintroduce the `1680px` Myston hide (superseded by `5252404`).
- Do not revert stage 1–2 fixes.
- Do not proceed mechanically through plans 05/06/07 as primary roadmap.

## Implementation status
Approved by user after reference comparison. Implementation proceeds in focused commits; visual review at desktop/laptop/tablet/mobile is part of the work.

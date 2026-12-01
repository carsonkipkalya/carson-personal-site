# Redesign report — The Workbench

## What changed

The portfolio was rebuilt from the ground up as a dark editorial workbench.
The previous statement-led layout is superseded (`d3b69fb`); the service
section and its navigation item are gone; the homepage is no longer a hero
plus feature cards.

The site keeps its real content: three projects, one poem, the website
offer, the email address, and the existing expandable project/writing
dialogs. Nothing was invented, and no project, testimonial, metric, or
employment claim was added.

## Research

Twelve personal and creative sites were inspected in the browser:
rauno.me, paco.me, brianlovin.com, frankchimero.com, craigmod.com,
robinrendle.com, tomcritchlow.com, cassie.ink, jhey.dev, lynnandtonic.com,
sive.rs, bruno-simon.com. The full notes are in `09-reference-research.md`.

The useful findings for a site with three projects and one poem:

1. Thin content rewards an index of deliberate items, not a card grid.
2. One visual anchor (type, colour, or a single image) carries identity better
   than a pile of effects.
3. Asymmetry comes from margins, rails, and plates — not from centring.
4. With no portraits or office photography, project images need scale and
   captions, not thumbnails.
5. Dark pages need restraint plus one warm signal; blue-on-black reads as a
   template.
6. Serif display + sans reading + mono metadata is a durable editorial stack.

## Direction

Three directions were developed in `10-brand-directions.md`: The Workbench,
Field Notes, and Signal. The Workbench was chosen because it:

- makes the making visible (numbered plates, artifacts, notes), matching the
  essence "learning out loud, by making working models";
- stays honest about a small body of work instead of implying an agency;
- is visually distinct from the previous site and from the reference sites;
- gives Myston a natural home as a small working model on the page.

The system is documented in `11-design-system.md`: ink/bone/vermilion palette,
Instrument Serif + Instrument Sans + IBM Plex Mono, a 12-column editorial
grid, hairline rules, one paper band for Writing, and a single oversized
email at the end.

## Implementation

- **Header** — sticky ink bar, `CK` mark, indexed navigation, persistent
  availability note, and a full-screen mobile menu with `aria-expanded`,
  background `inert`, focus transfer, Escape/outside close, and a scrim.
- **Hero** — a two-line statement ("I learn by making *working models*."),
  a short honest lede, two text links, and a metadata rail with Myston and a
  grounded "Currently" list. The availability note was removed from the hero
  because the header already carries it.
- **Work** — three numbered plates as a single button each. Every plate keeps
  the metadata rail on the left and the artifact on the right at desktop
  (5/6 split); tablet and mobile stack the plate with a full-width kicker so
  the artifact keeps its scale. Each plate opens the existing project dialog
  (problem, approach, lesson, stack).
- **About** — the statement is now "I'm interested in how things work." The
  website offer lives inline as "Working together", not as a Services
  section, and lists landing-page builds, content structure, full websites,
  and business automation and integrations. On tablet it splits into text and
  list columns; on desktop it becomes the right-hand rail.
- **Writing** — one paper band with the poem, opening the paper-toned dialog.
  Expansion behaviour and focus restoration are unchanged.
- **Contact** — oversized email, Elsewhere links, and one availability note.
- **Myston** — inline at 10rem on desktop and 7rem on tablet. Its speech line
  is hidden by default and appears only on hover, focus, or click; it cycles
  through four messages with the bounce animation, then disappears. Clicking
  again repeats the cycle. Below 760px it becomes a 3rem fixed tap-launcher
  with five one-at-a-time messages; no chat. Eye tracking, squash/bounce, and
  typing are disabled under reduced motion.
- **Footer** — serif name, colophon, back-to-top, and extra bottom space for
  the mobile launcher.
- **Assets** — Solen converted from a 1.2 MB PNG to a 34 KB WebP; the two
  landing-page WebPs were recompressed (191 KB → 70 KB and 458 KB → 45 KB).
  Image dimensions were added to the content schema to prevent layout shift.

## Responsive QA

Rendered and reviewed at 360, 768, 1024, 1280, 1440, and 1920 px, with
breakpoint-specific compositions rather than scaled-down desktop:

- 360: two-line hero, stacked plates, single-column About, 24px one-line
  email, launcher clear of the footer.
- 768: full-width two-line hero, inline 7rem Myston, three-column Currently
  list, full-width plate kicker, two-column website offer.
- 1024: 8/4 hero with inline Myston, three plates sharing the metadata-left /
  artifact-right split, 7/4 About.
- 1440/1920: capped 78rem shell, larger display type, margins absorbing the
  extra width.

No horizontal overflow at 360 or 1440. Images loaded with correct aspect
ratios.

## Accessibility and checks

- Lighthouse (mobile, latest build): Accessibility 100, Best Practices 100,
  SEO 100, zero failing audits.
- No console errors.
- Dialog tests: focus moves to the close button, Escape closes, focus returns
  to the opening plate, page scroll locks and unlocks.
- Menu tests: focus enters the nav on open, Escape returns to the toggle,
  `main`/`footer` are inert while open, outside click closes.
- Launcher tests: tap opens one of five messages, Escape and outside click
  close.
- Skip link appears on focus; reduced-motion rules cover smooth scrolling,
  transitions, image zoom, dialogs, and Myston.

## Build

- `astro build` completes; one static route.
- `dist` is 268 KB total; CSS gzips to ~7 KB and HTML to ~8.3 KB.
- Project images total 149 KB.
- No new dependencies.

## Open item

The poem still contains two apparent typos that Carson asked to review before
editing: "isn't not unworthy" and "Dance Davidly" in
`src/content/writing/the-travellers-codex.md`. They were left untouched.

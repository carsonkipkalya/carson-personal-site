# Design system — The Workbench

## 1. Colour

| Token | Value | Use | Contrast |
|---|---|---|---|
| `--ink` | `#121310` | Page ground | — |
| `--ink-raised` | `#191B16` | Dialogs, subtle fields | — |
| `--bone` | `#EFEBE2` | Primary text on ink | 15.7:1 |
| `--bone-dim` | `#A8A296` | Secondary text, labels | 7.3:1 |
| `--rule` | `#34372F` | Hairlines, grid | decorative |
| `--vermilion` | `#E2603C` | Accent, links, marks | 5.3:1 on ink |
| `--vermilion-bright` | `#F07A55` | Accent hover | 6.8:1 on ink |
| `--paper` | `#EDE8DD` | Writing band, paper dialog | — |
| `--ink-on-paper` | `#1A1B17` | Text on paper | 14.2:1 |
| `--muted-on-paper` | `#5C5A52` | Secondary on paper | 5.7:1 |
| `--vermilion-on-paper` | `#B23A1C` | Accent on paper | 4.9:1 |

Rules: never use vermilion for long body copy. Focus rings use `--bone` on
ink and `--ink-on-paper` on paper. The paper band is the only light surface.

## 2. Typography

- Display: **Instrument Serif**, 400, roman + italic.
- Reading: **Instrument Sans**, 400 / 500.
- Metadata: **IBM Plex Mono**, 400 / 500.

Scale (fluid, `clamp()`):

| Role | Size | Line | Notes |
|---|---|---|---|
| Hero | `3.4rem → 8.75rem` | 0.92 | Serif, `-0.04em`, max 14ch |
| Section title | `2.2rem → 4.4rem` | 0.98 | Serif, `-0.025em` |
| Project / writing title | `1.7rem → 2.9rem` | 1.02 | Serif |
| Lead paragraph | `1.2rem → 1.5rem` | 1.45 | Sans, max 52ch |
| Body | `1.0625rem → 1.1875rem` | 1.6 | Sans, max 64ch |
| Small | `0.9375rem` | 1.5 | Sans |
| Micro | `0.625rem → 0.6875rem` | 1.2 | Mono, uppercase, `0.1em` |

Italic serif is reserved for the turn in a sentence, not decoration on every
heading. No faux bold on Instrument Serif.

## 3. Layout

- Shell: `min(100% - 2 × padding, 78rem)`; padding
  `clamp(1.25rem, 4vw, 3rem)`.
- Desktop grid: 12 columns, `gap: clamp(1rem, 2vw, 2rem)`.
- Metadata rail: 4–5 columns. Main field: 6–7 columns.
- Section spacing: `clamp(4.5rem, 9vw, 8rem)`.
- Rules: 1px `--rule`; major sections separated by a full-shell rule.
- Breakpoints: 760, 1024.
  - `<760`: single column; labels above titles; plates stacked title → image;
    Myston collapses to a fixed tap-launcher.
  - `760–1023`: full-width hero; Currently becomes three columns; plates stack
    with a full-width kicker and image; the website offer splits into text and
    list columns.
  - `≥1024`: 12-column grid; hero splits 8/4 with Myston inline; every work
    plate keeps the metadata rail left and the artifact right on a 5/6 split;
    About becomes a 7/4 split.
  - `≥1248`: shell stops growing; margins absorb the space.

## 4. Components

**Header.** Sticky, ink with 1px bottom rule. Serif wordmark left; four indexed
mono links right; availability note before the last link on wide screens.
Mobile: wordmark + icon toggle; nav drops as a full-width ink panel.

**Section head.** Mono index (`01 / Work`), serif title, optional note in the
right column. A hairline sits above the section.

**Work plate.** A button spanning the grid: meta block (index, title, summary,
tags, "Open project") on the left and the artifact with a caption bar
(`Fig. 01 / Title`) on the right. The split stays consistent across projects;
only the artifact content changes. No card borders or shadows; only the image
frame and section rules.

**Writing band.** Paper background, ink text, vermilion accent. One large
entry with type label and "Read piece". The dialog opens as paper, not ink.

**Dialog.** Retains the existing `<dialog>` behaviour and morph animation.
Ink surface for projects, paper for writing. 1px border, no rounded corners
(large radius only on Myston). Close control top right, 44px target.

**Links.** Underlined with `--rule`; hover/focus switches to vermilion and
moves the arrow 3px. Buttons are rectangular, mono uppercase, 1px border.

**Myston.** Desktop and tablet (≥760px): inline in the hero, 10rem on desktop
and 7rem on tablet. The speech line stays hidden until the robot is hovered,
focused, or clicked; it then cycles through four short lines with the bounce
animation and hides after the last. Clicking again repeats the cycle. Mobile
(<760px): fixed 3rem launcher bottom-right, five messages on tap, dismiss on
outside click or Escape. Decorative but labelled; no AI chat.

**Footer.** Serif name, mono colophon (typefaces, Astro, year), back-to-top.
Social links live in Contact. Enough bottom padding on small screens for the
launcher.

## 5. Motion

- 160–220ms `ease-out` for colour and arrow movement.
- Image hover: `scale(1.012)` inside a clipped frame; disabled for reduced
  motion.
- Dialog: existing morph from trigger, 280ms; backdrop fade.
- Myston: existing squash/bounce, typing at 38ms, disabled for reduced motion.
- No scroll-triggered reveals, parallax, or custom cursors.

## 6. Accessibility

- Semantic landmarks: header/nav/main/section/footer; one h1; h2 per section.
- Skip link to `main`.
- Visible `:focus-visible` at 2px with 4px offset on both surfaces.
- All interactive controls ≥44px on touch; dialogs focus the close button and
  restore focus to the trigger.
- Text contrast ≥4.5:1; large display type ≥3:1.
- Images: width/height, `loading="lazy"`, `decoding="async"`, meaningful alt
  from content.
- Reduced motion honoured for hover, dialogs, Myston, and smooth scrolling.
- Menu: `aria-expanded`, background `inert`, Escape closes, focus returns.

## 7. Content rules

- Use only existing project/writing facts. Status words are descriptive, not
  invented: "landing page", "concept", "in development" where the copy says so.
- No testimonials, client logos, employment history, or metrics.
- The website offer stays inside About; no separate Services section.
- Keep the poem's wording. The two apparent typos remain for Carson to confirm.

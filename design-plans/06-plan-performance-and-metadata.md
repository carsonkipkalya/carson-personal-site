# Performance and metadata

Written against: commit `40b94c5` (chore: add project-level agent skills)

## Evidence chain
- Surface: homepage head, project images, fonts.
- Problems:
  1. Images have no `width`/`height` and no `srcset`; `solen.png` is 1.2MB (`ProjectCard.astro:39`; `public/images/projects/`).
  2. No `site` URL in `astro.config.mjs`; no canonical, Open Graph, or Twitter metadata in `BaseLayout.astro:18-29`; no sitemap.
  3. Font loading: Google Fonts link with full Fraunces axis range (`9..144,400..800,50,1`), `display=swap`, no preload (`BaseLayout.astro:27`).
- Design evidence: network/resource timings, computed image sizes, source.
- Owner: `astro.config.mjs`, `src/layouts/BaseLayout.astro`, `src/components/ProjectCard.astro`, `public/images/projects/`.
- Scope and affected surfaces: head metadata (all pages, only one page), all project card images.
- Uncertainty: the production domain is assumed to be `https://carsonkipkalya.com`; confirm with the user. Sitemap integration adds a dependency — needs explicit approval under the no-unnecessary-deps rule.

## Design decision
Use Astro's built-in `<Image>` (no new dependency) for optimization, dimensions, and srcset; add static meta tags and a canonical URL using the configured `site`; add a font preload for the CSS; reduce the Fraunces axis range to actually used values. Defer the sitemap integration to an optional step pending approval.

## Reuse
- Astro built-in `astro:assets` `Image` component (already available, no install).
- Existing `BaseLayout.astro` head.
- Existing font link (kept, trimmed).

## Changes
1. `astro.config.mjs`
   - Change: add `site: "https://carsonkipkalya.com"` (confirm domain).
   - Preserve: empty integrations.
   - Verify: `Astro.site` resolves; canonical URL renders.

2. `src/components/ProjectCard.astro` (artifact rendering, ~line 37-41)
   - Change: replace `<img src={artifact.src} … />` with Astro's `<Image src={artifact.src} alt={artifact.alt} width={…} height={…} />` using imported image assets, or keep public paths with explicit `width`/`height` + `loading="lazy"` + `decoding="async"` as a minimum. Preferred: move images into `src/assets/images/projects/` and use `<Image>` for automatic WebP/AVIF + srcset.
   - Preserve: `loading="lazy"`, `decoding="async"`, `object-fit: cover` styling.
   - Verify: no CLS from images; Lighthouse CLS ~0; network payload reduced (especially solen.png).

3. `public/images/projects/solen.png`
   - Change: convert to WebP/AVIF (via Astro Image or a one-off `cwebp`/`avifenc`), target <300KB.
   - Preserve: original filename if still referenced.
   - Verify: file size <300KB; visual fidelity acceptable.

4. `src/layouts/BaseLayout.astro` (head)
   - Change: add canonical (`<link rel="canonical" href={new URL(Astro.url.pathname, Astro.site)} />`), Open Graph tags (title, description, type, url, image), Twitter card tags. Use the site title/description props.
   - Preserve: existing charset, viewport, description, title, fonts, favicon.
   - Verify: social preview renders title/description; canonical present in view-source.

5. `src/layouts/BaseLayout.astro` (font link, line 27)
   - Change: trim Fraunces axes to used values (e.g. `Fraunces:opsz,wght@9..144,400;500;600;700` — drop SOFT/WONK if unused) and add `<link rel="preload" as="style" href="…" />` or preload the font files. Keep `display=swap`.
   - Verify: fewer font variants downloaded; FOUT reduced.

6. Optional (requires approval): add `@astrojs/sitemap` integration.
   - Change: `npm install @astrojs/sitemap` and add to `integrations` in astro.config.mjs.
   - Stop if the user declines the new dependency.

## Scope
- Inherit: all pages (one page) and all project cards.
- Verify: `npm run build` succeeds; `dist/` contains optimized images and sitemap (if approved); Lighthouse performance/CLS improved.
- Exclude: image art direction (keep existing crops); no new image assets.

## Validation
- Product: page looks identical; images load faster; no layout shift.
- Interface: 1440/768/390; images still cover their 2:1 boxes.
- System: no broken image paths; `Astro.site` set.
- Repository: `npm run build` → success; check `dist/` image sizes.

## Stop conditions
- Stop if the production domain differs from the assumed URL.
- Stop if converting solen.png to WebP loses acceptable fidelity; keep PNG and optimize dimensions only.
- Stop if the user declines the sitemap dependency.

## Design documentation
- After acceptance: record the domain, image pipeline choice, and font subset. (Note: `color-scheme: dark` is handled in plan 02.)
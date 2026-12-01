# 13 — SEO and entity strategy

Date: 2 December 2026
Status: implemented locally; deployment and search-console verification pending

## 1. Objective

Make `Carson Kipkalya` a coherent, crawlable entity across the personal site and
the profiles that already represent him, without changing the approved Workbench
design or inventing credentials, employment, projects, or writing.

Success is not a promised ranking. Success is:

- one canonical name, URL, and description across the site and profiles;
- every public page indexable, with a self-referencing canonical;
- valid structured data that describes the person, the site, and each work;
- a sitemap and robots policy that search engines can act on;
- clean titles, descriptions, Open Graph, and social previews;
- crawlable project and writing pages instead of dialog-only content;
- measurement in Google Search Console and Bing Webmaster Tools.

## 2. Constraints

- Preserve the current visual identity and interactions. The redesign and its
  fixes are approved and are not in scope for visual changes.
- Do not add fake testimonials, clients, jobs, awards, qualifications, dates, or
  personal claims.
- Do not buy links, publish doorway pages, stuff keywords, or create thin
  location/tag pages.
- Do not expose credentials or commit verification tokens that do not exist.
- Keep the production origin `https://carsonkipkalya.netlify.app` until a custom
  domain is deliberately configured.

## 3. Audit before implementation

The live site was a single Astro page with a dialog-based portfolio and writing
section.

| Check | Before |
| --- | --- |
| Homepage | `200` |
| `/robots.txt` | `404` |
| `/sitemap.xml` | `404` |
| `/sitemap-index.xml` | `404` |
| `/site.webmanifest` | `404` |
| Canonical | absent |
| Robots meta | absent |
| Open Graph | absent |
| X/Twitter card | absent |
| JSON-LD | absent |
| Project/writing routes | none; content lived in dialogs |
| Social profiles on site | GitHub, X, Substack; LinkedIn missing |
| Indexed pages observed | none for `site:carsonkipkalya.netlify.app` |
| Favicon | SVG was current; the `.ico` was older than the design |

The live deployment was also behind local commits at audit time. A redeploy is
required before any live verification.

## 4. Search visibility snapshot

Observed on 2 December 2026 with Google (`hl=en`, `gl=ke`) and the connected web
search integration. Results fluctuate; this is a snapshot, not a rank report.

| Query | What appeared |
| --- | --- |
| `"Carson Kipkalya"` | LinkedIn profile (Nairobi, Kenya), Chess.com profile, a GitHub snippet for `carson-rk`, and unrelated people named Carson |
| `"Carson Kipkalya" Kenya` | Same core profiles plus unrelated Kenyan Carsons |
| `"Carson Kipkalya" developer` | `carson-rk` GitHub snippet, LinkedIn, Chess.com, unrelated developers |
| `"Carson Kipkalya" software` | `carson-rk` GitHub snippet, LinkedIn, Chess.com, unrelated developers |
| `"Carson Kipkalya" GitHub` | `carson-rk` GitHub snippet, Chess.com, LinkedIn |
| `"Carson Kipkalya" LinkedIn` | The correct LinkedIn profile |
| `"Kipkalya Carson"` | Same core profiles; the surname is shared with other people |
| `"carsonkipkalya"` | Chess.com, LinkedIn, stale `carson-rk` snippet |
| `site:carsonkipkalya.netlify.app` | No documents |
| `"carsonkipkalya.netlify.app"` | AI overview said the URL was not indexed; LinkedIn appeared |

### The `carson-rk` discrepancy

Search results describe `github.com/carson-rk` as “Carson K. carson-rk — Carson
Kipkalya. A student of systems.” At the same time:

- `https://github.com/carson-rk` returned `404`;
- `https://api.github.com/users/carson-rk` returned `404`;
- `https://api.github.com/users/carsonkipkalya` returned a valid profile:
  name `Carson Kipkalya`, bio “Student of systems: exploring how ideas can become
  living experiences”, location `Nairobi, Kenya`, blog
  `carsonkipkalya.netlify.app`, X username `carsonkipkalya`, 11 public repos.

Conclusion: the current public GitHub account is `carsonkipkalya`. The
`carson-rk` URL is currently unresolved, most likely a stale search index entry
or an old handle. Ownership of `carson-rk` is not claimed anywhere on the site.
The site links only to `carsonkipkalya`.

Manual follow-up: in GitHub account settings, confirm the username history. If
`carson-rk` was a former handle, old links will continue to 404 by design; Google
should update its index after recrawling the current profile and the new site.
If the handle belongs to someone else, leave it alone.

## 5. Canonical identity

Use these exactly in site metadata, schema, and profile links.

| Surface | Canonical value |
| --- | --- |
| Name | `Carson Kipkalya` |
| Site | `https://carsonkipkalya.netlify.app/` |
| GitHub | `https://github.com/carsonkipkalya` |
| LinkedIn | `https://ke.linkedin.com/in/carson-kipkalya-869806351` |
| X | `https://x.com/carsonkipkalya` |
| Substack | `https://carsonkipkalya.substack.com/` |
| Email | `hello.carsonkipkalya@gmail.com` |

The GitHub API independently confirms the name, bio, Nairobi location, site URL,
and X handle. LinkedIn search results confirm the Nairobi profile. The site now
uses the same name and links to all four profiles with `rel="me"`.

Chess.com (`carsonkipkalya`) appears in search but was not in the confirmed
official profile set, so it is not in `sameAs`. Add it only after deciding that
it belongs in the public identity.

## 6. Search intents and page map

| Intent | Query examples | Target |
| --- | --- | --- |
| Brand | `Carson Kipkalya`, `Kipkalya Carson`, `carsonkipkalya` | Homepage + profile links |
| Role | `Carson Kipkalya developer`, `Carson Kipkalya software`, `Carson Kipkalya student` | Homepage title, description, Person schema |
| Place | `Carson Kipkalya Kenya`, `Carson Kipkalya Nairobi` | Person `homeLocation`, LinkedIn consistency |
| Work | `Carson Kipkalya projects`, `Colkt`, `Solen` | `/projects/...` pages |
| Writing | `Carson Kipkalya poem`, `The Traveller's Codex` | `/writing/...` page |
| Contact | `Carson Kipkalya LinkedIn`, `Carson Kipkalya GitHub`, `Carson Kipkalya email` | Homepage contact section + `sameAs` |

## 7. Technical implementation

### URL and canonical policy

- Production origin: `https://carsonkipkalya.netlify.app`
- Trailing slashes are canonical (`trailingSlash: "always"`).
- Every indexable page emits one self-referencing canonical.
- The 404 page is `noindex, nofollow` and has no sitemap entry.

Routes:

- `/`
- `/projects/colkt-landing-page/`
- `/projects/solen/`
- `/projects/solen-landing-page/`
- `/writing/the-travellers-codex/`
- `/404.html` (noindex)

### Metadata

`src/components/SEO.astro` emits:

- unique `<title>` and meta description per page;
- `robots` with `max-image-preview:large`, `max-snippet:-1`,
  `max-video-preview:-1` on indexable pages;
- canonical;
- Open Graph (`og:type`, `og:site_name`, `og:title`, `og:description`,
  `og:url`, `og:image`, `og:image:alt`, dimensions for the default card,
  `og:locale`);
- X/Twitter `summary_large_image` card;
- `rel="me"` links for the four confirmed profiles;
- a single JSON-LD graph.

`BaseLayout.astro` owns the favicon, Apple touch icon, web manifest, theme color,
and color scheme.

### Structured data

`src/lib/seo.ts` builds one `@graph` per page:

- `Person` — name, given/family name, URL, image, job title, location,
  description, disambiguating description, `knowsAbout`, `sameAs`;
- `WebSite` — name, alternate name, URL, description, publisher;
- `ProfilePage` on the homepage — `mainEntity` and `about` point to the Person;
- `WebPage` on detail pages — `mainEntity` points to the work;
- `CreativeWork` for each project and poem — author/creator/copyright holder,
  genre, keywords, image, `isPartOf`, `isAccessibleForFree`, optional
  `sameAs` to live/repo URLs;
- `BreadcrumbList` on detail pages.

No `Article` type is used for the poem because it is creative work, not a news
article. No `SoftwareApplication` is used for landing pages because they are
websites, not shipped applications. No dates are invented.

### Sitemap and robots

- `@astrojs/sitemap` generates `sitemap-index.xml` and `sitemap-0.xml`.
- `public/robots.txt` allows crawling and points to the sitemap index.
- The 404 page is excluded from the sitemap.

### Crawlable detail pages

The homepage dialogs remain the primary interaction. Each dialog now includes a
contextual link to a full page:

- project dialogs → `/projects/<slug>/`
- writing dialog → `/writing/<slug>/`

The detail pages reuse the Workbench tokens, typography, breadcrumbs, and
spacing. They add unique body copy, project metadata, and schema without
changing the homepage layout or dialog behavior.

### Social preview and icons

- `public/images/og-carson-kipkalya.png` is a 1200×630 on-brand card using the
  site's dark ground, bone text, vermilion accent, and Instrument type.
- `favicon.ico` was regenerated from the current `favicon.svg` at 16/32/48 px.
- `apple-touch-icon.png` (180×180), `icon-192.png`, and `icon-512.png` were
  generated from the same SVG.
- `public/site.webmanifest` uses the current colors and icons.

### Internal links and social presence

- LinkedIn was added to `src/data/socials.ts` and the contact list.
- All four profile links use `rel="me"`.
- Header and footer fragment links resolve correctly from detail pages
  (`/#work`, `/#writing`, `/#top`).
- The homepage, project pages, and writing page link back to their parent
  sections.

## 8. Content strategy

The site must stay honest and specific. The existing three projects and one poem
are enough to start; the priority is depth, not volume.

- Add a date to writing frontmatter only when a real publication date is known.
- Add project pages only for real projects with a problem, approach, and outcome.
- Add writing detail pages when a piece exists; do not create empty tag pages.
- Keep project descriptions specific to what was built and learned.
- Do not add client logos, testimonials, metrics, or employment claims without
  evidence.
- If more writing is published, reconsider an RSS/Atom feed. With one poem, a
  feed would be mostly empty and is not worth the maintenance.

## 9. Measurement and verification

### Google Search Console

1. Add a URL-prefix property for `https://carsonkipkalya.netlify.app/`.
2. Verify with the HTML tag method: add the real
   `<meta name="google-site-verification" content="…">` to the `<head>` (or a
   verification file in `public/`), deploy, then click Verify.
3. Submit `https://carsonkipkalya.netlify.app/sitemap-index.xml`.
4. Use URL Inspection → Request indexing for `/`, each project page, and the
   writing page.
5. Check Pages, Sitemaps, and Enhancements weekly for the first month.

### Bing Webmaster Tools

1. Add the same site.
2. Verify with the Bing meta tag or XML file.
3. Submit the sitemap index.
4. If IndexNow is enabled, use a real key and submit changed URLs after deploys.

Do not commit placeholder verification tokens. They must come from the actual
console accounts.

### Ongoing checks

- Lighthouse: accessibility, best practices, and SEO should stay at 100 on the
  local production build.
- Schema Markup Validator: parse each page's JSON-LD after content changes.
- Rich Results Test: confirm Google can fetch the deployed pages. Google does
  not offer a rich result for every schema type; validity still matters.
- Search Console: watch for “Duplicate, Google chose different canonical”,
  “Crawled – currently not indexed”, and soft 404s.
- Recheck `site:carsonkipkalya.netlify.app` after 1–2 weeks, not hourly.

## 10. 30 / 60 / 90 day plan

### First 30 days

- Deploy the local build to Netlify.
- Verify Google Search Console and Bing Webmaster Tools.
- Submit the sitemap and request indexing for the five canonical pages.
- Add the site URL to the GitHub profile (already present) and LinkedIn contact
  links if missing.
- Confirm the GitHub username history and stop linking to `carson-rk`.
- Publish one substantial new writing piece or project case study.

### 60 days

- Review Search Console queries: brand vs. role vs. project queries.
- Improve the page that earns impressions but has a weak CTR (title/description
  only; do not rewrite the design).
- Add one or two project pages only when the work is real and documented.
- Consider a custom domain; if added, migrate canonicals, sitemap, `sameAs`, and
  Search Console in one deliberate step.

### 90 days

- Compare indexed pages against the sitemap.
- Check that Google associates the site with the correct Person and profiles.
- Add RSS/Atom if writing has at least 3–5 entries.
- Refresh the OG card only if the brand changes.
- Keep the 404/noindex and canonical checks in the release routine.

## 11. Rejected tactics

- Buying links or directory packages.
- Keyword-stuffed titles or hidden text.
- Mass-generated location/tag pages.
- Fake author bios, client logos, testimonials, or metrics.
- A `llms.txt` file: no confirmed cross-provider standard; clean HTML, schema,
  and crawlable pages are the durable approach.
- RSS with a single entry: not useful yet.
- Third-party SEO CLIs or account-connected audit tools that require handing
  over search-console access.

## 12. Files changed

- `astro.config.mjs` — site URL, trailing slash, sitemap integration.
- `package.json`, `package-lock.json` — `@astrojs/sitemap`.
- `src/components/SEO.astro` — metadata, social cards, `rel="me"`, JSON-LD.
- `src/layouts/BaseLayout.astro` — head wiring, icons, manifest.
- `src/lib/seo.ts` — canonical constants and schema builders.
- `src/pages/index.astro` — homepage metadata and JSON-LD, detail links.
- `src/pages/projects/[slug].astro` — project pages.
- `src/pages/writing/[slug].astro` — writing page.
- `src/pages/404.astro` — noindex 404.
- `src/components/ProjectCard.astro`, `src/components/ExpandablePost.astro` —
  full-page links.
- `src/components/Header.astro`, `src/components/Footer.astro` — fragment links
  that work from detail pages.
- `src/data/socials.ts` — LinkedIn.
- `src/styles/global.css` — shared breadcrumb styles.
- `public/robots.txt`, `public/site.webmanifest`, favicon/icon assets,
  `public/images/og-carson-kipkalya.png`.

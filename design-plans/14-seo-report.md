# 14 — SEO implementation report

Date: 2 December 2026
Scope: local implementation and validation; deployment and search-console
verification are still manual steps

## 1. Summary

The site now has a complete technical SEO foundation:

- unique titles and descriptions on every page;
- self-referencing canonicals;
- robots directives and a sitemap;
- Open Graph and X/Twitter cards with a 1200×630 on-brand image;
- a single JSON-LD graph describing the person, the site, and each work;
- crawlable project and writing pages;
- LinkedIn added to the public profile set;
- `rel="me"` identity links;
- a current favicon set and web manifest.

The homepage design and dialog interactions were preserved. The only visual
additions are a “Full project page” link inside project dialogs, an “Open full
page” link inside the writing dialog, and the new detail pages.

The live Netlify deployment was not updated in this session. It still serves the
old build, has no `robots.txt` or sitemap, and is not indexed. A redeploy is
required before any live verification or indexing request.

## 2. What was implemented

| Area | Implementation |
| --- | --- |
| Site origin | `https://carsonkipkalya.netlify.app` |
| Canonical policy | One self-referencing canonical per page; trailing slashes |
| Metadata | `SEO.astro`: title, description, author, robots, canonical, OG, Twitter |
| Structured data | `src/lib/seo.ts`: Person, WebSite, ProfilePage, WebPage, CreativeWork, BreadcrumbList |
| Sitemap | `@astrojs/sitemap` → `sitemap-index.xml`, `sitemap-0.xml` |
| Robots | `public/robots.txt` with sitemap index |
| Detail pages | `/projects/<slug>/`, `/writing/<slug>/` |
| 404 | `src/pages/404.astro`, `noindex, nofollow` |
| Social preview | `public/images/og-carson-kipkalya.png` (1200×630) |
| Icons | Regenerated `.ico`, Apple touch icon, 192/512 PNGs |
| Manifest | `public/site.webmanifest` |
| Profiles | LinkedIn added; GitHub, LinkedIn, X, Substack in `sameAs` and `rel="me"` |
| Internal links | Detail links from dialogs; header/footer links work from detail pages |

## 3. Built pages

`npm run build` completed successfully: 6 static pages.

| Page | Title | Description length |
| --- | --- | --- |
| `/` | Carson Kipkalya — Software, websites, and experiments (53) | 155 |
| `/projects/colkt-landing-page/` | Colkt Landing Page — Carson Kipkalya (36) | 101 |
| `/projects/solen/` | Solen — Carson Kipkalya (23) | 104 |
| `/projects/solen-landing-page/` | Solen Landing Page — Carson Kipkalya (36) | 77 |
| `/writing/the-travellers-codex/` | The Traveller's Codex — Carson Kipkalya (43) | 89 |
| `/404.html` | Page not found — Carson Kipkalya (32) | 103, noindex |

The sitemap contains exactly the five indexable URLs. The 404 page is excluded.

## 4. Structured data

### Homepage

`Person` → `WebSite` → `ProfilePage`.

The Person node includes:

- `name`, `givenName`, `familyName`, `url`, `image`;
- `jobTitle`: `Computer science student`;
- `homeLocation`: `Nairobi, Kenya`;
- description and disambiguating description;
- `knowsAbout`: computer science, software, web, AI, engineering, robotics,
  embedded systems, writing, design, economics, entrepreneurship, philosophy;
- `sameAs`: GitHub, LinkedIn, X, Substack.

The ProfilePage node points `about` and `mainEntity` to the Person and
`isPartOf` to the WebSite.

### Detail pages

`Person` → `WebSite` → `WebPage` → `CreativeWork` → `BreadcrumbList`.

Each `CreativeWork` has author, creator, copyright holder, genre, keywords,
image, `isPartOf`, `isAccessibleForFree`, and optional `sameAs` to the live site
or repository. No dates are emitted because no publication dates are confirmed
in the current content.

## 5. Validation evidence

### Build and static checks

- `npm run build`: success, 6 pages.
- Link checker across all built HTML: 0 broken local links.
- Duplicate titles, descriptions, or canonicals: 0.
- Missing image alt text: 0.
- JSON-LD parse: valid JSON on every indexable page.
- Sitemap: 5 URLs, exactly matching the indexable pages.
- `robots.txt`: present in `dist`.
- `404.html`: `noindex, nofollow`.

### Lighthouse

Run against the local production build (`python3 -m http.server` on `dist`):

| Page | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- |
| `/` | 100 | 100 | 100 |
| `/projects/solen/` | 100 | 100 | 100 |
| `/writing/the-travellers-codex/` | 100 | 100 | 100 |
| `/404.html` | 100 | 100 | 100 |

No console errors were observed on the homepage, project page, or writing page.

### Interaction checks

- Project dialog opens; “Full project page” points to
  `/projects/colkt-landing-page/` for the first card.
- Writing dialog opens; “Open full page” points to
  `/writing/the-travellers-codex/`.
- Header links on detail pages resolve to `/#work`, `/#about`, `/#writing`,
  `/#contact`; the footer link resolves to `/#top`.

### Visual checks

Screenshots of the homepage, project page, writing page, and 404 page were
reviewed. The homepage retains the approved Workbench layout and typography. The
detail pages reuse the existing dark/paper bands, Instrument type, vermilion
accent, rules, and spacing. No redesign was introduced.

## 6. Live status and indexing

The live deployment was checked on 2 December 2026 and is stale:

| Live check | Result |
| --- | --- |
| `https://carsonkipkalya.netlify.app/` | `200` |
| `/robots.txt` | `404` |
| `/sitemap.xml` | `404` |
| `/sitemap-index.xml` | `404` |
| `/site.webmanifest` | `404` |
| Canonical in live HTML | absent |
| Open Graph in live HTML | absent |
| JSON-LD in live HTML | absent |

Google did not return any results for `site:carsonkipkalya.netlify.app`. The
site is therefore not indexed at audit time. This report does not claim that it
is indexed or that it ranks for anything.

## 7. Search visibility and the `carson-rk` finding

Google results for `"Carson Kipkalya"`, `"Carson Kipkalya" Kenya`,
`"Carson Kipkalya" developer`, `"Carson Kipkalya" software`,
`"Carson Kipkalya" GitHub`, `"Carson Kipkalya" LinkedIn`, `"Kipkalya Carson"`,
and `"carsonkipkalya"` consistently surface:

- the correct LinkedIn profile in Nairobi;
- a Chess.com profile using `carsonkipkalya`;
- a stale GitHub snippet for `carson-rk`;
- unrelated people named Carson.

`https://github.com/carson-rk` and the GitHub API user endpoint both returned
`404`. The current account `https://github.com/carsonkipkalya` is valid and
returns:

- name: `Carson Kipkalya`;
- bio: `Student of systems: exploring how ideas can become living experiences`;
- location: `Nairobi, Kenya`;
- blog: `carsonkipkalya.netlify.app`;
- X username: `carsonkipkalya`;
- 11 public repositories.

The site links only to `carsonkipkalya`. Ownership of `carson-rk` is not claimed.
Manual follow-up: confirm the username history in GitHub settings. If it is an
old handle, Google should drop or update the snippet after recrawling the current
profile and the new site. Do not add `carson-rk` to `sameAs`.

## 8. Manual steps still required

### Deploy

1. Commit and push the changes.
2. Trigger a Netlify production deploy from the current commit.
3. Confirm `https://carsonkipkalya.netlify.app/robots.txt` and
   `https://carsonkipkalya.netlify.app/sitemap-index.xml` return `200`.
4. View source on the live homepage and confirm the canonical, OG tags, and
   JSON-LD are present.

### Google Search Console

1. Add a URL-prefix property for `https://carsonkipkalya.netlify.app/`.
2. Verify with the real HTML tag or verification file from Google.
3. Submit `https://carsonkipkalya.netlify.app/sitemap-index.xml`.
4. Request indexing for `/`, the three project pages, and the writing page.
5. Check Sitemaps, Pages, and Enhancements after 48–72 hours.

### Bing Webmaster Tools

1. Add and verify the same site.
2. Submit the sitemap index.
3. Enable IndexNow if you want faster notification of future changes.

### Profile consistency

1. Add the site URL to LinkedIn if it is not already in the contact section.
2. Keep the GitHub profile website field pointed at
   `https://carsonkipkalya.netlify.app/`.
3. Decide whether the Chess.com profile belongs in the public identity. It is
   currently observed in search but is not in `sameAs`.
4. Do not create or link a `carson-rk` profile unless ownership and intent are
   confirmed.

### Optional follow-up

- Add real publication dates to writing frontmatter when known.
- Add more writing/project pages when there is real content.
- Consider a custom domain and migrate canonicals, sitemap, `sameAs`, and Search
  Console in one step.
- `npm install` reported 5 dependency advisories (1 moderate, 4 high) in build
  dependencies. They are unrelated to this SEO change and were not modified in
  this pass; handle them separately with a tested dependency update.

## 9. Honest limits

- No ranking, traffic, or indexing outcome is promised.
- Google has not yet crawled the new pages because they are not deployed.
- LinkedIn blocks automated inspection (`999`), so its data was verified through
  public search results and the URL supplied by the owner, not through an API.
- The GitHub API confirms the current account; the `carson-rk` search snippet
  remains unresolved until GitHub/Google recrawl.
- Rich-result eligibility varies by schema type. `ProfilePage` and
  `CreativeWork` are valid descriptions even where Google does not show a
  special result.
- RSS/Atom was not added because there is one writing entry; it would be mostly
  empty. Revisit at 3–5 entries.
- No `llms.txt` was added because there is no confirmed cross-provider standard;
  clean HTML, schema, and crawlable pages are the durable approach.

## 10. Files

New:

- `src/components/SEO.astro`
- `src/lib/seo.ts`
- `src/pages/projects/[slug].astro`
- `src/pages/writing/[slug].astro`
- `src/pages/404.astro`
- `public/robots.txt`
- `public/site.webmanifest`
- `public/images/og-carson-kipkalya.png`
- `public/apple-touch-icon.png`
- `public/icon-192.png`
- `public/icon-512.png`
- `design-plans/13-seo-strategy.md`
- `design-plans/14-seo-report.md`

Modified:

- `astro.config.mjs`
- `package.json`, `package-lock.json`
- `src/layouts/BaseLayout.astro`
- `src/pages/index.astro`
- `src/components/ProjectCard.astro`
- `src/components/ExpandablePost.astro`
- `src/components/Header.astro`
- `src/components/Footer.astro`
- `src/data/socials.ts`
- `src/styles/global.css`
- `public/favicon.ico`

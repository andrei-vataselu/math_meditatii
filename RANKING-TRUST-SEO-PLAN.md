# Ranking & Trust SEO Plan (matebac.com)

## Why you rank for “DS Math Center” but not “meditații matematică / Pitești”

Brand queries are easy: unique name + exact match. Generic local queries are competitive. On-page keywords are already in the title/description; the audit’s real gap is **trust/proof** (credibility ~45%), not missing the words “meditații” or “Pitești”.

Ranking also needs time, Google Business Profile consistency, reviews, and links — this plan covers what we can fix in the site.

---

## Nofollow Tag Test & Disallow Directive Test

| Tool message | Meaning | Action |
| --- | --- | --- |
| No `nofollow` meta tag | Search engines **follow** your links — good | **Do not** add `<meta name="robots" content="nofollow">` (that would hurt) |
| robots.txt has no `Disallow` | Whole site is crawlable — good | Keep `Allow: /`. Optional: disallow only private paths (e.g. `/api/`) if needed |

These are **not ranking blockers**. Leaving them as-is is correct.

---

## Progress

### Robots / crawl policy (confirmed)

- `src/lib/seo/robots-config.ts`: `Allow: /` for `userAgent: *` — no sitewide `Disallow`.
- No `src/app/api/` routes exist → **no** `Disallow: /api/` added (would be empty noise).
- Homepage + root layout metadata: `robots: { index: true, follow: true }`.
- **Do not** add `<meta name="robots" content="nofollow">` anywhere; SEO tool “no nofollow” / “no Disallow” reports are healthy signals.

### Implemented (all workstreams)

- Stats: SSR shows real values; honest 50+ / note 7–10 / 2+ ani.
- Local SEO: title leads with “Meditații matematică Pitești”; author strip + Pitești in SEO intro.
- Trust: homepage testimonials teaser, FAQ steps + FAQPage JSON-LD, recenzii `result` lines.
- Typecheck clean after merge.

---

## Content / trust gaps (from audit)

1. **Zero stats in crawls** — `AnimatedCounter` starts at `"0"` until JS/IntersectionObserver; bots see placeholders.
2. **Thin proof** — testimonials lack exam level + concrete result.
3. **FAQ incomplete** — consultation / first lesson not step-by-step.
4. **Author credentials** not visible enough on the homepage (only on `/despre-mine`).
5. **Local intent** — “Pitești” present but can be clearer in H2/body for “meditații Pitești”.
6. **Repetitive promo** — tighten homepage messaging where agents touch copy.

---

## Implementation workstreams

### A. Technical crawl signals (keep open)
- Keep `robots` allow-all; document in this file.
- Confirm `page.metadata` / layout `robots: { index: true, follow: true }`.
- Optional: `Disallow: /api/` only if API routes exist and should stay private.

### B. Fix false-zero statistics
- SSR / initial state shows real values (`50+`, etc.), animate only as enhancement.
- Align numbers with `/despre-mine` (≈50 elevi, note 7–10 Bac) — no inflated claims.
- Add one-line captions under each metric.

### C. Proof & testimonials
- Homepage: 1–2 verified-style cards (prenume, nivel examen, rezultat) linking to `/recenzii`.
- Enrich `/recenzii` entries with optional `result` field where honest.

### D. FAQ + process
- Add FAQ: consultație gratuită pas cu pas + prima ședință.
- Optional FAQPage JSON-LD on homepage.

### E. Local + generic keyword reinforcement (natural)
- Meta title lean into `Meditații matematică Pitești`.
- One clear homepage block: meditații la matematică în Pitești + online.
- Link to Google Maps / NAP already in SEO section — keep consistent.

### F. Author / E-E-A-T on homepage
- Short “Cine predă” strip: photo, name, studies, link to `/despre-mine`.

---

## Success criteria

- Crawlers see non-zero stats in first HTML.
- Homepage shows author + at least one result-oriented testimonial + expanded FAQ.
- robots.txt still allows full crawl (no sitewide nofollow).
- Live audit “credibility / content opportunities” should improve; **SERP position for competitive terms may take weeks** after deploy + GBP activity.

## Out of scope (still needed for rankings)

- Google Business Profile posts/reviews campaign
- Backlinks / local directories
- Blog/articles with dated updates

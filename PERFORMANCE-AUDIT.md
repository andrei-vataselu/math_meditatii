# Performance & SEO Audit Plan (matebac.com)

Source: GTMetrix / similar homepage audit. Goal: fix failing checks where we can control them in code, and document the rest.

## Failures / warnings

| Issue | Severity | Target | Approach |
| --- | --- | --- | --- |
| LCP 4.3s (hero `<p>`) | Critical | ≤ 2.5s | Stop fading hero content from `opacity: 0`; keep LCP text visible in first paint |
| Page objects: 59 requests (limit ~20) | Critical | Cut JS + “other” | Less framer-motion on first paint; defer below-fold; fewer chunks |
| JS ~227 Kb / 21 requests | High | Fewer / smaller chunks | Slim Hero (no motion lib); lazy Design/symbols; drop unused mono font if unused |
| Render-blocking resources | High | Faster first paint | Prefer `next/font` with `display: swap` only for used fonts; avoid extra blocking CSS |
| Image aspect ratio | Medium | Correct ratios | Match CSS aspect-ratio to natural size (FeatureShowcase per-slide) or square `object-cover` avatars (recenzii) |
| Plaintext email | Medium | Hide from harvesters | Obfuscate visible mailto via `ObfuscatedEmail`; keep schema email in JSON-LD for LocalBusiness |
| Console warnings | Medium | Clean console | Fix hydration / Next image / CSP noise |
| `matebac.com` → `www` redirect | Low | **Acceptable — intentional** | Apex→www single redirect is fine; canonical is already `https://www.matebac.com` via `siteConfig.url`. Do not chase “zero redirects” by duplicating apex as a second canonical host. |
| Missing `ads.txt` | N/A | **Intentionally skipped** | Site does not sell ads / does not run display advertising. Do **not** add a fake `ads.txt`. Audit tools may still warn — ignore. |

## Out of scope / not real bugs

- Keyword cloud / most-common keywords — informational SEO view, not a code defect.
- SERP preview truncation — meta description length is already in a normal range; ellipsis in the tool UI is expected.

## Implementation order

1. **LCP / Hero** — visible first paint without motion delay.
2. **JS & request count** — remove framer-motion from above-the-fold path; defer floating symbols.
3. **Fonts** — load only fonts actually used on pages.
4. **Images** — fix aspect ratios in showcase / recenzii.
5. **Email** — obfuscate visible addresses in Footer / HomeSeoContent / Contact / Planuri.
6. **Verify** — local request count + confirm hero LCP element is painted without opacity 0.

## Progress log

- Created this plan + todo list; delegated LCP / JS / email+images agents.
- Disabled `Link` prefetch on header + mobile nav (cuts many RSC “other” requests).
- Body now uses Geist (`--font-geist-sans`); removed unused Geist Mono.
- Removed `Design` / floating symbols from MobileMenu (menu already has the page gradient).
- Explore findings applied: showcase `priority` removed; footer badge dimensions corrected; Maps embed is click-to-load (`LazyMapEmbed`).
- Email obfuscation + per-slide image aspects + ads.txt/www docs.
- Homepage JS slimmed: CSS floating symbols, Header without framer-motion, CSS reveals below-fold, lazy CookieBanner.
- **Reverted `LoadWhenNear`** — it blanked SEO/footer from SSR HTML (`shouldLoad` started false). Below-fold stays dynamically imported but still server-rendered.
- Verification (3 agents): performance 10/10 PASS, keywords/SEO 8/8 PASS, layout 11/11 PASS against localhost. Expected residual audit noise: ads.txt, apex→www, Next.js request-count floor.
- Console crawl (Playwright, all 15 routes): initially 1 warn on `/resurse-gratuite` (LCP `pdf_image.png` missing priority) — fixed with `priority` on GoldOfferBanner image; re-crawl **15/15 PASS**.

## Verify after deploy

Re-run the same audit on `https://www.matebac.com/` (use www to avoid counting the apex redirect). Expect:

- LCP element still hero text, but time much closer to ≤2.5s on a warm/cached run.
- Fewer JS requests and less “other” prefetch noise.
- No continuous plaintext email / `mailto:` with full address in visible HTML (JSON-LD schema email may remain for LocalBusiness).
- Ads.txt warning may remain — **intentionally skipped** (no ads).
- Apex→www redirect may appear as a warning — **acceptable** (one hop; canonical is www).


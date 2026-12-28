# AbsloPix — Free Image & PDF Tools

27 free, client-side image and PDF tools for **https://pix.abslorank.top**.
All file processing happens 100% in the visitor's browser — files are never
uploaded to a server. No sign-up, no watermark.

## Deploy (GitHub Pages)

1. Push the **contents of this ZIP** to the root of the `developersbiuro/abslopix`
   repository (branch `main`, root folder). `CNAME` already contains only
   `pix.abslorank.top`.
2. In the repository: **Settings → Pages** → deploy from `main` / root →
   custom domain `pix.abslorank.top` → enable **Enforce HTTPS** once the
   certificate check finishes.
3. In Spaceship DNS for `abslorank.top`, add one **CNAME** record:
   host `pix` → `developersbiuro.github.io`.
   Do **not** change the apex, `www`, MX, SPF or DKIM records — the main
   website and `info@abslorank.top` email stay untouched.
4. Verify `https://pix.abslorank.top/` and a clean tool URL such as
   `https://pix.abslorank.top/image-compressor/`.
5. In Google Search Console (the existing `abslorank.top` domain property
   covers the subdomain), submit `https://pix.abslorank.top/sitemap.xml`
   and request indexing for the homepage and main tools.

## Project structure

- `index.html`, `<tool>/index.html`, `blog/<slug>/index.html`, `about/`, … —
  one real HTML file per route (52 routes) with pre-rendered title, meta
  description, canonical, Open Graph/Twitter tags, JSON-LD **and the full
  unique page content** (intro, about, how-to steps, tips, visible FAQs,
  related-tool/guide links, footer/nav links) in raw HTML.
- Intent-matched preset pages for exact searches — `/compress-jpg/`,
  `/compress-png/`, `/compress-webp/`, `/jpg-to-pdf/`, `/png-to-pdf/` and
  the `/image-converter/` hub — each with unique content and the tool
  pre-set for that job, linked from the homepage and related tools.
- `404.html` — clean 404 view for unknown URLs, `noindex,follow`.
- `app.min.css`, `app.min.js` — split, minified, cacheable assets.
- `assets/` — self-hosted Inter WOFF2 (`assets/fonts/`), 1200×630 OG image,
  icons, logo files.
- `manifest.webmanifest`, `sw.js` — PWA manifest + service worker (precaches
  only existing core assets, cleans old caches on activate, caches only
  same-origin `GET` responses that are `ok` and `basic`).
- `sitemap.xml`, `robots.txt`, `ads.txt`, `CNAME`.
- `src/` — editable sources (`index.html`, `app.js`, `app.css`, minified copies).
- `build.py` — regenerates every route page and root file from `src/`.

There is intentionally **no public deploy page and no nested source ZIP**
in this package.

## Rebuilding after edits

```bash
bun build src/app.js  --minify --target=browser --outfile src/app.min.js
bun build src/app.css --minify --external="*.woff2" --outfile src/app.min.css
python3 build.py
```

## Security headers

GitHub Pages cannot set custom headers, so every generated page carries a
`Content-Security-Policy` meta tag. If you later move to a host that supports
headers (Cloudflare, Netlify, Vercel), send the same policy as a header and add:

```
Content-Security-Policy: default-src 'self'; script-src 'self' https://cdn.jsdelivr.net https://cdnjs.cloudflare.com 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; font-src 'self'; connect-src 'self' https://cdn.jsdelivr.net https://cdnjs.cloudflare.com https://tessdata.projectnaptha.com; worker-src 'self' blob: https://cdn.jsdelivr.net; object-src 'none'; base-uri 'self'; form-action 'self' mailto:; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

CDN libraries are pinned to exact versions; classic scripts carry SRI
(`integrity="sha384-…"`, `crossorigin="anonymous"`). pdf.js 4.10.38 ships as
an ES module, so it is loaded with a pinned dynamic `import()` (SRI cannot be
attached to a module import) and `isEvalSupported: false` is passed to
`getDocument()`.

## AdSense (currently disabled)

No publisher ID exists yet, so AdSense is fully disabled: no loader script,
no visible placeholder boxes, and `ads.txt` contains only a comment (no fake
publisher ID). Ad slots are marked in code comments only, never inside tool
or download areas, and never on 404 / Privacy / Terms / Cookie / DMCA /
Contact pages. Consent is wired to Google Consent Mode v2 defaults (denied
until the visitor accepts); the footer "Cookie Settings" link reopens choices.

After approval:
1. Add the AdSense loader script to `src/index.html` `<head>` with your
   publisher ID, then rebuild.
2. Replace the `ads.txt` comment with your publisher line.
3. Enable the marked ad slots with real ad units.

## SEO (29 December 2026)

Technical + on-page pass: every route pre-renders its full content in raw
HTML (tool pages ~550–750 words in `<main>`, homepage ~1,850, blog articles
932–1,207 words of body copy); every page has a unique title ≤60 chars and
description of 140–160 chars, self-canonical on `pix.abslorank.top`,
complete OG/Twitter tags (`og:type=article` on posts), and valid schema
(WebSite + SearchAction backed by a working `/?q=` search, Organization,
WebApplication, FAQPage matching the visible FAQs, BreadcrumbList, Article
with `dateModified`, Blog/ItemList). Internal linking: homepage links every
tool by category plus the preset pages, each tool links 4–6 related tools,
blog articles link their tools, no orphan pages. `sitemap.xml` lists
exactly the 52 indexable routes with `lastmod`; `robots.txt` allows all
(except `/src/`) and points to the sitemap. The followable
`https://abslorank.top/` link appears exactly twice (footer
Partners/Resources + About), `rel="noopener"`, no `nofollow`.

## Verification (29 December 2026)

Tested in headless Chromium against the production package with real
generated files: **41/41 checks passed, 0 console errors** — homepage/ARIA,
clean-URL tool pages, image compress/convert, target-size already-small,
resize height-only (600×400), SVG viewBox aspect (1024×256), passport 2×2
sheet = 6 photos (3×2), meme JPG transparency (white corner verified in
downloaded bytes), watermark live preview + JPG white background, rotate
preview, crop numeric inputs, image-to-PDF fit mode, PDF merge, split with
preserved page order (`doc-pages-3-1.pdf`), PDF-to-image previews (pdf.js
4.10.38), compress PDF, rotate PDF thumbnails, EXIF scan note, magic-byte and
0-byte rejection, contact copy-email, legal pages, 404 and blog.

HEIC conversion was **not** exercised — no sample `.heic` file was available.
The heic2any library is pinned with SRI; test with a real iPhone photo after
deployment.

Notes on scope: heavy work yields to the main thread between files/pages
(no Web Worker rewrite); PNG compression notifies the user when lossless PNG
cannot shrink further instead of bundling a quantizer (UPNG).

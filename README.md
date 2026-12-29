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

## Redesign changelog (29 December 2026, evening)

Professional UI/UX redesign + mobile-first pass. No tool engines, URLs,
SEO copy, schema, canonicals, CSP, manifest, service worker (cache bumped
to `abslopix-v4`), sitemap or robots changed; ad slots stay hidden.

- **Design tokens:** full CSS-variable system (navy/royal/sky/cyan,
  success/warning/error, category colours), 16px card / 12px button radii,
  Inter scale (H1 44px desktop / 30px mobile, body 16.5px/1.6), soft
  layered shadows, 150–200ms motion, `prefers-reduced-motion` respected.
  Contrast checked: all text pairs ≥4.5:1 in light and dark (e.g. body
  15.1:1, muted 6.9:1, white on royal 6.0:1, dark body 16.5:1).
- **Homepage:** hero with large search (autocomplete) + 6 quick-action
  chips, trust bar (private / no sign-up / no watermark / free forever /
  works offline), Recently used, 6 big Most-popular cards, tabbed tools
  (All / Image / Convert / PDF / Extra, arrow-key navigable, all cards in
  DOM), How it works (Choose → Add → Download), 4 Why cards, FAQ
  accordion, latest 3 blog cards, final CTA banner. Same layout is
  pre-rendered in raw HTML by `build.py` (no-JS/SEO parity).
- **Tool pages:** breadcrumb, H1 + one-line description, tool box above
  the fold (full intro moved below the tool, not removed). Dropzone:
  "Drop files here or click to browse", Browse + Paste-from-clipboard
  buttons, visible limits/formats, privacy line, strong drag state.
  File list: thumbnail, name (truncates), original size, status chip
  (Waiting/Processing/Done/Error), progress bar, remove, Add more files,
  drag + up/down reorder where relevant. Settings as cards (collapsible
  on mobile, sticky side column ≥900px once files exist), quality slider
  with live value and +/− steppers, format as segmented buttons,
  target-size presets. Results: "Original → new, saved X%" in green,
  total-savings summary card, before/after slider, per-file Download,
  Download All (ZIP), Start Over, native Share / Save to Photos when
  `navigator.canShare({files})` is available. Sticky bottom action bar
  on mobile with progress count ("3 of 12 done"). ARIA live
  announcements, 44px touch targets, friendly errors with fix hints,
  polite >15 MB / >100-page warnings. Image-to-PDF gets a live page
  preview; PDF-to-Image gets select-all + per-page checkboxes +
  download-selected ZIP; Rotate PDF keeps its visual page grid.
- **Navigation/global:** frosted sticky header, Tools mega-menu grouped
  by category with icons (keyboard: arrows/Esc), mobile full-height
  slide-in drawer (search, category accordions, close button, scroll
  lock, focus trap), navy footer (4 tool columns + Company + Partners /
  Resources; accordions on mobile), cookie banner with equal-weight
  Accept/Reject + Manage (stacked above the sticky bar on mobile),
  custom 404 with popular tools, blog article max-width 720px with
  table of contents + Related tools box.
- **Backlink:** exactly one followable `https://abslorank.top/` link in
  footer Partners/Resources and one in About (anchor text ABSLORANK).
  The old `abslorank.malac.pp.ua` link is intentionally NOT used
  (user-confirmed 29 Dec 2026).
- **Mobile-first:** breakpoints 360/480/768/900/1024/1280, fluid grids,
  no horizontal scroll (verified 320–390px in audit), safe-area insets,
  `100dvh` drawer, inputs ≥16px (no iOS auto-zoom),
  `touch-action: manipulation`, one-thumb sticky actions.

### Rebuild commands (exact)

```bash
bun build src/app.js  --minify --target=browser --outfile src/app.min.js
bun build src/app.css --minify --external="*.woff2" --outfile src/app.min.css
python3 build.py
# Expected output: Built 52 routes + 404.html
```

Deploy: push the ZIP contents **excluding `src/` and `build.py`** to
`developersbiuro/abslopix` (main/root). Keep `src/` + `build.py` locally
for future edits.

### Manual test checklist after deploying

- [ ] Homepage: search "compress", quick chips, tabs (All/Image/Convert/PDF/Extra), trust bar, CTA
- [ ] Image Compressor: 3 photos, quality slider + steppers, format segmented, summary card, before/after, ZIP, Share (phone)
- [ ] Compress to 100KB: presets 50/100/200/500KB + custom
- [ ] Each converter once: PNG↔JPG, JPG/PNG→WebP, WebP→JPG/PNG, SVG→PNG, Base64, Favicon
- [ ] HEIC to JPG with a real iPhone photo (untested here — no .heic sample)
- [ ] Resize (px/%/preset), Crop (touch drag), Rotate & Flip, Watermark, EXIF remover, OCR, Passport, Meme, Color picker
- [ ] Image to PDF: reorder, page size/orientation/margin + preview; JPG/PNG-to-PDF presets
- [ ] PDF to Image: DPI choice, select-all, download selected; Merge, Split, Compress, Rotate PDF
- [ ] Mobile (360–430px): drawer + search, sticky bar, paste, camera-roll upload, ZIP download, footer accordions, cookie banner
- [ ] Dark mode on homepage + one tool page; desktop 1280px settings side column
- [ ] iOS Safari: download + ZIP + Share/Save to Photos (not testable in this environment)

### Verification for this redesign

`python3 build.py` → **52 routes + 404**, sitemap 52 URLs, 0 broken
internal links, canonical + valid JSON-LD on every page, 0 malac links,
exactly 2 `abslorank.top` links site-wide in generated HTML templates
(footer on every page + About body). Artifact audit: desktop + 390px
mobile, 0px horizontal overflow, 0 console errors. Tool processor code
was not modified in this redesign (UI wrappers only); the previous
41/41 real-file headless pass stands for the engines. Lighthouse was
**not** measured in this environment — targets (Perf 90+, A11y 95+,
SEO 100, BP 95+, mobile LCP <2.5s/CLS <0.1/INP <200ms) remain targets,
not measured results. HEIC and iOS Safari downloads remain untested
here for lack of a real .heic file / iOS device.

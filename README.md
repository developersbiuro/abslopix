# AbsloPix — Free Image & PDF Tools

50 free, client-side image and PDF tools for **https://pix.abslorank.top**.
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
  one real HTML file per route (75 routes) with pre-rendered title, meta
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
# Expected output: Built 75 routes + 404.html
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

## Competitor gap-closure changelog (29 December 2026, night)

Benchmarked against the tool suites that rank on Google SERPs (iLoveIMG,
iLovePDF, TinyPNG, Squoosh, Smallpdf-style suites). Every missing tool
that genuinely works 100% client-side was added as its own clean-URL
route with unique SEO content (title/description/H1, intro, about,
how-to, tips, 5 FAQs + FAQ schema, related links), wired into homepage
tabs/search, mega-menu, mobile drawer, footer and sitemap. **27 → 50
tools, 52 → 75 routes.** Service-worker cache bumped to `abslopix-v5`.
AdSense stays hidden; the followable `abslorank.top` link remains
footer + About only.

New image tools: Blur Image (blur/pixelate redaction), Grayscale Image,
Adjust Image (brightness/contrast/saturation, live preview), Add Border
to Image, Circle Crop Image (transparent PNG), Merge Images
(side-by-side/vertical/grid collage), Add Text to Image (font/position/
outline/pill, live preview). New converters: GIF→JPG (first frame),
AVIF→JPG, BMP→JPG, TIFF→JPG (UTIF.js + pako, lazy-loaded with SRI),
PNG→ICO (multi-size 16–256px), ICO→PNG (largest entry; modern
PNG-compressed and legacy BMP/DIB icons). New PDF tools: Add Page
Numbers, Watermark PDF (single diagonal or tiled), Delete PDF Pages
and Extract PDF Pages (visual thumbnail grids), PDF to Text (embedded
text layer; honest OCR guidance for scans), Extract Images from PDF
(original embedded quality), Sign PDF (draw/type visual signature —
explicitly not a cryptographic signature), Crop PDF (margin trim;
explicitly not redaction). New extras: QR Code Generator (content
encoded directly, no redirect/expiry; qrcode-generator lazy + SRI),
Signature Maker (transparent trimmed PNG).

Feature gaps closed in existing tools: Image Compressor gains AVIF
output where the browser encoder supports it, with an honest
"saved as JPG instead" fallback note (same for WebP); compressor
default quality raised to 80 (quality first); Resize presets extended
(Story/Reel 1080×1920, X header, LinkedIn banner, Pinterest pin —
existing Instagram/YouTube/Facebook/WhatsApp presets verified kept);
before/after compare slider now also on the new effect tools; "New"
badges on the 23 added tools; mega-menu scrolls within the viewport
now that categories are longer.

**Known gaps deliberately NOT faked** (need a server or AI models, which
would break the no-upload rule): AI background remover, AI image
upscaling/enhancement, Word/Excel/PowerPoint conversion both ways
(including PDF-to-Word), PDF repair/OCR-of-scanned-PDF as a one-click
suite feature (use PDF→Image + OCR instead), and cryptographic digital
signatures. If these are ever added, they need a backend and a privacy
rethink — they must not be simulated client-side.

Quality notes: high-quality canvas smoothing everywhere, premultiplied
alpha in blur (no dark halos), luminance-weighted grayscale/adjust,
keep-original-if-larger in the compressor, target-size binary search
for maximum quality under the limit, lossless PNG/ICO/PDF page copying
where the format allows, PDF rendering at chosen DPI. Encoder limit,
honestly: browser canvas JPEG/WebP/AVIF encoders are good but not
mozjpeg/libwebp-tuned; a WASM encoder (Squoosh-style) is the future
upgrade path if bundle size allows.

### Manual test checklist additions (gap-closure tools)

- [ ] Blur (strong + pixelate) and Grayscale on a screenshot; check before/after
- [ ] Adjust sliders live preview; Border width/colour; Circle crop transparency on dark background
- [ ] Merge Images: 3 photos side-by-side, vertical, grid; reorder first
- [ ] Add Text: outline + pill readability on a busy photo
- [ ] GIF (animated → first frame), AVIF, BMP, TIFF (real scanner file), PNG→ICO on Windows, ICO→PNG
- [ ] Page numbers (skip cover, "1 of N"), Watermark PDF (tiled), Crop PDF margins
- [ ] Delete/Extract pages visual grids; PDF to Text on a Word-exported PDF and on a scan (OCR message)
- [ ] Extract Images from a catalogue PDF; Sign PDF by finger on phone, check placement
- [ ] QR code: generate, scan with iPhone + Android before printing; Signature Maker PNG in a document
- [ ] Compressor AVIF output on Chrome; fallback message on a browser without AVIF encoding

### Palette change (29 December 2026, user-approved)

AbsloPix moved from the ABSLORANK blue family to an indigo/violet system
(main abslorank.top site unchanged): Primary Indigo `#4F46E5` (hover
`#4338CA`), Secondary Violet `#7C3AED`, gradient
`linear-gradient(135deg,#4F46E5,#7C3AED)`, Hero/Footer Dark Navy
`#0F172A`, background `#F8FAFC`, text `#0F172A`, muted `#475569`,
border `#E2E8F0`; Success Emerald `#10B981`, Warning Amber `#F59E0B`,
Error Red `#EF4444` as fills, with darker text shades (`#047857`,
`#B45309`, `#DC2626`) where the fill colour would fail WCAG AA as text.
Dark mode: bg `#0B1120`, card `#162033`, text `#F1F5F9`, border
`#263449`. All key text pairs verified ≥4.5:1 in light and dark.
Logo, favicon, OG image, PWA `theme-color`/manifest updated to match.
**Changed binary assets that must be re-uploaded on deploy:**
`assets/icon-192.png`, `assets/icon-512.png`,
`assets/abslopix-icon-512.png`, `assets/abslopix-logo.png`,
`assets/og-image.png` (plus `assets/abslopix-icon.svg`,
`assets/abslopix-logo.svg`, `assets/manifest.webmanifest`).

## Homepage refinement changelog (29 December 2026, late evening)

Tool logic, URLs and SEO copy untouched. The tool count is now dynamic
(`TOOLS.length` in `src/app.js`, `len(tools)` in `build.py`) and resolves
to **50** in the title, meta description, hero text, JSON-LD
(`numberOfItems`), sitemap/404 copy and this README.

- **All-tools grid:** 3 columns ≥1024px, 2 on tablet, 1 on mobile;
  equal-height cards, 20px padding, 44px icon, 16px semibold name, one
  short hand-written line per tool (`SHORT` map, 14px, 2-line clamp).
  Long descriptions stay on the tool pages. Subtle 2px hover lift.
- **Hero:** primary dropzone inside the hero ("Drop images here to
  compress", Choose files, or paste from clipboard / Ctrl+V). Dropped,
  chosen or pasted images open the Image Compressor with the files
  already loaded (in-memory handoff mirrored to a transient IndexedDB
  entry that is deleted on pickup; files never leave the device).
  Desktop right side shows a before/after preview card styled as the
  real compressor UI (`IMG_2841.jpg`, 2.4 MB → 480 KB, saved 80%,
  animated compare handle + progress bar, `prefers-reduced-motion`
  respected); hidden below 1024px, dropzone full width.
- **Category colours:** Image `#4F46E5`, Convert `#7C3AED`, PDF
  `#E11D48`, Extra `#0D9488` as tab accents/dots and icon tints (soft
  tint background + darker AA icon shade: 7.1/6.5/5.7/5.2:1 light,
  ≥8:1 dark; selected Extra tab uses `#0F766E` so white text stays AA).
- **Badges:** "Top 6" and tool-count pills at 13px, soft indigo.
- **Header:** solid indigo "Compress Image" CTA beside the theme
  toggle on desktop; mobile keeps logo + theme + menu only.
- How it works (3 steps), Why AbsloPix, FAQ accordion and 3 latest
  blog cards were already below the grid and remain.
- **Footer/About backlink:** only the single followable
  `https://abslorank.top/` (footer Partners / Resources + once on
  About), per the owner's explicit decision. No malac link anywhere.
- **Brand assets:** favicon data-URI changed from old blue `#1264B5`
  to indigo `#4F46E5`; `theme-color` and manifest `theme_color` now
  `#4F46E5`. Logo, apple-touch icon and `og-image.png` were already
  indigo/violet and are **unchanged binaries** in this build — no
  binary re-upload needed beyond the normal ZIP contents.
- **Look:** deliberately restrained — flat navy hero (glow blob and
  glass chips removed), solid indigo primary buttons, no gradient
  text; preview card mirrors the real tool UI with a real filename
  and honest numbers.
- Service-worker cache bumped to `abslopix-v6`.

### Rebuild commands (exact)

```bash
bun build src/app.js  --minify --target=browser --outfile src/app.min.js
bun build src/app.css --minify --external="*.woff2" --outfile src/app.min.css
python3 build.py
# Expected output: Built 75 routes + 404.html
```

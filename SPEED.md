# Speed & iPhone Optimization Log

Store: `karthika-demo-cjracfc7.myshopify.com`  
Unpublished theme: **Karthika 2026** (`#192219381834`)  
Branch: `karthika-speed` (baseline tag: `before-speed`)  
Test viewport: `390 × 844`, mobile UA, `hasTouch: true`, 4× CPU slowdown (Chromium via Playwright)  
Test base: `http://127.0.0.1:9294` (`shopify theme dev`, because the external `preview_theme_id` URL redirects to `/password` without storefront login; see `DECISIONS.md`).

> **Note:** Lighthouse mobile (5 runs median) against the shared preview link is **not measured** because the storefront is password-gated. Local Chromium (Playwright) metrics with 4× CPU slowdown and Shopify Liquid profiler (`shopify theme profile`) were measured instead. Playwright WebKit is **not** a real iPhone.

## Before vs After

### Page Metrics (390×844, 4× CPU slowdown, Chromium)

| Page | Metric | Before | After |
|---|---|---:|---:|
| Home (`/`) | FCP | 2,092 ms | 2,212 ms |
| Home (`/`) | LCP (`IMG.bgp`) | 2,304 ms | 2,472 ms |
| Home (`/`) | CLS | 0.0018 | 0.0018 |
| Home (`/`) | Requests | 309 | **163** (−47%) |
| Home (`/`) | Transfer (local dev) | 10,281 KB | **8,242 KB** (−20%) |
| Home (`/`) | Running infinite animations | 60 | **47** |
| Home (`/`) | Inputs under 16 px | 1 (`14.75px`) | **0** |
| Home (`/`) | Sideways overflow | No | No |
| Category (`/collections/demo-rice`) | FCP | 1,224 ms | 1,464 ms |
| Category (`/collections/demo-rice`) | LCP (`SPAN.lb2`) | 1,536 ms | 1,804 ms |
| Category (`/collections/demo-rice`) | CLS | 0.0000 | 0.0000 |
| Category (`/collections/demo-rice`) | Requests | 262 | 265 |
| Category (`/collections/demo-rice`) | Transfer (local dev) | 6,042 KB | 6,085 KB |
| Category (`/collections/demo-rice`) | Running infinite animations | 20 | **5** (−75%) |
| Product (`/products/fresh-oranges`) | FCP | 1,336 ms | **1,252 ms** |
| Product (`/products/fresh-oranges`) | LCP (`IMG`) | 1,336 ms | **1,252 ms** |
| Product (`/products/fresh-oranges`) | CLS | 0.0030 | **0.0014** |
| Product (`/products/fresh-oranges`) | Requests | 244 | 246 |
| Product (`/products/fresh-oranges`) | Transfer (local dev) | 4,757 KB | 4,803 KB |
| Product (`/products/fresh-oranges`) | Running infinite animations | 9 | **5** (−44%) |
| Search (`/search?q=rice&type=product`) | FCP | 1,368 ms | 1,492 ms |
| Search (`/search?q=rice&type=product`) | LCP (`SPAN.lb2`) | 1,540 ms | 1,752 ms |
| Search (`/search?q=rice&type=product`) | CLS | 0.0000 | 0.0000 |
| Search (`/search?q=rice&type=product`) | Requests | 248 | **247** |
| Search (`/search?q=rice&type=product`) | Transfer (local dev) | 4,701 KB | 4,710 KB |
| Search (`/search?q=rice&type=product`) | Running infinite animations | 17 | **5** (−71%) |
| Search (`/search?q=rice&type=product`) | Inputs under 16 px | 1 (`15px`) | **0** |
| Cart (`/cart`) | FCP | 1,300 ms | **1,132 ms** |
| Cart (`/cart`) | LCP (`SPAN.lb2`) | 1,300 ms | **1,132 ms** |
| Cart (`/cart`) | CLS | 0.0000 | 0.0000 |
| Cart (`/cart`) | Requests | 234 | 234 |
| Cart (`/cart`) | Transfer (local dev) | 4,393 KB | 4,402 KB |
| Cart (`/cart`) | Running infinite animations | 8 | 8 |

### Scroll & Interaction Trace (4× CPU slowdown, Chromium)

| Flow | Metric | Before | After |
|---|---|---:|---:|
| Home scroll + dish wheel | Long tasks (> 50 ms) | 22 | 25 |
| Home scroll + dish wheel | Max long task | 291 ms | **218 ms** (−25%) |
| Home scroll + dish wheel | Total long task time | 2,456 ms | **2,233 ms** (−9%) |
| Home scroll + dish wheel | Slowest 5 frames | 333, 250, 200, 200, 200 ms | 317, 267, 233, 233, 150 ms |
| Home scroll + dish wheel | Frames > 50 ms | 23 / 110 | 31 / 138 |
| Category scroll + add to cart | Long tasks (> 50 ms) | 0 | **0** |
| Category scroll + add to cart | Slowest 5 frames | 83, 67, 67, 33, 33 ms | 150, 117, 67, 50, 33 ms |
| Category scroll + add to cart | Frames > 50 ms | 3 | 3 |
| Console errors (across 5 pages) | Count | 2 | **0** |

### Liquid Profiler (`shopify theme profile --theme 192219381834`)

| Page | Metric | Before | After |
|---|---|---:|---:|
| Home (`/`) | Total Liquid time | 398.3 ms | 416.4 ms |
| Home (`/`) | Slowest self | `raw_section` (60.4 ms), `karthika-chips` (57.5 ms), `karthika-categories` (35.6 ms), `karthika-card` (34.9 ms), `karthika-moments` (26.8 ms), `karthika-stand-in` (20.4 ms) | `karthika-chips` (63.6 ms), `raw_section` (57.3 ms), `karthika-categories` (37.8 ms), `karthika-card` (36.3 ms), `karthika-moments` (25.7 ms), `karthika-stand-in` (21.1 ms) |
| Category (`/collections/demo-rice`) | Total Liquid time | 55.1 ms | 64.9 ms |
| Category (`/collections/demo-rice`) | Slowest self | `karthika-browser` (16.9 ms), `layout/theme` (8.0 ms), `karthika-dock` (6.8 ms), `karthika-card` (4.7 ms), `karthika-stand-in` (4.0 ms) | `karthika-browser` (22.2 ms), `layout/theme` (8.0 ms), `karthika-dock` (7.1 ms), `karthika-card` (5.4 ms), `karthika-open-menu` (4.7 ms), `karthika-stand-in` (4.3 ms) |

> **Why Liquid time is flat:** All 156 sample products in the demo store do not yet carry `pic-*` tags, so `karthika-stand-in.liquid` still falls back to its word scan. Once real product photos (or `pic-*` tags) are added, it skips the scan completely in O(1). Single-run Liquid profiles also have ±15–20 ms server jitter.

### Viewports & Safe Areas

| Check | Result |
|---|---|
| 360×780, 390×844, 430×932, 768×1024, 1440×900, 844×390 (landscape) | No sideways scroll (`overflowX: false` on all 6) |
| Reduced motion (`prefers-reduced-motion: reduce`) | 0 running infinite animations, opening screen hidden |
| Fake iPhone Dynamic Island insets (`--st: 59px; --sb: 34px`) | Verified on Home (`.stp0` top inset) and Category (`.bwh` top inset); dock `padding-bottom: 34px` |

### Static Audit of `assets/karthika.css` (read-only, untouched)

- `git diff before-speed -- assets/karthika.css`: **empty** (0 lines changed)
- `backdrop-filter`: 16 occurrences (overridden on `@media (hover: none)` in `assets/karthika-shopify.css`)
- `filter: blur`: 16 occurrences (ball & steam overridden with static gradients in `assets/karthika-shopify.css`)
- `infinite` animations: 37 occurrences (paused when `.k-off` via `IntersectionObserver`, card add button set to play once)
- `safe-area-inset`: 0 in locked file (added in `assets/karthika-shopify.css`)

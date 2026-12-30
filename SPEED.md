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
| Home (`/`) | FCP | 2,092 ms | — |
| Home (`/`) | LCP (`IMG.bgp`) | 2,304 ms | — |
| Home (`/`) | CLS | 0.0018 | — |
| Home (`/`) | Requests | 309 | — |
| Home (`/`) | Transfer (local dev) | 10,281 KB | — |
| Home (`/`) | Running infinite animations | 60 | — |
| Home (`/`) | Inputs under 16 px | 1 (`14.75px`) | — |
| Home (`/`) | Sideways overflow | No | — |
| Category (`/collections/demo-rice`) | FCP | 1,224 ms | — |
| Category (`/collections/demo-rice`) | LCP (`SPAN.lb2`) | 1,536 ms | — |
| Category (`/collections/demo-rice`) | CLS | 0.0000 | — |
| Category (`/collections/demo-rice`) | Requests | 262 | — |
| Category (`/collections/demo-rice`) | Transfer (local dev) | 6,042 KB | — |
| Category (`/collections/demo-rice`) | Running infinite animations | 20 | — |
| Product (`/products/fresh-oranges`) | FCP | 1,336 ms | — |
| Product (`/products/fresh-oranges`) | LCP (`IMG`) | 1,336 ms | — |
| Product (`/products/fresh-oranges`) | CLS | 0.0030 | — |
| Product (`/products/fresh-oranges`) | Requests | 244 | — |
| Product (`/products/fresh-oranges`) | Transfer (local dev) | 4,757 KB | — |
| Product (`/products/fresh-oranges`) | Running infinite animations | 9 | — |
| Search (`/search?q=rice&type=product`) | FCP | 1,368 ms | — |
| Search (`/search?q=rice&type=product`) | LCP (`SPAN.lb2`) | 1,540 ms | — |
| Search (`/search?q=rice&type=product`) | CLS | 0.0000 | — |
| Search (`/search?q=rice&type=product`) | Requests | 248 | — |
| Search (`/search?q=rice&type=product`) | Transfer (local dev) | 4,701 KB | — |
| Search (`/search?q=rice&type=product`) | Running infinite animations | 17 | — |
| Search (`/search?q=rice&type=product`) | Inputs under 16 px | 1 (`15px`) | — |
| Cart (`/cart`) | FCP | 1,300 ms | — |
| Cart (`/cart`) | LCP (`SPAN.lb2`) | 1,300 ms | — |
| Cart (`/cart`) | CLS | 0.0000 | — |
| Cart (`/cart`) | Requests | 234 | — |
| Cart (`/cart`) | Transfer (local dev) | 4,393 KB | — |
| Cart (`/cart`) | Running infinite animations | 8 | — |

### Scroll & Interaction Trace (4× CPU slowdown, Chromium)

| Flow | Metric | Before | After |
|---|---|---:|---:|
| Home scroll + dish wheel | Long tasks (> 50 ms) | 22 | — |
| Home scroll + dish wheel | Max long task | 291 ms | — |
| Home scroll + dish wheel | Total long task time | 2,456 ms | — |
| Home scroll + dish wheel | Slowest 5 frames | 333, 250, 200, 200, 200 ms | — |
| Home scroll + dish wheel | Frames > 50 ms | 23 / 110 | — |
| Category scroll + add to cart | Long tasks (> 50 ms) | 0 | — |
| Category scroll + add to cart | Slowest 5 frames | 83, 67, 67, 33, 33 ms | — |
| Category scroll + add to cart | Frames > 50 ms | 3 | — |
| Console errors (across 5 pages) | Count | 2 | — |

### Liquid Profiler (`shopify theme profile --theme 192219381834`)

| Page | Metric | Before | After |
|---|---|---:|---:|
| Home (`/`) | Total Liquid time | 398.3 ms | — |
| Home (`/`) | Slowest self | `raw_section` (60.4 ms), `karthika-chips` (57.5 ms), `karthika-categories` (35.6 ms), `karthika-card` (34.9 ms), `karthika-moments` (26.8 ms), `karthika-stand-in` (20.4 ms) | — |
| Category (`/collections/demo-rice`) | Total Liquid time | 55.1 ms | — |
| Category (`/collections/demo-rice`) | Slowest self | `karthika-browser` (16.9 ms), `layout/theme` (8.0 ms), `karthika-dock` (6.8 ms), `karthika-card` (4.7 ms), `karthika-stand-in` (4.0 ms) | — |

### Static Audit of `assets/karthika.css` (read-only, untouched)

- `backdrop-filter`: 16 occurrences
- `filter: blur`: 16 occurrences
- `infinite` animations: 37 occurrences
- `safe-area-inset`: 0 occurrences
- `stroke-dashoffset`: 7 occurrences
- `mix-blend-mode`: 1 occurrence
- `@font-face`: 5 blocks

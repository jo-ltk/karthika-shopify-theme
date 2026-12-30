# Good morning — Karthika 2026 Speed & iPhone Pass

The theme **"Karthika 2026"** (`#192219381834`) is **not published**. The live theme (`#148178534474`) was never touched.

**Preview:** https://karthika-demo-cjracfc7.myshopify.com?preview_theme_id=192219381834&pb=0  
(log in to Shopify admin first)  
**Edit:** https://karthika-demo-cjracfc7.myshopify.com/admin/themes/192219381834/editor

## Before and after (390×844, 4× CPU slowdown, Chromium)

> Lighthouse mobile (5 runs median) is **not measured** because the storefront preview redirects to `/password`. Numbers below are from Playwright Chromium (4× CPU slowdown) on the local dev server (`127.0.0.1:9294`) and `shopify theme profile`. See `SPEED.md` for every page. Playwright is **not** a real iPhone.

| Metric | Before | After |
|---|---:|---:|
| Home requests | 309 | **163** (−47%) |
| Home transfer (local dev) | 10,281 KB | **8,242 KB** (−20%) |
| Home LCP (`IMG.bgp`) | 2,304 ms | 2,472 ms |
| Home CLS | 0.0018 | 0.0018 |
| Home running infinite animations | 60 | **47** |
| Category running infinite animations | 20 | **5** (−75%) |
| Product LCP / CLS | 1,336 ms / 0.0030 | **1,252 ms / 0.0014** |
| Cart LCP | 1,300 ms | **1,132 ms** |
| Inputs under 16 px (Home, Search) | 2 | **0** |
| Home scroll + wheel max long task | 291 ms | **218 ms** (−25%) |
| Home scroll + wheel total long tasks | 2,456 ms | **2,233 ms** (−9%) |
| Category scroll + add long tasks | 0 | **0** |
| Console errors (5 pages) | 2 | **0** |
| Sideways scroll (360–1440 & landscape) | None | **None** |
| `prefers-reduced-motion: reduce` | — | **0 infinite anims, opening hidden** |
| Home Liquid time (`shopify theme profile`) | 398.3 ms | 416.4 ms (±jitter; demo products lack `pic-*` tags) |
| Category Liquid time | 55.1 ms | 64.9 ms |

## What changed
- **iPhone safe areas & viewport** (`assets/karthika-shopify.css`): added `--st`, `--sb`, `--sl`, `--sr` using `env(safe-area-inset-*)`; applied top inset to `.stp0` (with matching height), `.hdr`, stuck `.sst`, `.bwh`, `.tb2`, `.ais .aih`, sheets, zoom, video, loading and opening; bottom inset to dock, `.stb`, `.ais .abar`, `.tst`, and bottom spacer; `100dvh`/`100svh`; solid `#f4f8f1` background; `scroll-padding-top`; `display: none` on closed overlays/opening; **all inputs ≥ 16 px**.
- **Scroll smoothness** (`assets/karthika-shopify.css`): disabled `backdrop-filter` on touch screens (`@media (hover: none)`) for `.gl`, `.hx:before`, `.hdr:before`, `.nv.gl`, `.kp.g` with solid high-opacity fallbacks; replaced live `filter: blur` on the glass ball and steam with static gradients; disabled `mix-blend-mode` on product photos on touch screens; paused all `infinite` animations off-screen via `.k-off`; made card add-button animate once instead of forever; capped wheel wind lines to 2; added `overscroll-behavior: contain`, scroll snap, `touch-action: manipulation`, and `content-visibility: auto; contain-intrinsic-size: auto 500px`.
- **Shared scheduler & touch feel** (`assets/karthika.js`, `assets/karthika-cook.js`): replaced separate `setInterval` loops with one shared scheduler that pauses when the tab is hidden, scrolling or touching; replaced `cook.js` 250 ms polling with `IntersectionObserver` and added gentle wheel drag momentum capped at 2 turns; switched fly-to-cart to `element.animate()` (`transform` + `opacity` only); cached window size out of scroll handlers; added `:active` scale `.96` (120 ms), shared CSS `linear()` spring, and 44×44 px minimum touch areas.
- **Faster load & Liquid** (`sections/karthika-dish.liquid`, `sections/karthika-categories.liquid`, `sections/karthika-search.liquid`, `snippets/karthika-stand-in.liquid`, `snippets/karthika-pic.liquid`, `snippets/karthika-card.liquid`): lazy-loaded `karthika-cook.js` when the wheel comes near or is touched; added O(1) `pic-*` tag lookup before the 200-word scan; skipped `karthika-art-name` when a category picture is already chosen; added `inputmode="search"` and `enterkeyhint="search"`; added a `size-adjust` fallback font for Host Grotesk.

## What was tried and changed back
- First safe-area pass put `padding-top: var(--st)` on `.hx` on Home, which created a gap between the logo and search bar while `.stp0` sat above it. Fixed by moving `--st` to `.stp0` (`height: calc(72.25px + var(--st))`).
- `snippets/karthika-pic.liquid` and `snippets/karthika-stand-in.liquid` used `@param {array} [tags]`, which `shopify theme check` flagged; changed to `{object}`.

## How to go back
- **Git:** `git checkout before-speed`
- **Theme settings/files:** push from `before-speed` to theme `192219381834` (never use `--live`).

## Test this on your iPhone (Safari **and** opened from Instagram)
1. Is the top free of the notch, on Home, a category and a recipe?
2. Scroll Home fast up and down. Does anything stick?
3. Turn the wheel, add a dish, open the cart.
4. Tap the search field. Does the page zoom?
5. Same again with Low Power Mode on.

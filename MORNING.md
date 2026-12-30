# Good morning — Karthika 2026 Version 5

The theme **"Karthika 2026"** (`#192219381834`) is **not published**. The live theme (`#148178534474`) was never touched.

**Preview:** https://karthika-demo-cjracfc7.myshopify.com?preview_theme_id=192219381834&pb=0  
(log in to Shopify admin first)  
**Edit:** https://karthika-demo-cjracfc7.myshopify.com/admin/themes/192219381834/editor

## What is done
- **Git & safety**: Tagged `before-v5`, branched `karthika-v5`, pulled editor settings before editing. Never touched `assets/karthika.css` or the live theme.
- **Sign-in page (`page.login`)**: Built [sections/karthika-login.liquid](file:///d:/works/IT/Karthika/sections/karthika-login.liquid) and [templates/page.login.json](file:///d:/works/IT/Karthika/templates/page.login.json) matching `Login.dc.html`. No deprecated Liquid `customer_login` forms are used. Email submits redirect to `routes.storefront_login_url` with `login_hint` (email encoded alone) and `return_to`. Updated "Log in" / "Sign in" links in `karthika-account`, `karthika-again`, and `karthika-cart` to point to `/pages/login`.
- **Today's offers drop bar**: Built [sections/karthika-offers-drop.liquid](file:///d:/works/IT/Karthika/sections/karthika-offers-drop.liquid) and wired it into `templates/index.json` with empty product pickers (no fake offer or sample price shown). Drops once a day per visitor (`localStorage`), shows real Shopify prices, adds via `/cart/add.js` only on tap, and hides when dismissed, sold out, empty, or when the cart already has items.
- **Home cleanup**: Disabled the YouTube block (`videos`) on Home and set `show_youtube: false` on Home's `dish` section. Season posters kept; no basket poster on Home.
- **Cart bar**: Added the v5 delivery truck SVG on the top edge of the cart bar in [sections/karthika-dock.liquid](file:///d:/works/IT/Karthika/sections/karthika-dock.liquid) (red-to-orange fill on yellow track) synced with cart updates. When scrolled down (`.ca.sm`), a `conic-gradient` ring fills around the product thumbnail toward `$100` free delivery.
- **Categories**: Switched `toSub` and `mainTo` scrolling in [assets/karthika.js](file:///d:/works/IT/Karthika/assets/karthika.js) to instant (`behavior: 'auto'`) so tapping a category opens immediately with no jump or flying-card animation.
- **AI Research page v5**: Added [assets/karthika-recipes-v5.json](file:///d:/works/IT/Karthika/assets/karthika-recipes-v5.json) and [assets/karthika-ai-v5.js](file:///d:/works/IT/Karthika/assets/karthika-ai-v5.js), lazy-loaded **only** on pages with `[data-k-wheel]`. Includes:
  - **Singapore tab first** with quick-pick Singapore dish chips.
  - **Ready mix / From scratch** toggle (third-party curry mixes are explicitly labelled as third-party brands).
  - **Cook with me** modal (one step per screen, static row of ingredients, minute timer parsed from steps, Read aloud via `speechSynthesis`, screen WakeLock).
  - **Check your list** sheet before adding to cart (predictive search via `/search/suggest.json`, `Change` replacement flow, and `Ask the store` contact form fallback).
  - **Karthika on YouTube** block settings inside `karthika-dish.liquid` (off on Home, configurable for the AI page).
- **Footer links**: Defaulted social links in [sections/karthika-footer.liquid](file:///d:/works/IT/Karthika/sections/karthika-footer.liquid) to:
  - Facebook: `https://www.facebook.com/KarthikaEnterprises/`
  - Instagram: `https://www.instagram.com/karthika_sg`
  - YouTube: `https://www.youtube.com/@karthikaenterprises`
- **Motion & speed**: Added `@view-transition { navigation: auto; }` and product photo `view-transition-name: k-prod-hero` in `karthika-v5.css` / `karthika-v5.js`. Respects `prefers-reduced-motion` and iPhone safe-area insets.
- **Validation**: `shopify theme check --fail-level error` passed with **0 errors** (324 pre-existing warnings in legacy/design-kit folders).

## What is NOT done (needs apps, Admin branding, or manual checks)
- **Order-placed packing/truck animation**: Requires a Checkout UI extension / app block on the Thank you page (not available inside a theme).
- **Points, coin deposit, and gift cards**: Require Shopify apps; nothing fake was built.
- **Live Lighthouse / Playwright 390×844 visual checks**: Storefront preview redirects to `/password` from CLI. Not measured in this run; please test on your iPhone / browser using the preview link above.
- **Existing templates**: Verified all 38 active JSON templates exist; no store products, collections, prices, URLs, or apps were changed or deleted.

## Exact Shopify Admin steps to create the Sign in & Sign up pages
A theme template (`page.login.json`, `page.register.json`) is **not** a URL by itself — Shopify needs real published pages using those templates (that is why `/pages/login` returned 404).
1. Go to **Shopify Admin → Online Store → Pages → Add page**:
   - **Title:** `Sign in`
   - **Search engine listing → URL handle:** `login`
   - **Visibility:** `Visible`
   - **Theme template:** `login` (`templates/page.login.json`)
   - Click **Save**.
2. Click **Add page** again:
   - **Title:** `Sign up`
   - **Search engine listing → URL handle:** `register`
   - **Visibility:** `Visible`
   - **Theme template:** `register` (`templates/page.register.json`)
   - Click **Save**.
3. Test links:
   - `/pages/login?view=login` (Sign in)
   - `/pages/register?view=register` (Sign up)

## Exact Shopify Admin steps to brand the hosted 6-digit code screen & account pages
Shopify hosts the 6-digit email code screen and customer account pages, so they cannot live in theme Liquid:
1. Go to **Shopify Admin → Settings → Checkout**.
2. Click **Customize** next to your checkout configuration.
3. Open **Settings** (gear icon) → **Branding**:
   - **Logo**: Upload the Karthika Supermarket logo.
   - **Colors → Accent / Button**: Set to Karthika green `#0b6a3c`.
   - **Colors → Background**: Set to `#f4f8f1` (light green-tinted white) and card background to `#ffffff`.
   - **Typography**: Select a clean geometric sans-serif (closest match to Host Grotesk).
4. Click **Save**. These branding settings apply automatically to **Checkout**, the **6-digit login code screen**, and **Customer account pages**.

## What I need from you
1. **Create the Login page** in **Admin → Online Store → Pages → Add page**:
   - Title: `Login` (handle: `login`)
   - Theme template: `page.login`
2. **Pick Today's offers** (optional) in the Theme Editor → **Karthika today's offers** (select up to 2 in-stock products; only add offer text if the store really runs that offer).
3. **Add YouTube videos** (optional) in the AI Research page's **Karthika cooking wheel** section.
4. **How to roll back**: `git checkout before-v5` and push to theme `192219381834` (never use `--live`).

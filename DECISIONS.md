# Decisions

Choices made while moving the design into the theme, with the safest option taken each time.

## Git and theme
- The local theme was the starting point. It matched the live theme, plus Joel's newer local script fixes. Those were committed first.
- Commits are local, on `karthika-2026`. Nothing was pushed to GitHub and `main` was not touched.
- `.agents/tasks/` and `design-screenshots/` were left out of the commits.
- All pushes went to theme `192219381834`. The live theme `148178534474` was never pushed to.

## Kit files with the same name as old files
- Three names clashed: the logo image, the logo snippet and the wishlist section. The kit version took the name. The two old Liquid files are kept as `old-karthika-logo` and `old-karthika-wishlist`.
- Old sections, snippets and assets stay in the theme because the `*.old-design.json` templates need them. New pages do not load them.
- `karthika.css` is unchanged (its fingerprint matches). Small fixes are at the end of `karthika-shopify.css`.

## Store data
- There is no categories menu, and menus must not be changed. Categories come from the product types. Each section has a menu setting for later.
- Pack size comes from the metafield, then the variant name, then the product weight.
- Offers are computed from the real compare-at price. An offer disappears when it ends or sells out.
- "Popular this week" was removed from Home. There is no data behind it.
- Shopify allows 25 sections on a page and the kit Home had 29. Four sample brand sections were removed.
- Brands, brand ad, recipes, videos and festival boxes are on Home but hidden, because they need photos or pages.
- "Shop by brand" is hidden because every product has the brand Karthika.
- Pongal is 15 January 2027. Ghee and Clay Pots became Coconut and Banana, which the store sells.
- Yellow "text needed" notes show only in the theme editor.

## Pages the store does not have
- No pages were created. These open as views: `/search?view=wishlist`, `/search?view=list`, `/search?view=buy-again`, `/collections/all?view=specials`, `/collections/all?view=season`.
- The wishlist uses the same browser storage as the old theme, so saved items stay.

## Old features
- The old AI address `/apps/karthika/recommend` only gives an empty list, so it is not connected. The old table of dishes and ingredients was moved, and each ingredient is searched in the store.
- The old delivery-area pop-up had no effect on shipping. The green strip now shows the store address.
- Back in stock uses the contact form, because no app is installed.
- The contact map is a Google Maps frame with no key. It can be switched off in the section.
- The old script that replaced Shopify's standard actions was dropped.
- The restaurant form has an email field that the design lacks. Without it the store cannot reply.
- The restaurant page leaves out "own prices" and "pay later". They are promises only the store can make.
- Points: no balance is shown, because there is no points app.
- The onboarding slides are not used, as the kit says.
- Old `templates/customers` files were left alone. The store uses Shopify's new account pages, so they are never shown.

## Translations
- 60 missing cart texts were added in 30 languages. "Go to cart" reuses each language's own "View cart". "Adding..." was translated by me and not checked by a native speaker.

# Decisions for design version 2

## Git and theme
- Work is on branch `karthika-v2`, local commits only. Tag `before-v2` is the theme before the update. Every upload went to theme `192219381834`, with `--nodelete`.
- Both design kits are in the project folder but not in Git and not uploaded.
- 127 kit files were copied as they are. 16 files had store changes: they got the new version, with the store change put back.
- `karthika.css` is unchanged (its fingerprint matches `LOCK.sha256`). Small position fixes are at the end of `karthika-shopify.css`.

## Home
- Shopify allows 25 sections. Rows with no products were removed: Premier, Organics, Swadeshi, Mamaearth, their ads, festival boxes. The language row was removed because the store has one language.
- "Moon Dates" and "Tiffany toffee" are hidden, because the store does not sell them.
- "Under $5" shows the lowest real price of an item in stock. The two offer boxes show real discounts and hide when the offer ends or sells out.
- Poster dates were checked for 2027: Pongal 15 January, Chinese New Year 6 and 7 February, Hari Raya Puasa 10 March, National Day 9 August, Deepavali 28 October.

## Cart, delivery and account
- Fee 10 and free above 100, as in the design. Shopify's real rates could not be read: the local preview loses the cart on that request.
- "Goes well with your items" is off until a collection is chosen.
- The pages "Account" and "Wishlist" were not created, because there was no admin access. The links open `/search?view=account` and `/search?view=wishlist`.
- Help, FAQs and Delivery open as views of the contact page until they have their own pages.
- The WhatsApp row is hidden while there is no number. "How do points work?" is still open, because the store has no points app.

## Pictures
- Categories, dishes and the Pongal page use the kit's pictures while the store has none. Product cards use only the store's photos.

# Decisions for the production check, 29 December 2026

## Safety
- PUBLISH was "no", so nothing was published. Every upload went to theme `192219381834`. No product, price, collection, menu, handle, app, domain, payment or shipping setting was changed, and no address changed.
- Tag `before-production` is the theme before this work. The settings from the theme editor were pulled first: they were the same as in Git.
- `.env` holds app and AI keys. They were not opened for this work, not used and not printed. So the Shopify admin (orders, pages, payments, shipping) could not be read or changed.
- The checkout asks for the store password. I did not try to go around it.

## Order and delivery
- The free delivery bar stays as in the design: free **above** $100. At exactly $100 the cart still counts $10.
- The real delivery prices could not be read. The local preview empties the cart when it asks for them, so the empty answer proves nothing.
- "Item is sold out" in the cart was added but not tested, because that needs a stock change.

## Pages and links
- Blocks without a real page behind them are hidden. No link goes to `#`.
- Points: no points app, so nothing links to the page. The page stays for later.
- Festival box: the page works, but nothing links to it. Its products are chosen by you.
- Terms uses only sentences that were already approved on the Delivery page. Privacy shows the policy from Shopify.
- The footer has its own fixed links until you choose a menu in the theme editor.
- Pages that do not exist in Shopify yet open as views, such as `/pages/contact?view=faqs`. Google sees these as one page (Contact) until you create them.

## Cooking box and videos
- No dishes are saved in Shopify (`karthika_dish`) and I could not add them. The theme has a list of 45 dish lines, with Malayalam names. It only shows products that exist.
- No AI address is set, so the camera button is hidden.
- The YouTube channel has 7 videos. All are store adverts or greetings, none is a cooking video. So no card uses them. The YouTube setting is ready, and "More on YouTube" links to the channel.

## Speed
- No picture and no section was removed.
- Motion stops when it is off the screen. A phone that drops many frames while scrolling gets fewer small extras for that visit.
- Home parts far below are laid out only when they come near (`content-visibility`). The page height and the Back button stay right.
- The next page starts to load when a finger touches its link. Not for the cart, account, checkout or buttons that open a sheet.
- Old theme files stay in the theme, because the old design still needs them. No page of the new design loads them.
- Some motion in the locked `karthika.css` changes width or height after a tap. It was left as designed.
- Shopify's own scripts cannot be removed by a theme.

## Tests
- The preview runs on `http`, where Safari's engine does not send the cart cookie. A small `https` relay (`scripts/shop-test/https.mjs`) solves that. It is only for tests.
- Contact, newsletter and back-in-stock forms were tested up to the send button, because sending would create real messages.

# Decisions for design version 3

## Safety
- PUBLISH was "no". All uploads went to theme `192219381834`. The live theme was not touched. No store data changed.
- Tag `before-v3` is the theme before this work. Settings from the theme editor were pulled first; only Shopify's formatting differed.
- The version 2 kit is now `karthika-design-kit-v2`. It is not in Git and not uploaded.
- `.env` was not opened. There is no admin login for store commands, so no menu, collection or tag was added.

## Files
- Store changes were merged back into the new files with a three-way merge (version 2 kit, store, version 3).
- `karthika-shopify.css`: the version 3 file first, then the store's own rules.
- The extra icon font `karthika-icons-2` and its style in the layout are gone: version 3 loads `karthika-icons-3` itself.
- The product row keeps the store's "Which products" choice and gained the version 3 picture and "Try this".

## Home
- The merge helper dropped two store settings it does not know: the Specials "lower price" pick and the YouTube channel. Both were put back.
- Category tiles and brands are exactly the store's own. The kit's sample tiles were not added.
- Chips, Shop by the moment, Pongal, Small prices and the brand banner are switched off: empty, they would show a title with nothing under it, or a brand the store does not sell.
- "Under $5" and "Under $10" links were not used: the store has no Price filter, so they showed dearer products too.
- The cart bar has no offers: the store does not sell Tiffany toffee or Moon Dates.

## Tests
- The category browser was run with the theme's own section, script and CSS on made-up products, outside Shopify. That test is not part of the repository.

# Decisions for the sample data

- This part replaces some version 3 choices above: the switched-off blocks are on, the kit's category tiles are used, and the cart bar has two offers. All of it is sample data for the demo store.
- Sub category collections use tags (`demo-main-...`, `demo-sub-...`), so the removal script can find everything.
- The removal script deletes a product only if it has the tag `demo` and a handle that starts with `demo-`. The menu and pages come from `demo-data.json`.
- "Under $5" on category pages stays without a filter until the Price filter is added in Search & Discovery.
- WebKit test: Playwright waits forever after a link is touched, because it takes the theme's prefetch for a page change. The same steps pass with plain touches.

# Decisions for speed and iPhone work, 30 December 2026

- PUBLISH was "no". All uploads went to unpublished theme `192219381834` ("Karthika 2026"). The live theme `148178534474` was never pushed to.
- Baseline tag: `before-speed` (commit `3f0550c`), including pulled theme settings from `192219381834`. Work is on branch `karthika-speed`.
- `assets/karthika.css` was not modified at all (`git diff before-speed -- assets/karthika.css` is empty). All CSS fixes were appended to `assets/karthika-shopify.css`.
- Lighthouse mobile against the shared preview URL (`?preview_theme_id=192219381834&pb=0`) could not run because the storefront redirects unauthenticated visitors to `/password`. Instead, Chromium via Playwright at `390×844` with `4×` CPU slowdown against `http://127.0.0.1:9294` (`shopify theme dev`) and `shopify theme profile` were used, and reported honestly in `SPEED.md`.
- Home safe-area top inset was moved from `.hx` to `.stp0` (the topmost green location bar) with `height: calc(72.25px + var(--st))` after visual verification with fake insets (`--st: 59px; --sb: 34px`) caught a gap inside the header.
- Inputs are forced to `font-size: max(16px, 1em)` unconditionally (not only under `@supports (-webkit-touch-callout: none)`) so mobile browsers never auto-zoom on focus.
- Section Rendering API lazy-loading of far-down Home sections was skipped for now because Home already uses `content-visibility: auto; contain-intrinsic-size: auto 500px` and `karthika-cook.js` lazy-loading, avoiding extra section-fetch complexity and layout risk.
- View transitions (`@view-transition { navigation: auto; }`) were already in `assets/karthika-shopify.css` with `.dk2` standing still and reduced-motion respected, so they were left untouched.


## Version 5 Decisions (`karthika-v5`)
- **Base branch**: Branched `karthika-v5` from `karthika-speed` (tag `before-v5`) because `karthika-speed` already contains the dish wheel (`karthika-v4`) plus the iPhone safe-area and performance pass.
- **Sign-in page (`page.login`)**: Built `sections/karthika-login.liquid` and `templates/page.login.json` using the approved `Login.dc.html` layout. No deprecated Liquid `customer_login` forms are used. Submitting the email redirects to `routes.storefront_login_url` with `login_hint` (email encoded alone) and `return_to`. All "Log in" / "Sign in" links in Karthika sections (`karthika-account`, `karthika-again`, `karthika-cart`) point to `pages.login.url | default: '/pages/login'`.
- **Today's offers drop bar**: Built `sections/karthika-offers-drop.liquid`, placed in `templates/index.json` with empty product pickers by default so no fake offer or sample price is ever displayed. Once a store editor picks 1–2 in-stock products, it drops once per day per visitor (`localStorage`), shows real Shopify prices, adds via `/cart/add.js` only on tap, and hides when the cart already has items or dismissed.
- **Home cleanup**: Disabled `videos` (`karthika-videos`) on Home and set `show_youtube: false` on Home's `dish` section. Kept season posters intact; no basket poster is configured on Home.
- **Cart bar truck & scroll ring**: Added the v5 delivery truck SVG on the top edge of the cart bar in `sections/karthika-dock.liquid` (red-to-orange fill on yellow track) synced via `karthika:cart` events and a `MutationObserver` on the cart bar summary. When scrolled down (`.ca.sm`), a `conic-gradient` ring fills around the product thumbnail toward free delivery (`$100`).
- **Categories**: Switched `toSub` and `mainTo` scrolling in `assets/karthika.js` to instant (`behavior: 'auto'`) so tapping a category opens immediately with no jump or flying-card animation.
- **AI Research page v5**: Added `assets/karthika-recipes-v5.json` (copied from `v5/recipes.json`) and `assets/karthika-ai-v5.js`, lazy-loaded ONLY on pages containing `[data-k-wheel]`. Added Singapore tab first, Ready mix / From scratch toggle, Cook with me modal (one step per screen, static row of ingredients, minute timer, Read aloud via `speechSynthesis`, screen WakeLock), Check your list sheet (predictive search `/search/suggest.json`, Change swap flow, Ask the store `/contact#contact_form` fallback), and Karthika on YouTube block settings. Third-party curry mixes are explicitly labelled as third-party brands.
- **Footer social links**: Added exact defaults (`https://www.facebook.com/KarthikaEnterprises/`, `https://www.instagram.com/karthika_sg`, `https://www.youtube.com/@karthikaenterprises`) in `sections/karthika-footer.liquid`.
- **Skipped items requiring apps/platform**: Order-placed packing/truck animation (requires Thank you page app block), Points, Coin deposit, and Gift card purchase (require Shopify apps). Hosted login code screen and customer account pages cannot live in the theme and require Shopify Admin branding.

# Good morning

**The demo store now has sample data, and every version 3 block shows in "Karthika 2026".** The theme is **not published**.

**Preview:** https://karthika-demo-cjracfc7.myshopify.com?preview_theme_id=192219381834
(log in to Shopify admin first)
**Edit:** https://karthika-demo-cjracfc7.myshopify.com/admin/themes/192219381834/editor

## What I added to the store
- **156 sample products**, tagged `demo`. 6 are sold out. They have no photos, so all show the same purple pack.
- **84 collections**, handles start with `demo-`: 14 main and 54 sub categories, plus best sellers, new, offers, price, Pongal and Kerala ones.
- **Menu "Karthika categories".** Your other menus are unchanged.
- **Pages** "Account" and "Wishlist".
- **"Goes well with"** products on 37 sample products. "Buy together" uses them too.

No existing product, collection, menu or page was changed.

**Sample products and collections are published to the Online Store, not only to this preview.** Your live theme can show them too, for example in search and "all products". I did not check the live theme with them.

## What I changed in the theme settings
- Switched on: chips, Shop by the moment, small prices, Pongal, brand banner, brands.
- Connected: best sellers, specials, Aisle of the day, category pages, cart shelves.
- Two cart bar offers: Moon Dates and Tiffany toffee.
- **Replaced your own settings:** your category tiles are now the design's 14 tiles, and your one "Karthika" brand is now six sample brands.
- **Switched off, not deleted:** your Fresh Fruits, Fresh Produce and Spices rows.

## What you must click
1. **Price filter:** open the free Search & Discovery app, then Filters, and add **Price**. Until then the "Under $5" button on category pages does nothing.
2. **Currency:** the store currency is Singapore dollars (SGD). My preview was treated as a US visitor and showed converted prices (11.50 became 9.00). Open the preview from Singapore and check that prices match Admin. The "$100 free delivery" text is a fixed number and does not convert.
3. **Still open from before:** delivery rates ($10, free above $100), Cash on Delivery, one test order.

The **Pongal block and chip end on 16 January 2027.**

## What I checked
- **Against the kit's pictures at 390 x 844:** Home, all categories, category pages, product and cart have the same layout. Products, photos and posters differ. Nothing needed fixing except the Pongal products, which I now choose by name.
- **New blocks:** chips, moments, aisles, Show 12 more, category browser, Buy together, cart shelves and the cart bar offer work in Chrome and in WebKit (Safari's engine). Only "Under $5" fails, because of the Price filter.
- **Older shopping test:** 53 of 55 steps pass in Chrome. The other 2 expect the old 20 products: one expects no basmati rice, one expects the curd on page 1 of all products.
- **No sideways scroll** at 360, 430, 768 and 1440 (Chrome). Theme check has no errors. `karthika.css` is unchanged.

**Not checked:** the Brand button, signed-in account, a real order, a real iPhone, the theme editor.

## Remove the sample data later
Do this in order, in the project folder:

1. Put the theme settings back. This also undoes later changes to these files:
   `git checkout demo-before -- templates config`
   `shopify theme push --store karthika-demo-cjracfc7.myshopify.com --theme 192219381834 --only "templates/*.json" --only config/settings_data.json`
2. See what would be deleted (deletes nothing): `node scripts/demo-data/remove.mjs`
3. Delete it. **This cannot be undone:** `node scripts/demo-data/remove.mjs --yes`

I ran step 2 and it lists the right items. I have not run steps 1 and 3. Keep `scripts/demo-data/demo-data.json`, the script needs it. If the login has expired, run `shopify store auth` again.

## Publish, and go back
**Remove the sample data before you publish for real customers.**
**Publish:** Online Store, Themes, "Karthika 2026", Publish.
**Go back after publishing:** publish "Karthika Supermarket" (ID `148178534474`).

Work is on branch `karthika-v3`, on this computer only. The sample data scripts, the new theme settings and these notes are not committed yet.

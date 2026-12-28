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

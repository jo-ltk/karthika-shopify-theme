# Good morning, Joel

The new Karthika design is on a new theme, **"Karthika 2026"**. It is **not published**. Customers still see the old theme.

**Preview:** https://karthika-demo-cjracfc7.myshopify.com?preview_theme_id=192219381834
(Log in to Shopify admin first, because the store has a password.)
**Edit:** https://karthika-demo-cjracfc7.myshopify.com/admin/themes/192219381834/editor

## Look at these first

1. **15 of your 20 products are sold out.** Most cards say "SOLD OUT". Add stock before you show the site to anyone.
2. **On a laptop the site is a phone-width column in the middle.** The kit has no laptop design. If you need one, do not publish yet.
3. **Home was slow in my test** (speed score 32 of 100, main content after 11 s on a slowed-down test phone, through my local preview). Test the real preview link on your phone.

## Done

- Home, categories, all products, category, product, search, cart, wishlist, 404, blog, contact, privacy, gift card and password pages have the new design.
- New: Specials, Season (Pongal), Brand, Paste your list, Buy again, "Tell me when it is back".
- Products, prices, sizes, stock and discounts are your real ones.
- No page address changed. I checked 42 addresses and 58 more links. All open.
- Add, minus, fast taps, stock limit, cart, gift fields, search, filters, load more, wishlist, dish box and paste list work in Chrome and in WebKit (the Safari engine). Filters, load more and the dish box were tested in Chrome only.
- Saved wishlists carry over.

## Not done, or not tested

| What | Why |
|---|---|
| Points balance, monthly orders, pickup, delivery area check | No app or data for them in the store |
| Reading a photo of a dish | No AI service. The camera button is in the design, but it finds nothing. Typing a dish works |
| Sending the contact, newsletter and stock alert forms | They would send real messages. Please send one of each |
| Buy again when signed in, blog post page, buying a gift card | No test customer, no posts, no gift card product |
| Theme editor and checkout | I did not open them. The checkout button points to checkout |
| Pages for help, FAQs, delivery, coin deposit, restaurants, points, about | Templates are ready, but the store has no such pages |

## What you must add

- **Photos:** season, store, brand logos. Product photos look best on white. "Fresh Green Grapes" shows black grapes, and "Kerala Mixture" has no photo.
- **Text:** opening hours, delivery areas and fees, returns. To use a ready page: Online Store, Pages, Add page, then choose its template (help, faqs, delivery and so on).
- **"Tell me when it is back"** only sends you an email. You must write to the customer yourself, or install an app.
- **After 15 January:** change or hide the Pongal section on Home and in the Season template.
- **Checkout and account pages:** Settings, Checkout, Customize. Logo `assets/karthika-logo.png`, buttons `#0b6a3c`, page `#f4f8f1`, accent `#ffc23c`, text `#13291c`. Font: Host Grotesk, or the closest one in the list.
- **App embeds:** I found none to switch on. Check Theme settings, App embeds once.

## Publish

Online Store, Themes, "Karthika 2026", Publish.

**Go back:** Online Store, Themes, "Karthika Supermarket" (ID `148178534474`), Publish.

The code is on branch `karthika-2026`, not pushed to GitHub. The old code is at tag `before-redesign`. My choices are in `DECISIONS.md`, and the full list of old parts is in `INVENTORY.md`.

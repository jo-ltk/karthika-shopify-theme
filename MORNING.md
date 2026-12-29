# Good morning, Joel

Design version 2 is on the theme **"Karthika 2026"**. It is **not published**. Customers still see the old theme.

**Preview:** https://karthika-demo-cjracfc7.myshopify.com?preview_theme_id=192219381834
(Log in to Shopify admin first, because the store has a password.)
**Edit:** https://karthika-demo-cjracfc7.myshopify.com/admin/themes/192219381834/editor

## Before you publish

1. **Cash on Delivery:** Settings, Payments, Manual payment methods. The site says you take cash, so switch it on.
2. **Shipping:** Settings, Shipping and delivery: **$10**, and **free above $100**. I could not read your real rates. If they are different, change the two numbers in the Cart section, the moving strip on Home and the text in Delivery and FAQs.
3. **Stock:** 15 of your 20 products are sold out.
4. **One test order**, signed in with your own email. Check that the day, time and "if sold out" choice show under "Additional details" of the order, and that the order shows on the Account page. If it does not, tell me: "Orders" can open Shopify's own page instead.

## Updated

- Posters, promo banner, moving strip, cooking cards and the new sizes on all pages.
- Cart: free delivery bar, day and time, sold-out choice, promo code.
- Our own Account page. Only the login code and changing an address open on Shopify.
- Delivery and FAQ pages with the approved texts. Your old settings are kept. All 52 addresses I checked answer as before.

## Tested

I tested a local preview of this same theme, in Chrome and WebKit (the Safari engine), at 5 screen widths. Accessibility is 96 to 98 of 100. Home's speed score went from 34 to 51. The main picture shows after 2.9 s (it was 9.5 s), but the first paint is later: 2.8 s (it was 1.6 s), because the new design file is bigger.

## Not done, or not tested

| What | Why |
|---|---|
| Account when signed in, "Order again" with real orders | No test customer |
| A real promo code | I have no code. A wrong code shows the right message |
| Checkout and orders | I stopped at the checkout button |
| Sending the contact and newsletter forms | They would send real messages |
| Videos | None in the store. The cards show food photos |
| Moon Dates and Tiffany toffee banners | Hidden. You do not sell these products yet |
| Some brand rows, brand ads and festival boxes on Home | Removed. Shopify allows 25 sections and these had no products |

## What you can add

- **Account and Wishlist pages:** Online Store, Pages, Add page. Title "Account", template `account`. Then "Wishlist", template `wishlist`. The links work without them too.
- **WhatsApp number:** in the theme editor, in the Help and Contact sections. The row is hidden until then.
- **Videos:** upright, under 30 seconds. Upload in Content, Files, then choose them in "Watch and shop".
- **Product details:** Settings, Custom data, Products. Add text fields `custom.diet`, `custom.ingredients`, `custom.storage`, `custom.best_before`. Empty ones stay hidden.
- **"Goes well with your items":** choose a collection in the Cart section.
- **Login and address screens:** Settings, Checkout, Customize. Logo `assets/karthika-logo.png`, buttons `#0b6a3c`, page `#f4f8f1`, accent `#ffc23c`, text `#13291c`.
- **After 15 January:** change the Pongal page (Season template).

## Publish, and go back

**Publish:** Online Store, Themes, "Karthika 2026", Publish.
**Go back:** Online Store, Themes, "Karthika Supermarket" (ID `148178534474`), Publish.

The code is on branch `karthika-v2`, not pushed to GitHub. The theme before this update is at tag `before-v2`. My choices are in `DECISIONS.md`.

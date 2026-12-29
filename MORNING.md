# Good morning

**"Karthika 2026" now has design version 3.** It is **not published**. Customers still see the old theme.

**Preview:** https://karthika-demo-cjracfc7.myshopify.com?preview_theme_id=192219381834
(log in to Shopify admin first)
**Edit:** https://karthika-demo-cjracfc7.myshopify.com/admin/themes/192219381834/editor

## Updated
- **Home:** new, shorter order. Posters, categories, order again, cooking box, specials, videos, Keep exploring with "Show 12 more", newsletter. Your Fresh Produce, Spices and Fresh Fruits rows are kept.
- **Cart bar:** free delivery line that fills. **Back to top** button. **New icon font.**
- **Product page:** delivery line. "Buy together" and "Goes well with" appear once you choose products.
- **Account page:** your "New ways to shop" tiles moved here.

## Built, but you cannot see it yet
Your store has no categories menu and no collections for these (only "Home page" and an empty "Festive Picks"). I had no admin access to add them.

| Block | What it needs | Then |
|---|---|---|
| New category pages, Aisle of the day | Menu with main and sub categories, each a collection | Choose the menu in those blocks |
| Best sellers, Colour aisle | Collections | Choose them in the block |
| Chips, Shop by the moment, Pongal, Small prices, brand banner | Collections or real links | Choose them, then **switch the block on** (it is off) |
| Cart "Small items under $3" | A collection | Choose it in the cart section |

The **Pongal block ends on 16 January.**

## Gone from Home with version 3
Two offer boxes, Featured, Kerala favourites, New Arrival, Under $5, banners, the extra boxes and searches. Also the posters "Celebrate", "Tea time snacks" and "Weekend". Price per 100 g now shows on the product page and new category pages only (approved design).

## What you must do in Shopify
1. **Price filter:** in the free Search & Discovery app, add the **Price** filter. Without it "Under $5" cannot filter.
2. **Goes well with / Buy together:** choose "complementary products" in the same app.
3. Make the menu and collections above. Price collections: under $2, $5, $10 and small items under $3. Nothing costs under $2 today.
4. Add tags `bestseller` or `new` only where true. I added none.
5. Still open from before: delivery $10 and free above $100, currency (now US dollars), Cash on Delivery, stock, and one test order with the Bogus Gateway.

## What I checked
- Theme check: no errors. `karthika.css` is unchanged.
- 55 shopping steps in Chrome and in WebKit (Safari's engine). All passed, one only when run again on its own.
- 87 pages: no dead link or missing picture. No sideways scroll at 360, 430, 768, 1440.
- **Category pages:** tested with made-up sample products on my computer, **not on your store**. Please check them again after you make the menu.
- **Speed:** pages came in about 1 second in the local preview. With 20 products I cannot judge big categories.

**Not checked:** signed-in account, a real order, sending the contact and newsletter forms, a real iPhone, the theme editor.

## Publish, and go back
**Publish:** Online Store, Themes, "Karthika 2026", Publish.
**Go back after publishing:** publish "Karthika Supermarket" (ID `148178534474`).
**Undo version 3 in the preview theme:** `git checkout before-v3`, then `shopify theme push --theme 192219381834`.

Work is on branch `karthika-v3`, on this computer only. My choices are in `DECISIONS.md`.

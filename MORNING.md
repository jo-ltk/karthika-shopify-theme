# Good morning, Joel

The theme **"Karthika 2026"** is ready for your own check. It is **not published**. Customers still see the old theme.

**Preview:** https://karthika-demo-cjracfc7.myshopify.com?preview_theme_id=192219381834
(Log in to Shopify admin first, because the store has a password.)
**Edit:** https://karthika-demo-cjracfc7.myshopify.com/admin/themes/192219381834/editor

**Do not publish yet.** No test order was placed. The checkout asks for the store password, so I stopped there. First do the five steps below.

## What you must do in Shopify

1. **Delivery price:** Settings, Shipping and delivery. Singapore needs **$10**, and **$0 for orders above $100**. The cart shows these numbers, but the checkout uses Shopify's. I could not read them. At exactly $100 the cart still counts $10.
2. **Currency:** the store sells in **US dollars**. If you want Singapore dollars, change it in Settings, General, before the first real order. Later you need Shopify's help.
3. **Cash on Delivery:** Settings, Payments, Manual payment methods, Cash on Delivery.
4. **Stock:** only 5 of your 20 products are in stock: breakfast combo, tender coconut, oranges, green grapes and curd.
5. **One test order.** This is a development store, so use Shopify's test payment:
   - Settings, Payments, choose the provider "(for testing) Bogus Gateway", activate it.
   - Order one item, signed in with your own email. Card number `1`, any name, a future date, CVV `111`.
   - Check: the checkout total is the same as the cart, the thank you page, the email, and the order on our Account page.
   - In the admin order, day, time and "If sold out" must show under "Additional details".
   - Cancel the order. Switch the Bogus Gateway off.

**Checkout and thank you page** belong to Shopify. Settings, Checkout, Customize:
- Logo: `assets/karthika-logo.png`. Buttons `#0b6a3c`, accent `#ffc23c`, page `#f4f8f1`, text `#13291c`.
- Font: Host Grotesk if it is in the list. If not, take a simple one, such as Inter.
- Thank you text: Online Store, Themes, the three dots, "Edit default theme content", then the checkout part. Suggested: "Thank you. We will call you if an item is sold out. Please keep cash ready."

## What works now

- 55 shopping steps, each tested in Chrome and in WebKit, the engine of Safari: all pass. They cover adding, cart, filter, sort, search, wishlist, zoom, cooking box, paste a list, and no internet.
- 89 pages opened in both: no dead link, no missing picture, no text in [brackets].
- Day, time, sold-out choice and gift are saved on the cart and sent before the checkout opens.
- The cooking box finds real products for 22 of 24 dish names, also in Malayalam. Many are sold out.
- Accessibility 100 of 100 on the four pages I measured. No sideways scroll from 360 to 1440 wide.
- Every line is in `TEST-LIST.md`.

## Speed

Lighthouse on a slow test phone, the middle of 3 runs. The goal was a score of 80 and the main picture in under 2.5 seconds.

| Page | Score before | Score now | Score now, compressed | Main picture before | Now | Now, compressed |
|---|---|---|---|---|---|---|
| Home | 48 | 48 | 60 | 3.3 s | 3.3 s | **1.9 s** |
| Collection | 55 | 38 | 57 | 2.4 s | 4.3 s | 2.9 s |
| Product | 35 | 44 | 47 | 5.1 s | 4.6 s | 4.1 s |
| Cart | 53 | 42 | 62 | 2.8 s | 4.1 s | **1.6 s** |

- "Compressed" sends files the way your real store does, so it is the closest to real life. I have no "before" number for it.
- **The score goal is not reached.** On the same test as before, Home stayed equal, Product got better, Collection and Cart got worse. The numbers jump a lot between runs, so do not trust small differences.
- **Why:** this computer draws pages without a graphics card, and the test waits for that. Shopify's own scripts add more. Nothing moves while a page loads (0, the goal was under 0.05).
- **What did get better on Home:** about a third less work for the phone while it loads, and motion stops when it is off the screen.
- After you publish, test the real address at pagespeed.web.dev. That is the number that counts.

## Still open

| What | Why |
|---|---|
| Real order, thank you page, order email | Needs step 5 above |
| Account when signed in: orders, order again, addresses, profile, log out | No test customer. Signed out works |
| Sending the contact, newsletter and "tell me when it is back" forms | It would send real messages. Wrong and empty fields are stopped |
| A promo code that works | I have none. A wrong code shows a clear message |
| Item sells out while it is in the cart | The message is built, but I may not change your stock |
| Products with choices, such as two sizes | You have none. The code is there |
| A real iPhone, and the theme editor | Please open the preview on your phone, and change one text in the editor |
| Videos | The YouTube channel has only adverts and greetings, no cooking video. The cards show food photos and open the items |
| Camera in the cooking box | Hidden, because there is no AI address |
| Points | You have no points app, so nothing links to the page |

## Good to do later

- **Pages:** create "About us", "FAQs", "Delivery and returns", "Terms" and "Account" in Online Store, Pages, and choose the template with the same name. The links work now, but Google sees them as one page.
- **Policies:** Settings, Policies. Terms, refund and shipping are empty.
- **Store name:** it is "Karthika Demo" and shows in page titles and in the privacy policy.
- **"Tell me when it is back"** sends you a message. You must email the customer yourself.
- **Videos:** theme editor, "Watch and shop". Add a video file or a YouTube link to a card.
- **Photo:** Kerala Mixture has none.
- **After 15 January:** change the Pongal page (Season template).

## Publish, and go back

**Publish:** Online Store, Themes, "Karthika 2026", Publish.
**Go back:** Online Store, Themes, "Karthika Supermarket" (ID `148178534474`), Publish.

This work is not committed yet. The theme before it is at tag `before-production`. My choices are in `DECISIONS.md`.

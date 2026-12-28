# Inventory of the old theme

Old live theme: "Karthika Supermarket", `148178534474`. Marks: **keep**, **moved** (into the new design), **replaced**.

## Templates
| Old template | Mark |
|---|---|
| index, product, collection, collection.all, list-collections, cart, search, 404 | replaced |
| page, page.contact, page.about-us, page.onboarding, page.wishlist | replaced, same suffixes |
| blog, article, password, gift_card | replaced. Comments, tags, password form, QR code and wallet kept |
| product.wishlist-card | replaced, now uses the new card |
| collection.kcb2-json | keep, not used by the new pages |
| customers/* | keep, not shown (Shopify-hosted accounts) |

Every replaced JSON template is saved as `NAME.old-design.json`.

## Sections and snippets
- 73 old section files and 55 old snippets. All stay in the theme for going back.
- Still used by the new pages: `meta-tags`.
- Replaced: header, footer, cart drawer, cart notification, search modal, wishlist modal, mobile navbar, delivery modal, product carousels, category pages, order again.

## Features
| Feature | Where it was | Mark |
|---|---|---|
| Wishlist (browser storage `karthika_wishlist`) | karthika-wishlist | moved |
| Shopping assistant, dish table | karthika-local-assistant.js | moved to the cooking box |
| AI address `/apps/karthika/recommend` | karthika-ai-assistant | not connected, answers with an empty list |
| Delivery and gift fields | karthika-delivery-gift | replaced by the kit cart fields, saved on the order |
| Delivery area map | delivery-modal | replaced by the store address |
| Newsletter, contact form, comments | several | moved |
| Predictive search | predictive-search | replaced |
| Product disclosures | product-disclosures | moved |
| Gift card recipient form | gift-card-recipient-form | moved, shows when a gift card product exists |
| Search engine data (Organization, WebSite, Product, Article) | header, main-product, main-article | moved |
| Home redirect for `/collections/frontpage` | layout | keep |
| Pixels and Shopify analytics | content_for_header | keep |
| Points, reviews, back in stock, subscriptions | no app found | nothing to move |
| App blocks and app embeds | none in the theme files | app block place kept on product and post pages |

## Store
- Languages: English only. Countries: one. Currency: SGD. Accounts: new Shopify-hosted accounts.
- Menus: `main-menu` (Home, Catalog, Contact), `footer` (Search), `customer-account-main-menu`.
- Metafields used: `shopify.disclosure`. The kit also reads `custom.pack_size`, which is not set.
- 20 products, one vendor (Karthika), 9 product types. No gift card product and no selling plans.

## Addresses, all still working
- `/`, `/collections`, `/collections/all`, `/collections/festive-picks` (empty), `/collections/frontpage` (goes to Home)
- `/collections/types?q=TYPE`, `/collections/vendors?q=Karthika`, `/collections/all/TAG`
- `/pages/contact`, `/pages/data-sharing-opt-out`, `/blogs/news` (no posts), `/policies/privacy-policy`
- `/cart`, `/search`, `/search?q=WORD&type=product`
- Products, under `/products/`: avocado-fresh-hass, banana-nendran, basmati-rice, black-pepper, broccoli-fresh, coconut-fresh, coconut-oil, fresh-curd, fresh-green-grapes, fresh-milk, fresh-oranges, fresh-red-vine-tomatoes, kerala-banana-chips, kerala-breakfast-combo, kerala-matta-rice, kerala-mixture, mango-alphonso, sweet-crisp-bell-peppers, tender-coconut, turmeric-powder

# Test list, theme "Karthika 2026"

29 December 2026. Tested on a local preview of the unpublished theme `192219381834`, as an iPhone (390 x 844), in Chrome and in WebKit, the engine of Safari. No real iPhone was used. The scripts are in `scripts/shop-test`.

## 1. What was broken, and what happened to it

| Page | Button or part | What should happen | Before | Now |
|---|---|---|---|---|
| All lists of a type | "Rice & Grains", "Pickles & Oils" in the left bar | Opens the list | Broken: 404 page | Fixed |
| Home, Cart, Season | 7 links without an address (`#`) | Opens a page | Broken | Fixed: real page, or hidden when there is none |
| 66 pages | Text for Google | Every page has its own | Missing | Fixed |
| Home, Search | Main heading | One on each page | None | Fixed (for screen readers and Google) |
| Categories | Main heading | One on each page | 9 | Fixed |
| Points, Brands, Recipe, Festival box | Title | Its own name | Said "Contact" | Fixed |
| Product cards, dish pages | Box without a photo | No filler words | Said "Photo", "Dish photo" | Fixed: kit picture, or an empty tint |
| Brands | Circle without a logo | No filler words | Said "Logo" | Fixed: first letter |
| About | Empty photo box | Not shown | Said "Store photo" | Fixed: hidden until you add a photo |
| Product cards | Photo | Fills its box | Small photo in a large box | Fixed |
| Cooking box | Camera button | Hidden without an AI service | Shown | Fixed |
| Cooking box | Dish names | Real products | Many dishes found nothing | Fixed: 22 of 24 dishes find products. "Pizza" and a nonsense word find nothing, which is right |
| Terms, Privacy | Page | Shows the rules | Missing | Built |
| Footer | Links | Every page can be found | Many pages had no link | Fixed |
| Account, signed out | "For restaurants" | Opens the page | Missing | Added |
| Product | Share | Shares or copies the link | No answer when copying is blocked | Fixed: a message |
| All pages | Any button without internet | Clear message | Showed "Failed to fetch" | Fixed: "No internet connection. Check it and try again." |
| Cart | Promo code without internet | Clear message | Said the code is wrong | Fixed |
| Cart | Item that sells out while it is in the cart | Clear message | None | Added. **Not tested**: I may not change your stock |
| Sold out product | "Tell me when it is back" | Form opens | My own new "load early" code blocked it in Safari | Fixed |
| Product | Zoom | Large photo | The same mistake | Fixed |
| All pages | Names for screen readers on Cart, Wishlist, Store location | Match what is shown | Did not match | Fixed |
| Search, Cart | Search field, "Continue shopping" | At least 24 px for a finger | 18 to 20 px | Fixed |
| Footer | Headings | Easy to read | Too little contrast | Fixed |
| Home | Falling pieces and sliders off the screen | Stop | Kept running | Fixed |

## 2. Shopping steps

Each step ran in its own new browser. "Safari" is WebKit, the engine of Safari on the iPhone.

| Step | Chrome | Safari | Note |
|---|---|---|---|
| a sold out item can not be added | works | works |  |
| account signed out | works | works | → /; Log in or sign up → /customer_authentication/login?return_to=%2Fsearch%3F_fd%3D0%26pb%3D0%26view%3Daccount&locale=en&ui_hint=full&region_country=US; Wishlist → /sear |
| buy together: all in the cart | works | works |  |
| card plus and minus, fast taps | works | works |  |
| cart: Back button shows the cart as it is now | works | works |  |
| cart: day, time, sold-out choice, gift are saved | works | works | {"Send as":"Gift","Delivery day":"Fri 1 Jan 2027","Delivery time":"Afternoon","If sold out":"Send a similar item","Gift for":"Test","Gift phone":"Test","Gift message":"Te |
| cart: empty | works | works |  |
| cart: first choices are saved when check out is tapped | works | works | {"Send as":"For me","Gift for":"","Gift phone":"","Gift message":"","Delivery day":"Wed 30 Dec 2026","Delivery time":"Morning","If sold out":"Call me first"} |
| cart: free delivery above $100 | works | works | at exactly $100 it says "A little more" |
| cart: plus, minus, remove, fast taps, total | works | works |  |
| cart: product page back in the cart keeps number | works | works |  |
| cart: wrong promo code | works | works | This code does not work. Check the spelling. |
| contact form: empty and wrong fields are stopped | works | works |  |
| cooking box: nothing found is clear | works | works | No items found for xqzw Try a dish, such as Fish curry or Dal curry. Fish curry Dal curry |
| cooking box: type, tick, add | works | works |  |
| empty list has a clear message | works | works | Festive Picks Sort By No products here Try selecting a different category or clear |
| festival-box: add the ticked items | works | works | 4 items |
| filter | works | works | 11 choices |
| languages | works | works | only one language is on in the store: no control is shown |
| load more | works | works |  |
| name opens the product | works | works |  |
| newsletter: wrong email is stopped | works | works |  |
| no internet in the cooking box and the list | works | works |  |
| no internet on the product page | works | works |  |
| no internet: clear message, number goes back | works | works | No internet connection. Check it and try again. |
| order again and shop links on Home | works | works | 47 links |
| paste a list | works | works |  |
| photo opens the product | works | works |  |
| product: back button goes to the list | works | works |  |
| product: more than the stock gives a clear message | works | works | Only 30 items were added to your cart due to availability. |
| product: quantity, add, price on the button | works | works |  |
| product: share has an answer | works | works |  |
| product: sold out has "Tell me when it is back" | works | works |  |
| product: zoom opens and closes | works | works |  |
| recipe: add the ticked items | works | works | 1 items |
| reduce motion: nothing runs | works | works |  |
| round button only adds: page stays, photo flies, number changes, cart bar shows | works | works |  |
| search: results and no results | works | works | Search No results for zzqqy Check the spelling, or try a shorter word. Browse cate |
| search: suggestions while typing | works | works |  |
| server says no: number goes back | works | works |  |
| slow answer: loading screen, then the page | works | works |  |
| sold out photo opens the product | works | works |  |
| sort: choice in the sheet | works | works |  |
| sort: low price first | works | works |  |
| video card without a video opens the items | works | works |  |
| wishlist: add to the cart from there | works | works |  |
| wishlist: save, see, take away | works | works |  |
| without JavaScript: / | works | works |  |
| without JavaScript: /cart | works | works |  |
| without JavaScript: /collections/all | works | works |  |
| without JavaScript: /pages/contact | works | works |  |
| without JavaScript: /products/fresh-oranges | works | works |  |
| without JavaScript: /search?q=rice&type=product | works | works |  |
| without JavaScript: add from the product page | works | works |  |
| youtube card: player only after a tap, close, get the items | works | works | more link: https://www.youtube.com/channel/UCe27Z8udaV6PPRn3sTgQToQ |

## 3. Buttons

One of every kind of button on every kind of page.

| Page | Button | What happens | Chrome | Safari |
|---|---|---|---|---|
| /collections | Store location Little India | Works on the same page | works | works |
| /collections/all | Store location Little India | Works on the same page | works | works |
| /collections/all?view=specials | Store location Little India | Works on the same page | works | works |
| /collections/types?q=Fresh+Fruits | Sort By | Works on the same page | works | works |
| / | Store location Little India | Works on the same page | works | works |
| /collections | Beverages | Works on the same page | works | works |
| /collections/all | Save Banana Nendran | Works on the same page | works | works |
| /collections/all?view=specials | Sort By | Works on the same page | works | works |
| /collections/types?q=Fresh+Fruits | Save Banana Nendran | Works on the same page | works | works |
| / | Save Fresh Green Grapes | Works on the same page | works | works |
| /collections | Bundles | Works on the same page | works | works |
| /collections/all | Add Fresh Green Grapes | Works on the same page | works | works |
| /collections/types?q=Fresh+Fruits | Add Fresh Green Grapes | Works on the same page | works | works |
| /collections/all?view=specials | Save Fresh Green Grapes | Works on the same page | works | works |
| /collections | Save Tender Coconut | Works on the same page | works | works |
| / | Add Fresh Green Grapes | Works on the same page | works | works |
| /collections/all?view=specials | Add Fresh Green Grapes | Works on the same page | works | works |
| /collections | Add Tender Coconut | Works on the same page | works | works |
| /collections/all?view=season | Save Tender Coconut | Works on the same page | works | works |
| /products/fresh-oranges | Share | Message: Copy the link from the address bar | works | works |
| / | Save Fresh Curd | Works on the same page | works | works |
| /collections/all?view=season | Add Tender Coconut | Works on the same page | works | works |
| /products/basmati-rice | Share | Message: Copy the link from the address bar | works | works |
| /products/fresh-oranges | Save | Works on the same page | works | works |
| / | Add Fresh Curd | Works on the same page | works | works |
| /search | Search | Works on the same page | works | works |
| /products/basmati-rice | Save | Works on the same page | works | works |
| /products/fresh-oranges | One less | Works on the same page | works | works |
| /search?type=product&q=fresh | Clear | Works on the same page | works | works |
| /search | Save Fresh Curd | Works on the same page | works | works |
| / | Ask | Works on the same page | works | works |
| /products/basmati-rice | Tell me when it is back | Works on the same page | works | works |
| /products/fresh-oranges | Add to cart, $6.00 | Works on the same page | works | works |
| /search | Add Fresh Curd | Works on the same page | works | works |
| /search?type=product&q=fresh | Search | Works on the same page | works | works |
| / | Fish curry | Works on the same page | works | works |
| /search?type=product&q=zzzz | Clear | Works on the same page | works | works |
| /search?type=product&q=fresh | Sort By | Works on the same page | works | works |
| /search?view=list | Find my items | Works on the same page | works | works |
| / | Save Kerala Breakfast Combo | Works on the same page | works | works |
| /search?type=product&q=zzzz | Search | Works on the same page | works | works |
| /search?type=product&q=fresh | Save Fresh Oranges | Works on the same page | works | works |
| / | Add Kerala Breakfast Combo | Works on the same page | works | works |
| /search?type=product&q=fresh | Add Fresh Oranges | Works on the same page | works | works |
| /pages/contact?view=faqs | Store location Little India | Works on the same page | works | works |
| /pages/contact | Store location Little India | Works on the same page | works | works |
| /search?type=product&q=fresh | Remove one Fresh Green Grapes | Works on the same page | works | not run |
| / | ck1 | Works on the same page | works | works |
| /pages/contact?view=faqs | Where do you deliver? | Works on the same page | works | works |
| /pages/contact | Send | Works on the same page | works | works |
| /cart | Remove Fresh Green Grapes | Works on the same page | works | works |
| / | kp w | Works on the same page | works | works |
| /pages/contact?view=festival-box | Tender Coconut 1 kg, in stock $3.00 | Works on the same page | works | works |
| /pages/contact?view=recipe | Coconut Oil 1 kg, sold out $8.00 | Works on the same page | works (off: sold out) | works (off: sold out) |
| /pages/contact?view=festival-box | Add my box | Works on the same page | works | works |
| / | rel k-still | Works on the same page | works | works |
| /nope | Store location Little India | Works on the same page | works | works |
| /cart | One less | Works on the same page | works | works |
| /pages/contact?view=recipe | Add all to cart | Works on the same page | works | works |
| / | (product button) | Works on the same page | works | works |
| /cart | One more | Works on the same page | works | works |
| /cart | Deliver to me | Works on the same page | works | works |
| /cart | Tomorrow 30 Dec | Works on the same page | works | works |
| /cart | Thu 31 Dec | Works on the same page | works | works |
| /cart | Apply | Works on the same page | works | works |

## 4. Pages

Checked on each page: answer, missing pictures, text in square brackets, sideways scroll, one main heading, description, script errors.

| Page | Title | Links | Chrome | Safari |
|---|---|---|---|---|
| / | Karthika Demo | 202 | works | works |
| /blogs/news | News – Karthika Demo | 36 | works | works |
| /cart | Your Shopping Cart – Karthika Demo | 12 | works | works |
| /collections | Collections – Karthika Demo | 64 | works | works |
| /collections/all | All products – Karthika Demo | 75 | works | works |
| /collections/all/kerala | Products – tagged "Kerala" – Karthika Demo | 28 | works | works |
| /collections/all?filter.v.price.lte=4.99&sort_by=price-ascending | All products – Karthika Demo | 75 | works | works |
| /collections/all?view=season | Pongal – Karthika Demo | 30 | works | works |
| /collections/all?view=specials | Specials – Karthika Demo | 74 | works | works |
| /collections/festive-picks | Festive Picks – Karthika Demo | 11 | works | works |
| /collections/types?q=Beverages | Beverages – Karthika Demo | 21 | works | works |
| /collections/types?q=Bundles | Bundles – Karthika Demo | 21 | works | works |
| /collections/types?q=Dairy | Dairy – Karthika Demo | 23 | works | works |
| /collections/types?q=Fresh+Fruits | Fresh Fruits – Karthika Demo | 27 | works | works |
| /collections/types?q=Fresh+Produce | Fresh Produce – Karthika Demo | 29 | works | works |
| /collections/types?q=Pickles+%26+Oils | Pickles & Oils – Karthika Demo | 21 | works | works |
| /collections/types?q=Rice+%26+Grains | Rice & Grains – Karthika Demo | 23 | works | works |
| /collections/types?q=Snacks | Snacks – Karthika Demo | 23 | works | works |
| /collections/types?q=Spices | Spices – Karthika Demo | 23 | works | works |
| /collections/vendors?q=Karthika | Karthika – Karthika Demo | 77 | works | works |
| /pages/contact | Contact – Karthika Demo | 40 | works | works |
| /pages/contact?product=avocado-fresh-hass | Contact – Karthika Demo | 40 | works | works |
| /pages/contact?product=banana-nendran | Contact – Karthika Demo | 40 | works | works |
| /pages/contact?product=basmati-rice | Contact – Karthika Demo | 40 | works | works |
| /pages/contact?product=black-pepper | Contact – Karthika Demo | 40 | works | works |
| /pages/contact?product=broccoli-fresh | Contact – Karthika Demo | 40 | works | works |
| /pages/contact?product=coconut-fresh | Contact – Karthika Demo | 40 | works | works |
| /pages/contact?product=coconut-oil | Contact – Karthika Demo | 40 | works | works |
| /pages/contact?product=fresh-milk | Contact – Karthika Demo | 40 | works | works |
| /pages/contact?product=fresh-red-vine-tomatoes | Contact – Karthika Demo | 40 | works | works |
| /pages/contact?product=kerala-banana-chips | Contact – Karthika Demo | 40 | works | works |
| /pages/contact?product=kerala-matta-rice | Contact – Karthika Demo | 40 | works | works |
| /pages/contact?product=kerala-mixture | Contact – Karthika Demo | 40 | works | works |
| /pages/contact?product=mango-alphonso | Contact – Karthika Demo | 40 | works | works |
| /pages/contact?product=sweet-crisp-bell-peppers | Contact – Karthika Demo | 40 | works | works |
| /pages/contact?product=turmeric-powder | Contact – Karthika Demo | 40 | works | works |
| /pages/contact?view=about-us | About Karthika – Karthika Demo | 37 | works | works |
| /pages/contact?view=brands | Brands – Karthika Demo | 18 | works | works |
| /pages/contact?view=coin-deposit | Coin deposit and exchange – Karthika Demo | 37 | works | works |
| /pages/contact?view=delivery | Delivery and returns – Karthika Demo | 38 | works | works |
| /pages/contact?view=faqs | Common questions – Karthika Demo | 38 | works | works |
| /pages/contact?view=festival-box | Festival box – Karthika Demo | 8 | works | works |
| /pages/contact?view=help | Help and support – Karthika Demo | 13 | works | works |
| /pages/contact?view=points | Points and membership – Karthika Demo | 28 | works | works |
| /pages/contact?view=privacy | Privacy policy – Karthika Demo | 41 | works | works |
| /pages/contact?view=recipe | Recipe – Karthika Demo | 8 | works | works |
| /pages/contact?view=restaurant | For restaurants – Karthika Demo | 8 | works | works |
| /pages/contact?view=terms | Terms and conditions – Karthika Demo | 38 | works | works |
| /policies/privacy-policy | Privacy policy – Karthika Demo | 40 | works | works |
| /products/avocado-fresh-hass | Avocado Fresh Hass / Karthika Supermarket – Karthika Demo | 30 | works | works |
| /products/banana-nendran | Banana Nendran / Karthika Supermarket – Karthika Demo | 30 | works | works |
| /products/basmati-rice | Basmati Rice / Karthika Supermarket – Karthika Demo | 30 | works | works |
| /products/black-pepper | Black Pepper / Karthika Supermarket – Karthika Demo | 30 | works | works |
| /products/broccoli-fresh | Broccoli Fresh / Karthika Supermarket – Karthika Demo | 30 | works | works |
| /products/coconut-fresh | Coconut Fresh / Karthika Supermarket – Karthika Demo | 30 | works | works |
| /products/coconut-oil | Coconut Oil / Karthika Supermarket – Karthika Demo | 30 | works | works |
| /products/fresh-curd | Fresh Curd / Karthika Supermarket – Karthika Demo | 29 | works | works |
| /products/fresh-curd?variant=67601167220810 | Fresh Curd / Karthika Supermarket – Karthika Demo | 29 | works | works |
| /products/fresh-green-grapes | Fresh Green Grapes / Karthika Supermarket – Karthika Demo | 29 | works | works |
| /products/fresh-milk | Fresh Milk / Karthika Supermarket – Karthika Demo | 30 | works | works |
| /products/fresh-oranges | Fresh Oranges / Karthika Supermarket – Karthika Demo | 29 | works | works |
| /products/fresh-red-vine-tomatoes | Fresh Red Vine Tomatoes / Karthika Supermarket – Karthika Demo | 30 | works | works |
| /products/kerala-banana-chips | Kerala Banana Chips / Karthika Supermarket – Karthika Demo | 30 | works | works |
| /products/kerala-breakfast-combo | Kerala Breakfast Combo / Karthika Supermarket – Karthika Demo | 29 | works | works |
| /products/kerala-matta-rice | Kerala Matta Rice / Karthika Supermarket – Karthika Demo | 30 | works | works |
| /products/kerala-mixture | Kerala Mixture / Karthika Supermarket – Karthika Demo | 29 | works | works |
| /products/mango-alphonso | Mango Alphonso / Karthika Supermarket – Karthika Demo | 30 | works | works |
| /products/sweet-crisp-bell-peppers | Sweet Crisp Bell Peppers / Karthika Supermarket – Karthika Demo | 30 | works | works |
| /products/tender-coconut | Tender Coconut / Karthika Supermarket – Karthika Demo | 29 | works | works |
| /products/turmeric-powder | Turmeric Powder / Karthika Supermarket – Karthika Demo | 30 | works | works |
| /search | Search – Karthika Demo | 24 | works | works |
| /search?type=product&q=Coconut | Search: 3 results found for "Coconut" – Karthika Demo | 15 | works | works |
| /search?type=product&q=Dairy | Search: 2 results found for "Dairy" – Karthika Demo | 13 | works | works |
| /search?type=product&q=Kerala+Products | Search: 9 results found for "Kerala Products" – Karthika Demo | 27 | works | works |
| /search?type=product&q=Rice | Search: 3 results found for "Rice" – Karthika Demo | 15 | works | works |
| /search?type=product&q=Snacks | Search: 7 results found for "Snacks" – Karthika Demo | 23 | works | works |
| /search?type=product&q=Spices | Search: 2 results found for "Spices" – Karthika Demo | 13 | works | works |
| /search?type=product&q=Vegetables | Search: 7 results found for "Vegetables" – Karthika Demo | 23 | works | works |
| /search?type=product&q=banana | Search: 2 results found for "banana" – Karthika Demo | 13 | works | works |
| /search?type=product&q=breakfast | Search: 2 results found for "breakfast" – Karthika Demo | 13 | works | works |
| /search?type=product&q=coconut | Search: 3 results found for "coconut" – Karthika Demo | 15 | works | works |
| /search?type=product&q=rice | Search: 3 results found for "rice" – Karthika Demo | 15 | works | works |
| /search?type=product&q=turmeric | Search: 1 result found for "turmeric" – Karthika Demo | 11 | works | works |
| /search?type=product&q=zzzz | Search: 0 results found for "zzzz" – Karthika Demo | 16 | works | works |
| /search?view=account | Account – Karthika Demo | 12 | works | works |
| /search?view=buy-again | Buy again – Karthika Demo | 11 | works | works |
| /search?view=list | Paste your list – Karthika Demo | 8 | works | works |
| /search?view=wishlist | Wishlist – Karthika Demo | 11 | works | works |
| /this-page-does-not-exist | 404 Not Found – Karthika Demo | 41 | works | works |

## 5. Links

| Goes to | Text | On how many pages | Result |
|---|---|---|---|
| / | Back | 89 | works |
| /cart | View cart | 89 | works |
| /collections | Categories | 89 | works |
| /search | Search | 89 | works |
| /search?view=account | Account | 89 | works |
| /pages/contact | Send a message Contact form | 55 | works |
| /search?view=wishlist | Wishlist 0 | 55 | works |
| /collections/all | Shop | 52 | works |
| /pages/contact?view=delivery | Delivery and returns | 52 | works |
| /pages/contact?view=faqs | FAQs | 51 | works |
| /pages/contact?view=restaurant | For restaurants | 51 | works |
| /pages/contact?view=about-us | About us | 50 | works |
| /pages/contact?view=coin-deposit | Coin deposit | 50 | works |
| /pages/contact?view=terms | Terms and conditions | 50 | works |
| /pages/data-sharing-opt-out | Your Privacy Choices | 50 | Shopify page or file |
| /policies/privacy-policy | Privacy policy | 50 | works |
| /search?view=account#orders | History | 50 | works |
| https://facebook.com/karthikasupermarket | Facebook | 50 | other site, link only |
| https://instagram.com/karthikasupermarket | Instagram | 50 | other site, link only |
| /products/fresh-oranges | 14% Off Fresh Oranges 14% Off Fresh Oranges | 34 | works |
| https://www.google.com/maps/search/?api=1&query=Karthika+Supermarket%2C+34+Buffalo+Road%2C+Singapore+219796 | Little India34 Buffalo Road, Singapore 219796 | 32 | other site, link only |
| tel:+6562977533 | Call us (65) 6297 7533 | 20 | opens the phone or mail app |
| mailto:grocery@karthika.sg | Email us grocery@karthika.sg | 17 | opens the phone or mail app |
| /collections/types?q=Beverages | Beverages | 14 | works |
| /collections/types?q=Bundles | Fill a box | 14 | works |
| /collections/types?q=Dairy | Dairy | 14 | works |
| /collections/types?q=Fresh%20Fruits | Fresh Fruits | 14 | works |
| /collections/types?q=Rice%20%26%20Grains | Rice & Grains | 14 | works |
| /collections/types?q=Fresh%20Produce | Shop now | 13 | works |
| /collections/types?q=Pickles%20%26%20Oils | Pickles & Oils | 13 | works |
| /collections/types?q=Snacks | Shop snacks | 13 | works |
| /collections/types?q=Spices | Spices | 13 | works |
| /products/banana-nendran | Banana Nendran | 9 | works |
| /products/coconut-fresh | Coconut Fresh | 9 | works |
| /products/coconut-oil | Coconut Oil | 9 | works |
| /products/kerala-banana-chips | Kerala Banana Chips | 9 | works |
| /products/kerala-matta-rice | Kerala Matta Rice | 9 | works |
| /products/tender-coconut | 25% Off Tender Coconut $3.00 | 9 | works |
| /products/basmati-rice | Basmati Rice | 8 | works |
| /products/black-pepper | Black Pepper | 8 | works |
| /products/fresh-green-grapes | Fresh Green Grapes | 8 | works |
| /products/kerala-mixture | Kerala Mixture | 8 | works |
| /products/turmeric-powder | Turmeric Powder | 8 | works |
| /products/avocado-fresh-hass | Avocado Fresh Hass | 7 | works |
| /products/broccoli-fresh | Broccoli Fresh | 7 | works |
| /products/fresh-curd | Fresh Curd | 7 | works |
| /products/kerala-breakfast-combo | Kerala Breakfast Combo | 7 | works |
| /products/mango-alphonso | Mango Alphonso | 7 | works |
| /products/fresh-red-vine-tomatoes | Fresh Red Vine Tomatoes | 6 | works |
| /products/fresh-milk | Fresh Milk | 5 | works |
| /products/sweet-crisp-bell-peppers | Sweet Crisp Bell Peppers | 4 | works |
| /search?type=product&q=Dairy | Dairy | 4 | works |
| /search?type=product&q=Rice | Rice | 4 | works |
| /search?type=product&q=Snacks | Snacks | 4 | works |
| /search?type=product&q=Spices | Spices | 4 | works |
| /search?type=product&q=Vegetables | Vegetables | 4 | works |
| /collections/all?view=specials | Specials | 3 | works |
| /search?type=product&q=Kerala+Products | Kerala Products | 3 | works |
| /cdn/shop/files/photo-1488477181946-6428a0291777.jpg?v=1790872716&width=2000 | Zoom photo | 2 | Shopify page or file |
| /collections/all?view=season | Shop Pongal | 2 | works |
| /collections/all/kerala | Kerala | 2 | works |
| /collections/vendors?q=Karthika | K Karthika | 2 | works |
| /search?type=product&q=banana | Banana | 2 | works |
| /search?type=product&q=breakfast | Shop now | 2 | works |
| /search?type=product&q=coconut | Coconut | 2 | works |
| /search?type=product&q=Coconut | Coconut | 2 | works |
| /search?type=product&q=turmeric | Turmeric | 2 | works |
| https://karthika-demo-cjracfc7.myshopify.com/pages/data-sharing-opt-out | opt out of the sale or sharing of your personal information, | 2 | Shopify page or file |
| https://privacy.shopify.com/en | Shopify Privacy Portal Link | 2 | other site, link only |
| https://www.shopify.com/legal/privacy/app-users | Shopify Consumer Privacy Policy | 2 | other site, link only |
| /cdn/shop/files/photo-1459411621453-7b03977f4bfc.jpg?v=1790872697&width=2000 | Zoom photo | 1 | Shopify page or file |
| /cdn/shop/files/photo-1523049673857-eb18f1d7b578.jpg?v=1790872699&width=2000 | Zoom photo | 1 | Shopify page or file |
| /cdn/shop/files/photo-1536304993881-ff6e9eefa2a6.jpg?v=1790872701&width=2000 | Zoom photo | 1 | Shopify page or file |
| /cdn/shop/files/photo-1537640538966-79f369143f8f.jpg?v=1790872719&width=2000 | Zoom photo | 1 | Shopify page or file |
| /cdn/shop/files/photo-1546094096-0df4bcaaa337.jpg?v=1790872694&width=2000 | Zoom photo | 1 | Shopify page or file |
| /cdn/shop/files/photo-1550583724-b2692b85b150.jpg?v=1790872714&width=2000 | Zoom photo | 1 | Shopify page or file |
| /cdn/shop/files/photo-1550828520-4cb496926fc9.jpg?v=1790872703&width=2000 | Zoom photo | 1 | Shopify page or file |
| /cdn/shop/files/photo-1553279768-865429fa0078.jpg?v=1790872718&width=2000 | Zoom photo | 1 | Shopify page or file |
| /cdn/shop/files/photo-1563565375-f3fdfdbefa83.jpg?v=1790872696&width=2000 | Zoom photo | 1 | Shopify page or file |
| /cdn/shop/files/photo-1571771894821-ce9b6c11b08e.jpg?v=1790872705&width=2000 | Zoom photo | 1 | Shopify page or file |
| /cdn/shop/files/photo-1580984969071-a8da5656c2fb.jpg?v=1790872723&width=2000 | Zoom photo | 1 | Shopify page or file |
| /cdn/shop/files/photo-1582979512210-99b6a53386f9.jpg?v=1790872721&width=2000 | Zoom photo | 1 | Shopify page or file |
| /cdn/shop/files/photo-1586201375761-83865001e31c.jpg?v=1790872700&width=2000 | Zoom photo | 1 | Shopify page or file |
| /cdn/shop/files/photo-1596040033229-a9821ebd058d.jpg?v=1790872713&width=2000 | Zoom photo | 1 | Shopify page or file |
| /cdn/shop/files/photo-1601050690597-df0568f70950.jpg?v=1790872724&width=2000 | Zoom photo | 1 | Shopify page or file |
| /cdn/shop/files/photo-1608571423902-eed4a5ad8108.jpg?v=1790872709&width=2000 | Zoom photo | 1 | Shopify page or file |
| /cdn/shop/files/photo-1615485500704-8e990f9900f7.jpg?v=1790872711&width=2000 | Zoom photo | 1 | Shopify page or file |
| /cdn/shop/files/photo-1621447504864-d8686e12698c.jpg?v=1790872706&width=2000 | Zoom photo | 1 | Shopify page or file |
| /checkout | Check out | 1 | Shopify page or file |
| /collections/all?filter.v.price.lte=4.99&page=2&sort_by=price-ascending | Load more | 1 | same list, sorted or filtered |
| /collections/all?filter.v.price.lte=4.99&sort_by=price-ascending |  | 1 | works |
| /collections/all?page=2 | Load more | 1 | same list, sorted or filtered |
| /collections/festive-picks | Clear | 1 | works |
| /customer_authentication/login?return_to=%2F%3F_fd%3D0%26pb%3D0&locale=en&ui_hint=full&region_country=US | Sign in | 1 | Shopify page or file |
| /customer_authentication/login?return_to=%2Fsearch%3F_fd%3D0%26pb%3D0%26view%3Daccount&locale=en&ui_hint=full&region_country=US | Log in or sign up | 1 | Shopify page or file |
| /pages/contact?product=avocado-fresh-hass | Tell me when it is back | 1 | works |
| /pages/contact?product=banana-nendran | Tell me when it is back | 1 | works |
| /pages/contact?product=basmati-rice | Tell me when it is back | 1 | works |
| /pages/contact?product=black-pepper | Tell me when it is back | 1 | works |
| /pages/contact?product=broccoli-fresh | Tell me when it is back | 1 | works |
| /pages/contact?product=coconut-fresh | Tell me when it is back | 1 | works |
| /pages/contact?product=coconut-oil | Tell me when it is back | 1 | works |
| /pages/contact?product=fresh-milk | Tell me when it is back | 1 | works |
| /pages/contact?product=fresh-red-vine-tomatoes | Tell me when it is back | 1 | works |
| /pages/contact?product=kerala-banana-chips | Tell me when it is back | 1 | works |
| /pages/contact?product=kerala-matta-rice | Tell me when it is back | 1 | works |
| /pages/contact?product=kerala-mixture | Tell me when it is back | 1 | works |
| /pages/contact?product=mango-alphonso | Tell me when it is back | 1 | works |
| /pages/contact?product=sweet-crisp-bell-peppers | Tell me when it is back | 1 | works |
| /pages/contact?product=turmeric-powder | Tell me when it is back | 1 | works |
| /pages/contact?view=help | Help and support | 1 | works |
| /products/fresh-curd?variant=67601167220810 | Fresh Curd | 1 | works |
| /search?type=product&q=rice | Clear | 1 | works |
| /search?type=product&q=zzzz | Clear | 1 | works |
| /search?view=buy-again |  | 1 | works |
| /search?view=list |  | 1 | works |
| https://www.youtube.com/channel/UCe27Z8udaV6PPRn3sTgQToQ | More on YouTube | 1 | other site, link only |

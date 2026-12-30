# Cart Quantity Update Error — Investigation Report

**URL:** http://127.0.0.1:9292/products/all-purpose-flour-1kg  
**Error:** "Could not update quantity. Please try again."  
**Status:** Root cause identified — two compounding bugs in `assets/karthika-atc-cta.js`

---

## Summary Answer

The error is thrown by `karthika-atc-cta.js` inside `_updateCartLineQuantity()` when its `fetch` to `/cart/change.js` fails or returns an unexpected response. Two bugs cause this:

1. **Wrong API payload (primary bug):** The fetch sends `{ id: variantId, quantity: newQty }` — using the variant ID as `id`. Shopify's `/cart/change.js` endpoint identifies a cart line by its **line item key** (not the variant ID) when using the `id` field, OR by `line` (1-based index). Because the same product can have only one line in a typical cart, using `id: variantId` can work sometimes, but when Shopify rejects it (e.g., the variant ID doesn't match any key in the cart line map), the response contains `{ status: 422, description: "..." }`, which the `catch` path catches and shows the generic error.

2. **`_watchQuantityInput` DOM traversal fails silently — or latches onto the wrong input:** When `connectedCallback` runs, the code climbs from `karthika-atc-cta` → `product-form` → `[id^="ProductInfo-"]`, then searches *inside* that wrapper for `input.quantity__input`. The quantity input (id=`Quantity-{{ section.id }}`, class=`quantity__input`) lives in the `quantity_selector` block, which is a **sibling** of the `buy_buttons` block inside `ProductInfo-`, so the traversal can succeed — but the `change` event is listened on the PDP quantity input (the "how many to add" input that pre-fills the form), **not** the cart quantity. Because the PDP quantity input resets to the variant's minimum order quantity after each page load, the user changing it while already in-cart state triggers `_updateCartLineQuantity` with a possibly incorrect quantity.

---

## Evidence

### 1. Error message location

**File:** `assets/karthika-atc-cta.js`, line 255

```js
.catch((err) => {
  if (err?.name === 'AbortError') return;
  this._setState('in-cart');
  this._showError('Could not update quantity. Please try again.');
});
```

This catch fires on any network failure **or** any thrown error from the `.then()` chain above it.

### 2. Full code path for a quantity update

```
User changes quantity input on the product page
  → quantity-input custom element fires 'change' event
  → _watchQuantityInput() listener (karthika-atc-cta.js:208-213)
      debounces 300ms, calls _updateCartLineQuantity(newQty)
  → _updateCartLineQuantity(newQty) (karthika-atc-cta.js:222-260)
      setState('updating')
      POST /cart/change.js  ← BUG HERE
        body: { id: variantId, quantity: newQty }
      .then(r => r.json())
      .then(cart => {
          if (cart.status) throw new Error(...)   ← catches Shopify 422/error shape
          ...
      })
      .catch(err => {
          this._showError('Could not update quantity. Please try again.')
      })
```

### 3. The Shopify `/cart/change.js` API contract

Shopify's AJAX Cart API `/cart/change.js` accepts:
- `{ line: <1-based-index>, quantity: <n> }` — change by line position
- `{ id: <line_item_key>, quantity: <n> }` — change by line item key (the key is a string like `"40934077227182:..."`, not just the variant ID integer)

**What the code sends:**
```js
body: JSON.stringify({ id: variantId, quantity: newQty })
```
`variantId` here is a plain integer (e.g. `40934077227182`). Shopify interprets `id` in `/cart/change.js` as a **line item key**, not a variant ID integer. When the key doesn't match exactly, Shopify returns a 422 response shaped as:
```json
{ "status": 422, "description": "Cart Error", "message": "..." }
```
The code checks `if (cart.status) throw new Error(...)` — `cart.status` is `422`, truthy, so it throws, and the catch block shows the generic error message.

### 4. Quantity input HTML in the product page

**File:** `sections/main-product.liquid`, lines 313–333 (the `quantity_selector` block):

```html
<quantity-input class="quantity" data-url="{{ product.url }}" data-section="{{ section.id }}">
  <button class="quantity__button" name="minus" type="button">…</button>
  <input
    class="quantity__input"
    type="number"
    name="quantity"
    id="Quantity-{{ section.id }}"      <!-- e.g. Quantity-template--123 -->
    data-cart-quantity="{{ cart_qty }}"
    data-min="…"
    min="…"
    step="…"
    value="{{ product.selected_or_first_available_variant.quantity_rule.min }}"
    form="{{ product_form_id }}"
  >
  <button class="quantity__button" name="plus" type="button">…</button>
</quantity-input>
```

Key observations:
- `id` is `Quantity-<section_id>` — keyed to the **section**, not the variant
- `name="quantity"` — this is the **order quantity** for the add-to-cart form
- No `data-quantity-line-key` attribute (that attribute exists only on cart page items managed by `cart.js`)
- No `data-index` matching a cart line index

### 5. DOM structure mismatch analysis

**File:** `assets/karthika-atc-cta.js`, `_watchQuantityInput()` (lines 194–213):

```js
const productForm =
  this.closest('product-form') ||
  document.querySelector(`product-form[data-section-id="${this.dataset.sectionId}"]`);

const sectionWrapper =
  productForm?.closest('[id^="ProductInfo-"]') ||
  productForm?.closest('.product__info-container') ||
  productForm?.parentElement;

const qtyInput = sectionWrapper?.querySelector('input.quantity__input, quantity-input input');
```

**Actual DOM hierarchy:**
```
<section id="ProductInfo-{{ section.id }}" class="product__info-container">
  <!-- quantity_selector block (rendered BEFORE buy_buttons) -->
  <div id="Quantity-Form-{{ section.id }}" class="product-form__input product-form__quantity ...">
    <quantity-input class="quantity">
      <input class="quantity__input" id="Quantity-{{ section.id }}" name="quantity" ...>
    </quantity-input>
  </div>

  <!-- buy_buttons block -->
  <div>
    <product-form data-section-id="{{ section.id }}">
      <form id="product-form-{{ section.id }}">
        <karthika-atc-cta data-variant-id="..." data-section-id="{{ section.id }}">
          <button ...>...</button>
          <p class="karthika-atc-error" hidden></p>
        </karthika-atc-cta>
      </form>
    </product-form>
  </div>
</section>
```

The traversal **does** find the quantity input (because `sectionWrapper` resolves to the `ProductInfo-` section, which contains the `quantity__input` from the sibling `quantity_selector` block). So `_watchQuantityInput` silently succeeds and attaches a `change` listener.

**But the listener is wrong for cart updates:** the PDP quantity input (`name="quantity"`) is an add-to-cart form field. Its value is the quantity for a *new* add, not the current cart line quantity. When the user navigates back to the product page after adding to cart, this input resets to the `quantity_rule.min` value (e.g., 1). If the user changes it while the button is in `in-cart` state, `_updateCartLineQuantity` fires — sending `{ id: variantId, quantity: <new value> }` — and the wrong `id` field causes the 422 error.

---

## Conclusions

| # | Finding | Severity |
|---|---------|----------|
| 1 | `/cart/change.js` is called with `{ id: variantId }` but variant ID ≠ line item key | **Bug — causes the 422 error** |
| 2 | `_watchQuantityInput` attaches to the PDP add-to-cart qty input, not a cart line qty input | **Design bug — wrong input monitored** |
| 3 | No `data-quantity-line-key` exists on the PDP quantity input; the JS cannot find the real line key | **Missing data** |

---

## Recommendations (do not implement — analysis only)

### Fix 1 — Use `line` index instead of `id` for `/cart/change.js` (quickest fix)

In `_updateCartLineQuantity`, fetch the current cart first (or use the last known cart state) to find the 1-based line index for the variant, then pass `line` instead of `id`:

```js
// Instead of:
body: JSON.stringify({ id: variantId, quantity: newQty })

// Use:
fetch('/cart.js')
  .then(r => r.json())
  .then(cart => {
    const lineIndex = cart.items.findIndex(
      item => String(item.variant_id) === String(variantId)
    ) + 1; // 1-based
    if (lineIndex === 0) { /* item not in cart */ return; }
    return fetch('/cart/change.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ line: lineIndex, quantity: newQty }),
    });
  })
```

### Fix 2 — Decouple qty update from the PDP add-to-cart input

The PDP quantity input (`name="quantity"`) controls how many units to add. It should **not** trigger cart line updates when the button is already in `in-cart` state. Two options:

**Option A (recommended):** Remove the `_watchQuantityInput` / `change` listener entirely from `karthika-atc-cta`. The quantity stepper on the product page is an add-to-cart affordance; once the item is in the cart, quantity management belongs on the cart page. This avoids the ambiguity entirely.

**Option B:** If in-page quantity update is a desired UX feature, add a dedicated UI widget that calls `/cart/change.js` with `line: <index>` (discovered at click-time from `/cart.js`), keeping it completely separate from the form's `quantity` input.

### Fix 3 — Better error surfacing

In `_updateCartLineQuantity`'s catch, log the actual error to the console alongside the user-facing message so future debugging is faster:

```js
.catch((err) => {
  if (err?.name === 'AbortError') return;
  console.error('[karthika-atc-cta] cart update failed', err);
  this._setState('in-cart');
  this._showError('Could not update quantity. Please try again.');
});
```

---

## Files Referenced

| File | Role |
|------|------|
| `assets/karthika-atc-cta.js` | Custom element — contains the bug (lines 222–260, 194–213) |
| `snippets/buy-buttons.liquid` | Renders `<karthika-atc-cta>` inside `product-form` |
| `sections/main-product.liquid` | PDP section — renders `quantity_selector` and `buy_buttons` blocks inside `ProductInfo-` |
| `snippets/quantity-input.liquid` | Cart quantity input (used in cart page, not PDP) |
| `assets/cart.js` | Standard Dawn cart — unrelated to this bug |
| `layout/theme.liquid` | Defines `window.routes.cart_change_url` |

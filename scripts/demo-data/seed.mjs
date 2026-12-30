// Adds sample data to the DEMO store. Safe to run again. Writes demo-data.json, which remove.mjs uses.
// node scripts/demo-data/seed.mjs
import fs from 'node:fs';
import { gql, check, all, batch } from './shop.mjs';
import { tree, products, slug } from './catalog.mjs';

const MANIFEST = new URL('./demo-data.json', import.meta.url);
const made = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST)) : { products: {}, collections: {}, menu: null, pages: {} };
const save = () => fs.writeFileSync(MANIFEST, JSON.stringify(made, null, 2) + '\n');

const shop = check();
console.log('store', shop.myshopifyDomain, shop.currencyCode);
const location = gql('{ locations(first: 1) { nodes { id name } } }').locations.nodes[0];
const online = gql('{ publications(first: 20) { nodes { id name } } }').publications.nodes.find((p) => p.name === 'Online Store');
if (!location || !online) throw new Error('No location or no Online Store channel');
const publish = (ids) => batch(ids.map((id) => ({ id })), 20, { id: 'ID!' }, (i) => `publishablePublish(id: $id${i}, input: [{ publicationId: "${online.id}" }]) { userErrors { field message } }`);

/* ---------- products ---------- */
const list = products();
const grams = (size) => { const m = size.match(/([\d.]+)\s*(kg|g|ml|L)\b/); return m ? Math.round(+m[1] * (m[2] === 'kg' || m[2] === 'L' ? 1000 : 1)) : 100; };
console.log('products');
const inputs = list.map((p) => ({
  identifier: { handle: p.handle },
  input: {
    handle: p.handle, title: p.title, vendor: p.brand, productType: p.main, status: 'ACTIVE',
    descriptionHtml: '<p>Sample product for the demo store.</p>',
    tags: ['demo', 'demo-main-' + slug(p.main), 'demo-sub-' + slug(p.sub), p.best && 'bestseller', p.fresh && 'new', p.kerala && 'demo-kerala', p.pongal && 'demo-pongal'].filter(Boolean),
    metafields: [{ namespace: 'custom', key: 'pack_size', type: 'single_line_text_field', value: p.size }],
    productOptions: [{ name: 'Title', values: [{ name: 'Default Title' }] }],
    variants: [{
      optionValues: [{ optionName: 'Title', name: 'Default Title' }], price: p.price.toFixed(2), compareAtPrice: p.was ? p.was.toFixed(2) : null, inventoryPolicy: 'DENY',
      inventoryItem: { tracked: true, measurement: { weight: { value: grams(p.size), unit: 'GRAMS' } } },
      inventoryQuantities: [{ locationId: location.id, name: 'available', quantity: p.soldOut ? 0 : 40 }],
    }],
  },
}));
const set = batch(inputs, 8, { input: 'ProductSetInput!', identifier: 'ProductSetIdentifiers' }, (i) => `productSet(synchronous: true, input: $input${i}, identifier: $identifier${i}) { product { id } userErrors { field message } }`);
list.forEach((p, i) => { made.products[p.handle] = set[i].product.id; });
save();
publish(Object.values(made.products));

/* ---------- collections ---------- */
const tag = (t) => ({ column: 'TAG', relation: 'EQUALS', condition: t });
const main = (n) => tag('demo-main-' + slug(n)), sub = (n) => tag('demo-sub-' + slug(n));
const under = (n) => ({ column: 'VARIANT_PRICE', relation: 'LESS_THAN', condition: String(n) });
const inStock = { column: 'VARIANT_INVENTORY', relation: 'GREATER_THAN', condition: '0' };
const want = [];
const add = (handle, title, rules, any = false, sortOrder = 'BEST_SELLING') => want.push({ handle: 'demo-' + handle, title, ruleSet: { appliedDisjunctively: any, rules }, sortOrder });
for (const [m, subs] of tree) {
  add(slug(m), m, [main(m)]);
  for (const s of Object.keys(subs)) add(`${slug(m)}-${slug(s)}`, s, [sub(s)]);
}
add('best-sellers', 'Best sellers', [tag('bestseller')]);
add('new', 'New arrivals', [tag('new')], false, 'CREATED_DESC');
add('offers', 'Offers', [{ column: 'IS_PRICE_REDUCED', relation: 'IS_SET', condition: '' }]);
for (const n of [2, 5, 10]) add('under-' + n, `Under $${n}`, [under(n), inStock], false, 'PRICE_ASC');
add('small-under-3', 'Small items under $3', [under(3), inStock], false, 'PRICE_ASC');
add('pongal', 'Pongal', [tag('demo-pongal')]);
add('kerala', 'Kerala favourites', [tag('demo-kerala')]);
add('ponni-idli-rice', 'Ponni and idli rice', [sub('Ponni'), sub('Idly')], true);
add('coconut-shelf', 'Coconut', [sub('Coconut'), sub('Grated Coconut'), sub('Coconut Milk/Powder')], true);
add('kerala-frozen', 'Frozen from Kerala', [main('Frozen'), tag('demo-kerala')]);
add('kitchen-under-5', 'Kitchen under $5', [main('Kitchen'), under(5)]);
add('snacks-under-5', 'Snacks under $5', [sub('Snacks'), under(5)]);
add('home-under-5', 'Home and care under $5', [main('House Hold'), under(5)]);

console.log('collections', want.length);
const have = new Map(all('collections', 'id handle').map((c) => [c.handle, c.id]));
const fresh = want.filter((c) => !have.has(c.handle));
const created = batch(fresh.map((input) => ({ input })), 8, { input: 'CollectionInput!' }, (i) => `collectionCreate(input: $input${i}) { collection { id handle } userErrors { field message } }`);
for (const r of created) { have.set(r.collection.handle, r.collection.id); made.collections[r.collection.handle] = r.collection.id; }
save();
publish(want.map((c) => have.get(c.handle)));

/* ---------- menu: a new one, no other menu is touched ---------- */
const menus = all('menus', 'id handle');
if (!menus.some((m) => m.handle === 'karthika-categories')) {
  const link = (title, handle) => ({ title, type: 'COLLECTION', resourceId: have.get('demo-' + handle) });
  const items = tree.map(([m, subs]) => ({ ...link(m, slug(m)), items: Object.keys(subs).map((s) => link(s, `${slug(m)}-${slug(s)}`)) }));
  const r = gql('mutation($items: [MenuItemCreateInput!]!) { menuCreate(title: "Karthika categories", handle: "karthika-categories", items: $items) { menu { id } userErrors { field message } } }', { items }, true).menuCreate;
  if (r.userErrors.length) throw new Error(JSON.stringify(r.userErrors));
  made.menu = r.menu.id; save(); console.log('menu created');
} else console.log('menu is already there');

/* ---------- pages ---------- */
const pages = all('pages', 'id handle');
for (const [handle, title] of [['account', 'Account'], ['wishlist', 'Wishlist']]) {
  if (pages.some((p) => p.handle === handle)) { console.log('page already there:', handle); continue; }
  const r = gql('mutation($page: PageCreateInput!) { pageCreate(page: $page) { page { id } userErrors { field message } } }', { page: { title, handle, templateSuffix: handle, isPublished: true } }, true).pageCreate;
  if (r.userErrors.length) throw new Error(JSON.stringify(r.userErrors));
  made.pages[handle] = r.page.id; save(); console.log('page created:', handle);
}

/* ---------- "Goes well with": complementary products, between sample products only ---------- */
const pick = (s, n = 3) => list.filter((p) => p.sub === s && !p.soldOut).slice(0, n);
const pairs = { 'Basmati': ['Masala Powders', 'Ghee'], 'Matta': ['Pickles', 'Coconut Milk/Powder'], 'Ponni': ['Pickles', 'Grains/Pulses'], 'Snacks': ['Tea', 'Coffee'], 'Tea': ['Cookies & Biscuits', 'Snacks'], 'Prata/Chappati': ['Masala Powders', 'Butter & Yoghurt'], 'Flour': ['Cooking Oil', 'Ghee'], 'Agarbathi': ['Wicks', 'Kum Kum/Turmeric'], 'Chocolates & Sweets': ['Snacks', 'Tea'] };
const goes = list.filter((p) => pairs[p.sub]).map((p) => ({ metafields: [{ ownerId: made.products[p.handle], namespace: 'shopify--discovery--product_recommendation', key: 'complementary_products', type: 'list.product_reference', value: JSON.stringify(pairs[p.sub].flatMap((s) => pick(s, 2)).map((x) => made.products[x.handle])) }] }));
console.log('goes well with', goes.length);
try { batch(goes, 10, { metafields: '[MetafieldsSetInput!]!' }, (i) => `metafieldsSet(metafields: $metafields${i}) { userErrors { field message } }`); made.complementary = goes.length; }
catch (e) { made.complementary = 0; console.log('NOT set, choose them in Search & Discovery:', e.message.slice(0, 300)); }
save();
console.log('done');

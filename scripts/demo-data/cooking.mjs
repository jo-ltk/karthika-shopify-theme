// Connects the cooking wheel on the DEMO store to products. Safe to run again.
// 1. Adds the cooking tags (cook-... and cooking) to products that already exist (tags are added, never replaced).
// 2. Adds a sample product, tagged demo, cooking and its cook-... tag, for every ingredient that has no product.
// 3. Creates the smart collection "Cooking ingredients" (handle cooking-ingredients, tag cooking) and publishes it.
// node scripts/demo-data/cooking.mjs
import fs from 'node:fs';
import path from 'node:path';
import { gql, check, all, batch } from './shop.mjs';

const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const MANIFEST = path.join(HERE, 'demo-data.json');
const CSV = path.join(HERE, 'cook-tags.csv');
const made = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST)) : { products: {}, collections: {}, menu: null, pages: {} };
made.cooking ??= { collectionId: null, collectionHandle: 'cooking-ingredients', tagged: [], samples: [] };
const save = () => fs.writeFileSync(MANIFEST, JSON.stringify(made, null, 2) + '\n');

// Existing products (in stock) that really are the ingredient of a tag.
// One good product per ingredient is enough.
const existing = {
  'cook-fish-curry-masala': 'demo-baba-fish-curry-masala',
  'cook-kashmiri-chilli': 'demo-swadeshi-kashmiri-chilli-powder',
  'cook-turmeric': 'demo-swadeshi-turmeric-powder',
  'cook-coconut-milk': 'demo-kara-coconut-milk',
  'cook-coconut-oil': 'demo-premier-cold-pressed-coconut-oil',
  'cook-tamarind': 'demo-karthika-tamarind',
  'cook-toor-dal': 'demo-parliament-organic-toor-dal',
  'cook-ghee': 'demo-parliament-organic-cow-ghee',
  'cook-kabuli-chana': 'demo-parliament-organic-kabuli-chana',
  'cook-atta': 'demo-taste-for-life-atta',
  'cook-grated-coconut': 'demo-kerala-delights-grated-coconut',
  'cook-matta-rice': 'demo-ke-matta-rice-1-kg',
  'cook-basmati-rice': 'demo-india-gate-classic-basmati-rice',
  'cook-ponni-rice': 'demo-ke-ponni-rice',
  'cook-cooking-oil': 'demo-premier-sunflower-oil',
  'cook-gingelly-oil': 'demo-premier-gingelly-oil',
  'cook-chicken-masala': 'demo-aachi-chicken-masala',
  'cook-rasam-powder': 'demo-premier-rasam-powder',
  'cook-cumin': 'demo-karthika-cumin-seeds',
  'cook-fenugreek': 'demo-karthika-fenugreek-seeds',
  'cook-dry-red-chilli': 'demo-karthika-dried-red-chilli',
  'cook-jaggery': 'demo-karthika-jaggery',
  'cook-chana-dal': 'demo-parliament-organic-chana-dal',
  'cook-green-gram': 'demo-karthika-green-gram',
  'cook-milk': 'demo-karthika-full-cream-milk',
  'cook-curd': 'fresh-curd',
  'cook-butter': 'demo-amul-salted-butter',
  'cook-tea-powder': 'demo-karthika-kerala-dust-tea',
  'cook-coffee-powder': 'demo-premier-wayanadan-filter-coffee',
  'cook-cashew': 'demo-karthika-cashew-nuts',
  'cook-raisins': 'demo-karthika-raisins',
  'cook-small-onion': 'demo-karthika-small-onion',
  'cook-tomato': 'fresh-red-vine-tomatoes',
  'cook-green-chilli': 'demo-karthika-green-chilli',
  'cook-curry-leaves': 'demo-karthika-curry-leaves',
  'cook-drumstick': 'demo-karthika-frozen-drumstick',
  'cook-parotta': 'demo-best-plain-roti-prata',
  'cook-idli-dosa-batter': 'demo-karthika-idli-dosa-batter',
  'cook-black-pepper': 'black-pepper',
};

// Sample products for ingredients that have no product in the store yet.
// [vendor, title, pack size, price (store currency)]
const samples = {
  'cook-mustard-seed': ['Swadeshi', 'Swadeshi Mustard Seed Big', '100 g', 1.8, 'Spices'],
  'cook-fennel': ['Swadeshi', 'Swadeshi Fennel Powder', '250 g', 2.9, 'Spices'],
  'cook-puttu-podi': ['KE', 'KE Puttu Podi', '500 g', 2.6, 'Flour'],
  'cook-chilli-powder': ['Swadeshi', 'Swadeshi Chilli Powder', '500 g', 3.6, 'Spices'],
  'cook-fish': ['Karthika', 'King Fish Slices', '500 g', 9.5, 'Frozen'],
  'cook-chicken': ['Karthika', 'Chicken Cut', '1 kg', 9.9, 'Frozen'],
  'cook-mutton': ['Karthika', 'Mutton Cubes', '500 g', 11.9, 'Frozen'],
  'cook-coriander-powder': ['Karthika', 'Coriander Powder', '250 g', 2.2, 'Spices'],
  'cook-garam-masala': ['Karthika', 'Garam Masala', '100 g', 2.4, 'Spices'],
  'cook-sambar-powder': ['Karthika', 'Sambar Powder', '200 g', 2.6, 'Spices'],
  'cook-biryani-masala': ['Karthika', 'Biryani Masala', '100 g', 2.6, 'Spices'],
  'cook-cardamom': ['Karthika', 'Cardamom', '50 g', 4.5, 'Spices'],
  'cook-sugar': ['Karthika', 'Sugar', '1 kg', 2.1, 'Staples'],
  'cook-salt': ['Karthika', 'Salt', '1 kg', 1.2, 'Staples'],
  'cook-urad-dal': ['Karthika', 'Urad Dal', '500 g', 2.8, 'Staples'],
  'cook-moong-dal': ['Karthika', 'Moong Dal', '500 g', 2.9, 'Staples'],
  'cook-rava': ['Karthika', 'Rava', '500 g', 1.9, 'Flour'],
  'cook-vermicelli': ['Karthika', 'Roasted Vermicelli', '200 g', 1.8, 'Staples'],
  'cook-sago': ['Karthika', 'Sago', '500 g', 2.2, 'Staples'],
  'cook-paneer': ['Karthika', 'Paneer', '200 g', 4.2, 'Dairy'],
  'cook-onion': ['Karthika', 'Big Onion', '1 kg', 2.6, 'Vegetables'],
  'cook-ginger': ['Karthika', 'Ginger', '250 g', 2.2, 'Vegetables'],
  'cook-garlic': ['Karthika', 'Garlic', '250 g', 2.6, 'Vegetables'],
  'cook-coriander-leaves': ['Karthika', 'Coriander Leaves', '1 bunch', 1.2, 'Vegetables'],
  'cook-mixed-vegetables': ['Karthika', 'Mixed Vegetables', '500 g', 3.2, 'Vegetables'],
  'cook-potato': ['Karthika', 'Potato', '1 kg', 2.4, 'Vegetables'],
  'cook-ladies-finger': ['Karthika', 'Ladies Finger', '250 g', 2.1, 'Vegetables'],
  'cook-cabbage': ['Karthika', 'Cabbage', '1 piece', 2.8, 'Vegetables'],
  'cook-lemon': ['Karthika', 'Lemon', '4 pieces', 1.2, 'Vegetables'],
  'cook-eggs': ['Karthika', 'Eggs', '10 pieces', 3.4, 'Dairy'],
  'cook-pappadam': ['Karthika', 'Pappadam', '200 g', 1.6, 'Snacks'],
  'cook-appam-podi': ['Karthika', 'Appam Podi', '1 kg', 2.4, 'Flour'],
  'cook-prawns': ['Karthika', 'Prawns', '500 g', 8.5, 'Frozen'],
  'cook-spinach': ['Karthika', 'Spinach', '250 g', 1.5, 'Vegetables'],
  'cook-rajma': ['Karthika', 'Rajma', '500 g', 2.6, 'Staples'],
  'cook-mushroom': ['Karthika', 'Button Mushroom', '200 g', 2.4, 'Vegetables'],
  'cook-cinnamon': ['Karthika', 'Cinnamon', '50 g', 2.8, 'Spices'],
};

const slug = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const grams = (size) => { const m = size.match(/([\d.]+)\s*(kg|g|ml|L)\b/); return m ? Math.round(+m[1] * (m[2] === 'kg' || m[2] === 'L' ? 1000 : 1)) : 100; };

const tags = fs.readFileSync(CSV, 'utf8').trim().split(/\r?\n/).slice(1).map((l) => l.split(',')[0]);
for (const tag of tags) if (!existing[tag] && !samples[tag]) throw new Error('No product for ' + tag);
for (const tag of Object.keys(existing)) if (!tags.includes(tag)) throw new Error('Unknown tag in existing: ' + tag);
for (const tag of Object.keys(samples)) if (!tags.includes(tag)) throw new Error('Unknown tag in samples: ' + tag);

const shop = check();
console.log('store', shop.myshopifyDomain, shop.currencyCode);
const location = gql('{ locations(first: 1) { nodes { id name } } }').locations.nodes[0];
const online = gql('{ publications(first: 20) { nodes { id name } } }').publications.nodes.find((p) => p.name === 'Online Store');
if (!location || !online) throw new Error('No location or no Online Store channel');

const have = all('products', 'id handle title tags');
const byHandle = new Map(have.map((p) => [p.handle, p]));

/* 1. tags on products that already exist */
console.log('tag existing products');
const add = [];
for (const [tag, handle] of Object.entries(existing)) {
  const p = byHandle.get(handle);
  if (!p) throw new Error('Product not found: ' + handle);
  const want = [tag, 'cooking'].filter((t) => !p.tags.includes(t));
  if (want.length) add.push({ id: p.id, handle, tags: want });
}
if (add.length) batch(add, 20, { id: 'ID!', tags: '[String!]!' }, (i) => `tagsAdd(id: $id${i}, tags: $tags${i}) { node { id } userErrors { field message } }`);
made.cooking.tagged = [...new Set([...made.cooking.tagged, ...add.map((a) => ({ id: a.id, handle: a.handle, tags: a.tags }))])];
// keep manifest entries compact: merge tags per product
const merged = new Map();
for (const t of made.cooking.tagged) {
  const cur = merged.get(t.id) || { id: t.id, handle: t.handle, tags: [] };
  cur.tags = [...new Set([...cur.tags, ...t.tags])];
  merged.set(t.id, cur);
}
made.cooking.tagged = [...merged.values()];
save();

/* 2. sample products for ingredients without a product */
console.log('sample products');
const inputs = Object.entries(samples).map(([tag, [vendor, title, pack, price, type]]) => {
  const handle = 'demo-' + slug(title);
  return {
    identifier: { handle },
    input: {
      handle, title, vendor, productType: type, status: 'ACTIVE',
      descriptionHtml: '<p>Sample product for the demo store.</p>',
      tags: ['demo', 'cooking', tag],
      metafields: [{ namespace: 'custom', key: 'pack_size', type: 'single_line_text_field', value: pack }],
      productOptions: [{ name: 'Title', values: [{ name: 'Default Title' }] }],
      variants: [{
        optionValues: [{ optionName: 'Title', name: 'Default Title' }], price: price.toFixed(2), inventoryPolicy: 'DENY',
        inventoryItem: { tracked: true, measurement: { weight: { value: grams(pack), unit: 'GRAMS' } } },
        inventoryQuantities: [{ locationId: location.id, name: 'available', quantity: 40 }],
      }],
    },
  };
});
const set = batch(inputs, 8, { input: 'ProductSetInput!', identifier: 'ProductSetIdentifiers' }, (i) => `productSet(synchronous: true, input: $input${i}, identifier: $identifier${i}) { product { id handle } userErrors { field message } }`);
const fresh = set.map((r) => r.product);
fresh.forEach((p) => { made.products[p.handle] = p.id; });
made.cooking.samples = [...new Set([...made.cooking.samples, ...fresh.map((p) => p.handle)])];
save();
if (fresh.length) batch(fresh.map((p) => ({ id: p.id })), 20, { id: 'ID!' }, (i) => `publishablePublish(id: $id${i}, input: [{ publicationId: "${online.id}" }]) { userErrors { field message } }`);

/* 3. smart collection */
console.log('cooking collection');
let collection = all('collections', 'id handle title').find((c) => c.handle === 'cooking-ingredients');
if (!collection) {
  const r = gql('mutation($input: CollectionInput!) { collectionCreate(input: $input) { collection { id handle title } userErrors { field message } } }', {
    input: {
      handle: 'cooking-ingredients', title: 'Cooking ingredients',
      descriptionHtml: '<p>Everything the recipes need.</p>',
      ruleSet: { appliedDisjunctively: false, rules: [{ column: 'TAG', relation: 'EQUALS', condition: 'cooking' }] },
      sortOrder: 'BEST_SELLING',
    },
  }, true).collectionCreate;
  if (r.userErrors.length) throw new Error(JSON.stringify(r.userErrors));
  collection = r.collection;
  gql(`mutation($id: ID!) { publishablePublish(id: $id, input: [{ publicationId: "${online.id}" }]) { userErrors { field message } } }`, { id: collection.id }, true);
}
made.cooking.collectionId = collection.id;
made.collections['cooking-ingredients'] = collection.id;
save();

/* check */
const tagged = all('products', 'handle tags', 'tag:cooking');
console.log('products tagged cooking:', tagged.length);
const missing = tags.filter((tag) => !tagged.some((p) => p.tags.includes(tag)));
console.log(missing.length ? 'MISSING: ' + missing.join(', ') : 'all 76 ingredients have a product');
console.log('sample products:', fresh.map((p) => p.handle).join(', ') || 'none made now');

// Takes the sample data out of the DEMO store again.
// node scripts/demo-data/remove.mjs        only lists what would go
// node scripts/demo-data/remove.mjs --yes  deletes it. This cannot be undone.
// A product goes only if it has the tag "demo" AND its address starts with "demo-". A collection goes only if it
// starts with "demo-". The menu and the pages go only if seed.mjs made them (demo-data.json).
import fs from 'node:fs';
import { gql, check, all, batch } from './shop.mjs';

const MANIFEST = new URL('./demo-data.json', import.meta.url);
const made = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST)) : { collections: {}, pages: {}, menu: null };
check();
const products = all('products', 'id handle tags', 'tag:demo').filter((p) => p.handle.startsWith('demo-') && p.tags.includes('demo'));
const collections = all('collections', 'id handle').filter((c) => c.handle.startsWith('demo-'));
const pages = Object.entries(made.pages || {});
const cooking = made.cooking || {};
console.log(`products ${products.length}, collections ${collections.length}, cooking ${cooking.collectionId ? 'Cooking ingredients' : 'none'}, menu ${made.menu ? 'Karthika categories' : 'none'}, pages ${pages.map((p) => p[0]).join(', ') || 'none'}`);
if (!process.argv.includes('--yes')) { console.log('Nothing was deleted. Add --yes to delete.'); process.exit(0); }

const one = (name, id) => { const r = gql(`mutation($id: ID!) { ${name}(id: $id) { userErrors { message } } }`, { id }, true)[name]; if (r.userErrors.length) console.log(name, r.userErrors[0].message); };
if (made.menu) one('menuDelete', made.menu);
for (const [, id] of pages) one('pageDelete', id);
if (cooking.collectionId) {
  const r = gql('mutation($input: CollectionDeleteInput!) { collectionDelete(input: $input) { userErrors { field message } } }', { input: { id: cooking.collectionId } }, true).collectionDelete;
  if (r.userErrors.length) console.log('collectionDelete', r.userErrors[0].message);
}
if (cooking.tagged?.length) batch(cooking.tagged, 20, { id: 'ID!', tags: '[String!]!' }, (i) => `tagsRemove(id: $id${i}, tags: $tags${i}) { userErrors { field message } }`);
batch(collections.map((c) => ({ input: { id: c.id } })), 10, { input: 'CollectionDeleteInput!' }, (i) => `collectionDelete(input: $input${i}) { userErrors { field message } }`);
batch(products.map((p) => ({ input: { id: p.id } })), 10, { input: 'ProductDeleteInput!' }, (i) => `productDelete(input: $input${i}) { userErrors { field message } }`);
fs.rmSync(MANIFEST, { force: true });
console.log('Removed. Now take the theme settings back too: see MORNING.md.');

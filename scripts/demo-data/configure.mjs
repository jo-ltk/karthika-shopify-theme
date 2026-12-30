// Connects the theme's blocks to the sample collections, menu and products. Changes local JSON files only.
// node scripts/demo-data/configure.mjs     (to undo: git checkout demo-before -- templates config)
import fs from 'node:fs';
import { products, tree, slug } from './catalog.mjs';

const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8').replace(/^\s*\/\*[\s\S]*?\*\//, ''));
const write = (f, j) => fs.writeFileSync(f, JSON.stringify(j, null, 2) + '\n');
const c = (handle) => 'demo-' + handle;
const vendor = (v) => 'shopify://collections/vendors?q=' + encodeURIComponent(v);
const MENU = 'karthika-categories';

const home = read('templates/index.json'), s = home.sections;
const on = (k) => { delete s[k].disabled; };
const set = (section, blocks, fn) => blocks.forEach((values, i) => Object.assign(s[section].blocks[s[section].block_order[i]].settings, fn(values)));
const shelves = (handles) => Object.fromEntries(handles.map((h, i) => ['collection_' + (i + 1), c(h)]));

['chips', 'moments', 'prices', 'festival', 'ad', 'brands'].forEach(on);
set('chips', [
  ['kerala', 'rice-matta', 'confectioneries-snacks', 'groceries-masala-powders'],
  ['ponni-idli-rice', 'groceries-masala-powders', 'groceries-pickles', 'groceries-instant-mix'],
  ['dairy', 'frozen-prata-chappati', 'kerala-frozen', 'dairy-ghee'],
  ['pooja-items', 'pooja-items-agarbathi', 'pooja-items-lamps-vilaku'],
  ['kitchen-under-5', 'snacks-under-5', 'home-under-5'],
  ['pongal', 'confectioneries-chocolates-and-sweets', 'pooja-items'],
], shelves);
set('moments', [
  ['ponni-idli-rice', 'beverages-coffee', 'groceries-instant-mix', 'dairy-ghee'],
  ['rice-matta', 'groceries-pickles', 'groceries-masala-powders', 'coconut-shelf'],
  ['confectioneries-snacks', 'confectioneries-cookies-and-biscuits', 'beverages-tea', 'confectioneries-chocolates-and-sweets'],
  ['frozen-prata-chappati', 'frozen-sweetmeats', 'rice-basmati', 'groceries-cooking-oil'],
], shelves);
set('aisles', ['frozen', 'groceries-pickles', 'kerala', 'house-hold', 'kitchen', 'pooja-items', 'rice', 'baby-and-child', 'personal-care'], (h) => ({ collection: c(h) }));
set('prices', ['under-2', 'under-5', 'under-10'], (h) => ({ collection: c(h) }));
Object.assign((s.festival.settings ??= {}), { collection: c('pongal'), products: ['KE Jaya Rice', 'Amul Ghee', 'Swadeshi Turmeric Powder'].map((t) => products().find((p) => p.title === t).handle), until: '2027-01-16' });
s.best.settings.collection = c('best-sellers');
s.specials.settings.collection = c('offers');
s.ad.settings.link = vendor('Taste For Life');
s.day.settings = { ...s.day.settings, menu: MENU };

// the category tiles and brands of the design, each going to its own collection
const tiles = read('karthika-design-kit-v3/shopify/templates/index.json').sections.categories;
tree.forEach(([name], i) => { const b = tiles.blocks[tiles.block_order[i]]; if (b.settings.title !== name) throw new Error('tile order: ' + name); b.settings.collection = c(slug(name)); });
s.categories = tiles;
const brands = ['Kerala Delights', 'Premier', 'Swadeshi', 'Taste For Life', 'Mamaearth', 'Karthika'];
s.brands.blocks = Object.fromEntries(brands.map((b, i) => ['b' + (i + 1), { type: 'brand', settings: { title: b, link: vendor(b) } }]));
s.brands.block_order = Object.keys(s.brands.blocks);
// rows the design's Home does not have: switched off, not removed
['fruits', 'produce', 'spices'].forEach((k) => { if (s[k]) s[k].disabled = true; });
write('templates/index.json', home);

for (const [file, ids] of [['templates/collection.json', ['browser', 'main', 'shop']], ['templates/list-collections.json', ['browser', 'main']], ['templates/collection.all.json', ['shop', 'main']]]) {
  if (!fs.existsSync(file)) continue;
  const j = read(file);
  for (const id of ids) if (j.sections[id]) j.sections[id].settings = { ...j.sections[id].settings, menu: MENU };
  write(file, j);
}

const cart = read('templates/cart.json');
Object.assign(cart.sections.main.settings, { collection: c('best-sellers'), small: c('small-under-3') });
write('templates/cart.json', cart);

const data = read('config/settings_data.json');
const find = (title) => products().find((p) => p.title === title).handle;
data.current.sections['karthika-dock'] = { type: 'karthika-dock', blocks: {
  dates: { type: 'offer', settings: { product: find('Moon Dates Processed Dates, 1 Get 1 Free'), text: 'Moon Dates 500 g,', picture: 'o-dates' } },
  toffee: { type: 'offer', settings: { product: find('Tiffany Deluxe Toffee, Buy 1 Get 1'), text: 'Tiffany toffee,', picture: 'o-toffee' } },
}, block_order: ['dates', 'toffee'], settings: data.current.sections['karthika-dock']?.settings || {} };
write('config/settings_data.json', data);
console.log('theme files written');

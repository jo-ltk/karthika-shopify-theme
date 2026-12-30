// Sample catalogue for the DEMO store. Prices are in the store currency. Everything here is made-up sample data.
// One line: brand | name | pack | price | flags
// flags: o = sold out, b = bestseller, n = new, k = Kerala favourite, pg = Pongal, sNN = old price (an offer)

export const tree = [
  ['Baby & Child', {
    'Baby Care': `Mamaearth|Gentle Baby Lotion|200 ml|8.50|b
Mamaearth|Baby Powder|200 g|6.20
Karthika|Baby Soap|75 g|1.60
Karthika|Baby Diapers Small|20 pcs|9.80|s11.50`,
  }],
  ['Baking', {
    'Custard': `Weikfield|Custard Powder Vanilla|500 g|3.40`,
    'Powders': `Karthika|Baking Powder|100 g|1.10
Karthika|Cocoa Powder|200 g|4.60`,
    'Topping': `Karthika|Tutti Frutti|200 g|2.10`,
    'Essence/Colourings': `Star Brand|Vanilla Essence|28 ml|1.30
Tiger|Orange Flavouring|28 ml|1.50
Seagull|Rose Water|350 ml|2.40`,
  }],
  ['Beverages', {
    'Tea': `3 Roses|Tea|500 g|6.90|b
Karthika|Kerala Dust Tea|250 g|3.20|k
Karthika|Masala Chai Mix|100 g|2.60|n`,
    'Coffee': `Premier|Wayanadan Filter Coffee|200 g|5.60|k,b
Nescafe|Classic Coffee|100 g|6.40`,
    'Fruit Drink & Juice': `Karthika|Mango Drink|1 L|2.80
Karthika|Tamarind Juice|500 ml|2.20`,
    'Fresh Milk': `Karthika|Full Cream Milk|1 L|2.90|b`,
    'Herbal Juice': `Karthika|Amla Juice|500 ml|4.30
Karthika|Aloe Vera Juice|500 ml|4.90|n`,
    'Soft Drinks': `7 Up|Lemon Drink|1.5 L|2.10
Karthika|Nannari Sarbath|700 ml|4.50|k`,
  }],
  ['Personal Care', {
    'Haircare': `Mamaearth|Onion Shampoo|250 ml|7.90|b,s9.90
Karthika|Coconut Hair Oil|200 ml|3.60|k`,
    'Skincare': `Mamaearth|Aloe Vera Gel|300 ml|8.50
Mamaearth|Ubtan Sunscreen Lotion|100 ml|9.90|n
Mamaearth|Vitamin C Serum|30 ml|11.50|s14.00`,
    'Soaps': `Chandrika|Glycerine Soap|125 g|1.80|b,k
999|Washing Soap|200 g|0.90`,
  }],
  ['Confectioneries', {
    'Cookies & Biscuits': `Britannia|Bourbon Biscuits|150 g|1.40
Britannia|Good Day Cashew|200 g|2.20|b
Karthika|Butter Cookies|250 g|3.30|n`,
    'Snacks': `KE|Banana Chips|200 g|4.00|b,k
KE|Butter Murukku|350 g|3.90|b
KE|Ribbon Murukku|175 g|2.50|k,o
KE|Jack Fruit Chips|200 g|4.20|k
KE|Mixture|400 g|4.60|k
KE|Sarkara Opperi|200 g|4.40|k
Haldirams|Aloo Bhujia|200 g|2.80
KE|Pepper Cashew Mix|150 g|5.90|n`,
    'Chocolates & Sweets': `Tiffany|Deluxe Toffee, Buy 1 Get 1|350 g|5.00|b,s7.80
Kerala Delights|Black Halwa|400 g|5.20|k
Khilona|Sugar Toys|250 g|1.90|pg`,
    'Fruit/Nut Snacks': `Moon Dates|Processed Dates, 1 Get 1 Free|500 g|4.90|b,s9.80
Moon Dates|Standard Dates, 1 Get 1 Free|500 g|4.90|s9.80
Panama|Dates Ajwa|500 g|9.60
KE|Dried Apricots|200 g|4.80`,
    'Cakes': `Karthika|Plum Cake|400 g|6.50|k,o`,
  }],
  ['Dairy', {
    'Cheese': `Amul|Cheese Slices, 10 Slices|200 g|4.20`,
    'Ghee': `Amul|Ghee|500 ml|7.80|b,pg
Aavin|Ghee|500 ml|8.20|pg
Nambisans|Ghee|200 ml|4.60|k
Parliament|Organic Cow Ghee|500 ml|9.90|s11.90,pg`,
    'Butter & Yoghurt': `Amul|Salted Butter|500 g|6.90
Amul|Fresh Cream|250 ml|2.30
Alvas|Yoghurt|400 g|2.00|b`,
  }],
  ['Frozen', {
    'Prata/Chappati': `Ashoka|Onion Paratha|400 g|3.70
Best|Plain Roti Prata|1 kg|4.80|b
Ashoka|Plain Chappati|750 g|3.90`,
    'Frozen Vegetables': `Cb|French Fries Shoestring|1 kg|4.10
Karthika|Frozen Green Peas|500 g|2.20
Karthika|Frozen Drumstick|400 g|2.60|k
Karthika|Frozen Tapioca|1 kg|3.40|k`,
    'Idli Dosa Mix': `Karthika|Idli Dosa Batter|1 kg|3.20|b
Karthika|Ragi Dosa Batter|1 kg|3.60|n`,
    'Sweetmeats': `Kerala Delights|Idiappam|454 g|2.90|k
Kerala Delights|Banana Bonda|350 g|3.30|k
Haldirams|Cocktail Samosa|350 g|4.30
Karthika|Curry Puff|500 g|4.90|o`,
    'Grated Coconut': `Kerala Delights|Grated Coconut|400 g|4.00|b,k`,
  }],
  ['Fruit & Vegetables', {
    'Vegetables': `Karthika|Small Onion|500 g|2.40
Karthika|Green Chilli|100 g|0.80
Karthika|Curry Leaves|100 g|0.90|k
Karthika|Drumstick|500 g|2.80|o`,
    'Coconut': `Karthika|Whole Coconut|1 pc|1.90|pg
Karthika|Tender Coconut Water|1 L|3.50`,
    'Dried Chilli': `Karthika|Dried Red Chilli|200 g|2.30
Karthika|Kashmiri Dried Chilli|200 g|3.90`,
    'Mango': `Karthika|Alphonso Mango Box|1 kg|8.90|n
Karthika|Raw Mango|500 g|2.50|o`,
  }],
  ['Rice', {
    'Basmati': `India Gate|Classic Basmati Rice|5 kg|25.50|b
Karthika|Basmati Rice|1 kg|4.00
Karthika|Basmati Rice Long Grains|5 kg|18.00|s21.00
Kohinoor|Super Basmati Rice|5 kg|22.50
Lal Qilla|Basmati Rice|1 kg|4.90`,
    'Matta': `KE|Matta Rice|5 kg|12.00|b,k
KE|Matta Rice|1 kg|2.50|k
Double Horse|Vadi Matta Rice|5 kg|12.00|k
KE|Matta Broken Rice|1 kg|1.90|k`,
    'Ponni': `KE|Ponni Rice|5 kg|7.50|b,pg
KE|Ponni Parboiled Rice|1 kg|1.50|pg
KE|Ponni Raw Rice|5 kg|9.90|pg`,
    'Idly': `KE|Idli Thosai Rice|1 kg|3.00|b
Swadeshi|Idli Rice|5 kg|11.50`,
    'Jaya': `KE|Jaya Rice|1 kg|3.00|k,pg`,
  }],
  ['Groceries', {
    'Masala Powders': `Aachi|Chicken Masala|200 g|2.90|b
Baba|Fish Curry Masala|250 g|3.10
Swadeshi|Kashmiri Chilli Powder|250 g|3.40
Swadeshi|Turmeric Powder|100 g|1.40|pg
Premier|Rasam Powder|200 g|2.40
Karthika|Idli Podi|200 g|2.70|n`,
    'Grains/Pulses': `Parliament|Organic Toor Dal|1 kg|4.90|b,pg
Parliament|Organic Chana Dal|1 kg|3.80
Parliament|Organic Kabuli Chana|500 g|2.60
Karthika|Jaggery|500 g|2.20|pg,k
Karthika|Green Gram|1 kg|3.90|pg`,
    'Flour': `Taste For Life|Atta|5 kg|8.90|b
Taste For Life|Phulka Atta Flour|1 kg|2.60
Swadeshi|Bajri Flour|500 g|1.80
Double Horse|Rice Flour|1 kg|2.30|k`,
    'Instant Mix': `Premier|Palada Payasam Mix|300 g|3.20|k
Taste For Life|Methi Paratha Mix|500 g|3.50
MTR|Rava Idli Mix|500 g|3.90|b
MTR|Ready To Eat Sambar Rice|300 g|3.10|n`,
    'Dry Fruits & Nuts': `Karthika|Cashew Nuts|250 g|6.80
Karthika|Raisins|200 g|2.30|pg`,
    'Cooking Oil': `Premier|Cold Pressed Coconut Oil|1 L|11.90|b,k
Premier|Sunflower Oil|2 L|9.40
Premier|Gingelly Oil|500 ml|5.80
Swadeshi|Yellow Mustard Oil|1 L|6.30`,
    'Herbs': `Karthika|Fenugreek Seeds|200 g|1.30
Karthika|Cumin Seeds|100 g|1.50
Karthika|Tamarind|500 g|2.60|k`,
    'Coconut Milk/Powder': `Kara|Coconut Milk|1 L|3.90|b
Karthika|Coconut Milk Powder|300 g|3.60|k`,
    'Pickles': `Karthika|Mango Pickle|400 g|2.90|b,k
Karthika|Garlic Pickle|400 g|3.10|k
Karthika|Ginger Pickle|400 g|3.00
Tiger|Mango Mix|20 ml|2.20
Karthika|Puli Inji|300 g|3.20|k`,
  }],
  ['House Hold', {
    'Detergents': `Ujala|Fabric Whitener|250 ml|1.60|k
Surf Excel|Detergent Powder|1 kg|4.80
Karthika|Washing Liquid|1 L|4.20|s5.00`,
    'Cleaners': `Lizol|Floor Cleaner|975 ml|4.40
Karthika|Brass Cleaner Powder|200 g|1.70`,
  }],
  ['Kitchen', {
    'Cooker': `Chakson|Puttu Maker|1 pc|14.90|b,k
Karthika|Idli Steamer|1 pc|22.00
Karthika|Spice Box|1 pc|4.90`,
    'Clay Pots': `Karthika|Clay Curry Pot Small|1 pc|4.50|k
Karthika|Clay Curry Pot Large|1 pc|9.80|k
Karthika|Pongal Pot|1 pc|8.50|pg,n`,
  }],
  ['Pharmacy', {
    'First-Aid': `Karthika|Adhesive Bandages|20 pcs|1.80
Dettol|Antiseptic Liquid|250 ml|4.60`,
    'Ayurveda Medicine': `Amrutanjan|Strong Balm|50 g|3.50|b
Kottakkal|Pain Relief Oil|200 ml|7.40|k`,
  }],
  ['Pooja Items', {
    'Lamps/Vilaku': `Karthika|Brass Lamp Small|1 pc|7.90|pg
Karthika|Clay Lamps|12 pcs|1.80|pg`,
    'Kum Kum/Turmeric': `Karthika|Kum Kum Powder|100 g|0.90|pg
Karthika|Pooja Turmeric|100 g|1.00|pg
Karthika|Sandalwood Paste|50 g|2.10`,
    'Agarbathi': `Karthika|Agarbathi Packet|100 g|1.30|b,pg
Cycle|Sandal Agarbathi|120 sticks|2.20|o
Karthika|Dhoop Sticks|20 pcs|1.50
Karthika|Sambrani Cups|12 pcs|2.90|n`,
    'Wicks': `KE|Cotton Wick|100 pcs|0.80|pg`,
  }],
];

export const slug = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const products = () => {
  const out = [], seen = new Set();
  for (const [main, subs] of tree) for (const [sub, lines] of Object.entries(subs)) for (const line of lines.split('\n')) {
    const [brand, name, size, price, flags = ''] = line.split('|'), f = flags.split(',').filter(Boolean);
    const title = `${brand} ${name}`;
    let handle = 'demo-' + slug(title);
    if (seen.has(handle)) handle += '-' + slug(size);
    seen.add(handle);
    const old = f.find((x) => /^s[\d.]+$/.test(x));
    out.push({ handle, title, brand, main, sub, size, price: +price, was: old ? +old.slice(1) : null, soldOut: f.includes('o'), best: f.includes('b'), fresh: f.includes('n'), kerala: f.includes('k'), pongal: f.includes('pg') });
  }
  return out;
};

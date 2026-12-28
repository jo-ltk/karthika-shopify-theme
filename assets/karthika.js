/* Karthika Supermarket: motion, cart, wishlist, search, dish box.
   Plain JavaScript, no library. Load with defer. The values below are the approved motion: do not change them. */
(() => {
  'use strict';
  if (window.Karthika) return;

  const root = (window.Shopify && Shopify.routes && Shopify.routes.root) || '/';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const app = $('.app');
  if (!app) return;
  const page = $('.scroll', app) || $('.scrn', app) || app;
  const store = {
    get(k, box = localStorage) { try { return JSON.parse(box.getItem(k)); } catch { return null; } },
    set(k, v, box = localStorage) { try { box.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
  };
  const readJSON = (sel, r = document) => { const e = $(sel, r); try { return e ? JSON.parse(e.textContent) : null; } catch { return null; } };
  const plural = (n) => n + (n === 1 ? ' item' : ' items');
  const money = (cents) => (app.dataset.money || '$0.00').replace('0.00', (cents / 100).toFixed(2));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------- small message at the bottom ---------- */
  let toastTimer;
  const say = (text, bad) => {
    $('.tst', app)?.remove();
    const t = $('#k-tpl-toast').content.firstElementChild.cloneNode(true);
    t.append(text);
    t.classList.toggle('bad', !!bad);
    if (bad) $('.ic', t).textContent = '\ue4f6';
    app.append(t);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.remove(), bad ? 4200 : 2400);
  };

  /* ---------- scroll: down hides all, up shows search only, very top shows location and logo ---------- */
  let lastY = Math.max(0, scrollY);
  const paintScroll = () => {
    const y = Math.max(0, scrollY), d = y - lastY;
    if (y < 6) page.classList.remove('min');
    else if (Math.abs(d) >= 6) page.classList.toggle('min', d > 0);
    if (Math.abs(d) >= 6 || y < 6) lastY = y;
    page.classList.toggle('stuck', y > 128);
  };
  addEventListener('scroll', paintScroll, { passive: true });
  if (scrollY > 128) page.classList.add('stuck', 'min');

  /* ---------- turning words in the search bar ---------- */
  const words = (app.dataset.hints || '').split('|').map((s) => s.trim()).filter(Boolean);
  let wordNo = 0;
  if (words.length > 1) setInterval(() => {
    if (calm() || document.hidden) return;
    const all = $$('.sbar .hint em', app);
    if (!all.length) return;
    all.forEach((e) => { e.className = 'out'; });
    setTimeout(() => {
      wordNo = (wordNo + 1) % words.length;
      all.forEach((e) => { e.textContent = 'Search for ' + words[wordNo] + '…'; e.className = 'in nt'; });
      setTimeout(() => all.forEach((e) => { e.className = ''; }), 40);
    }, 420);
  }, 2800);

  /* ---------- opening: groceries fly into the ball, the ball becomes the search button. Once per visit ---------- */
  const opening = () => {
    const box = $('.lch', app);
    if (!box || !app.classList.contains('lc-a')) { box?.remove(); return; }
    $('.lcb', box)?.style.setProperty('--dy', Math.round(innerHeight - 75 - innerHeight * 0.4) + 'px');
    let timers = [];
    const leave = () => {
      timers.forEach(clearTimeout);
      app.classList.replace('lc-a', 'lc-b');
      app.classList.add('entr');
      timers = [
        setTimeout(() => { app.classList.remove('lc-b'); box.remove(); }, 680),
        setTimeout(() => app.classList.remove('entr'), 1320),
      ];
    };
    timers = [setTimeout(leave, 1500)];
    box.addEventListener('click', () => { if (app.classList.contains('lc-a')) leave(); });
  };

  /* ---------- fly to the cart ---------- */
  const cartPoint = () => {
    const box = app.getBoundingClientRect(), H = innerHeight;
    if (document.body.dataset.template === 'cart') return [box.left + 64, H - 134];
    if ($('.stb', app)) return [box.left + box.width * 0.78, H - 134];
    return [box.left + box.width * 0.7, H - 58];
  };
  let flyNo = 0;
  const fly = (from, picture, big) => {
    if (calm() || !from) return;
    const b = from.getBoundingClientRect();
    if (!b.width) return;
    const x = b.left + b.width / 2, y = b.top + b.height / 2, to = cartPoint();
    const el = document.createElement('div'), ball = document.createElement('span');
    el.className = 'fly ' + (flyNo++ % 2 ? 'flyB' : 'flyA');
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = `left:${x}px;top:${y}px;--dx:${to[0] - x}px;--dy:${to[1] - y}px;--s0:${big ? 2.6 : 1}`;
    const pic = (picture || from).cloneNode(true);
    pic.removeAttribute('id');
    [...pic.childNodes].forEach((n) => { if (n.nodeType === 3 || n.nodeName === 'BR') n.remove(); });
    pic.style.width = '24px'; pic.style.height = '29px'; pic.style.aspectRatio = 'auto'; pic.style.animation = 'none';
    ball.append(pic); el.append(ball); app.append(el);
    setTimeout(() => el.remove(), 640);
  };
  const pour = (rows) => rows.slice(0, 6).forEach((r, i) => setTimeout(() => fly(r, r), i * 80));

  /* ---------- cart ---------- */
  const start = readJSON('[data-k-cart]') || { count: 0, total: 0, q: {} };
  const have = { ...start.q };      // what Shopify has, by variant id
  const want = { ...start.q };      // what the shopper asked for
  let count = start.count;
  const LIVE = () => [...new Set($$('[data-k-live]').map((e) => e.dataset.kLive))];

  const paintCards = () => {
    $$('.pc[data-variant] .ad2', app).forEach((a) => {
      const n = want[a.closest('.pc').dataset.variant] || 0, box = $('.n', a), old = +box.textContent;
      a.classList.toggle('q', n > 0);
      if (n) {
        if (old !== n && a.dataset.on) { a.classList.remove('nqA', 'nqB'); a.classList.add(n % 2 ? 'nqA' : 'nqB'); }
        box.textContent = n; a.dataset.on = '1';
      } else { box.textContent = 1; a.classList.remove('nqA', 'nqB'); delete a.dataset.on; }
    });
  };
  const paintCount = (n, move) => {
    count = n;
    $$('[data-k-count]', app).forEach((e) => { e.textContent = n; e.classList.toggle('show', n > 0); });
    app.classList.toggle('has-cart', n > 0);
    $('.dk2 .ca', app)?.classList.toggle('off0', !n);
    if (!move) return;
    app.classList.toggle('bmA', n % 2 === 1); app.classList.toggle('bmB', n % 2 === 0);
    const d = $('.dk2', app);
    d?.classList.toggle('bmpA', n % 2 === 1); d?.classList.toggle('bmpB', n % 2 === 0);
  };
  const wantCount = () => Object.values(want).reduce((a, b) => a + b, 0);

  /* Shopify sends back fresh HTML for each live section. Only the parts marked data-k-part are changed, so motion never restarts. */
  const paintSections = (sections) => {
    if (!sections) return;
    let fresh = null;
    Object.entries(sections).forEach(([id, html]) => {
      if (!html) return;
      const doc = new DOMParser().parseFromString(html, 'text/html');
      $$('[data-k-part]', doc).forEach((n) => {
        const o = $(`[data-k-live="${id}"] [data-k-part="${n.dataset.kPart}"]`);
        if (o && o.innerHTML !== n.innerHTML) o.innerHTML = n.innerHTML;
        if (o && o.hidden !== n.hidden) o.hidden = n.hidden;
      });
      fresh = readJSON('[data-k-cart]', doc) || fresh;
    });
    if (!fresh) return;
    Object.keys(have).forEach((k) => delete have[k]);
    Object.assign(have, fresh.q);
    if (!busy.size) { Object.keys(want).forEach((k) => delete want[k]); Object.assign(want, fresh.q); }
    paintCards();
    paintCount(busy.size ? wantCount() : fresh.count);
    const oldEmpty = document.body.dataset.template === 'cart' && !!$('[data-k-lines]') !== fresh.count > 0;
    if (oldEmpty) location.reload();
  };
  const send = async (path, body) => {
    const ids = LIVE();
    const res = await fetch(root + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...body, sections: ids, sections_url: location.pathname }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.description || data.message || 'This item could not be added. Please try again.');
    return data;
  };

  const busy = new Set();
  let chain = Promise.resolve();
  const timers = {};
  const flush = (id) => {
    chain = chain.then(async () => {
      const w = want[id] || 0, h = have[id] || 0;
      if (w === h) { busy.delete(id); return; }
      try {
        const data = w > h
          ? await send('cart/add.js', { items: [{ id: +id, quantity: w - h }] })
          : await send('cart/change.js', { id: String(id), quantity: w });
        have[id] = w;
        if ((want[id] || 0) === w) busy.delete(id);
        paintSections(data.sections);
        document.dispatchEvent(new CustomEvent('karthika:cart', { detail: { variant: +id, quantity: w } }));
      } catch (e) {
        busy.delete(id);
        want[id] = have[id] || 0; if (!want[id]) delete want[id];
        paintCards(); paintCount(wantCount());
        say(e.message, true);
      }
    });
    return chain;
  };
  const change = (id, d) => {
    const n = Math.max(0, (want[id] || 0) + d);
    if (n) want[id] = n; else delete want[id];
    busy.add(String(id));
    paintCards(); paintCount(wantCount(), true);
    clearTimeout(timers[id]);
    timers[id] = setTimeout(() => flush(String(id)), 260);
  };
  const addMany = async (list) => {
    const data = await send('cart/add.js', { items: list.map((x) => ({ id: +x.id, quantity: x.n || 1, ...(x.properties ? { properties: x.properties } : {}) })) });
    list.forEach((x) => { have[x.id] = (have[x.id] || 0) + (x.n || 1); want[x.id] = (want[x.id] || 0) + (x.n || 1); });
    paintCards(); paintCount(wantCount(), true);
    paintSections(data.sections);
    document.dispatchEvent(new CustomEvent('karthika:cart', { detail: { items: list } }));
  };

  /* ---------- wishlist. If the store already has a wishlist, replace only these three functions ---------- */
  const wish = {
    all: () => store.get('karthika_wishlist') || [],
    has: (h) => wish.all().includes(h),
    toggle(h) { const l = wish.all(), i = l.indexOf(h); if (i < 0) l.unshift(h); else l.splice(i, 1); store.set('karthika_wishlist', l.slice(0, 100)); return i < 0; },
  };
  const paintWish = (r = app) => {
    const all = wish.all();
    $$('[data-k-heart]', r).forEach((b) => b.setAttribute('aria-pressed', all.includes(b.dataset.kHeart) ? 'true' : 'false'));
    $$('[data-k-wish-count]', app).forEach((e) => { e.textContent = all.length; e.classList.toggle('show', all.length > 0); });
  };
  const wishPage = async () => {
    const grid = $('[data-k-wish-grid]');
    if (!grid) return;
    const all = wish.all(), none = $('[data-k-wish-none]'), some = $('[data-k-wish-some]');
    const cards = (await Promise.all(all.map((h) => fetch(`${root}products/${encodeURIComponent(h)}?section_id=karthika-one-card`).then((r) => (r.ok ? r.text() : '')).catch(() => ''))))
      .map((t) => $('.pc', new DOMParser().parseFromString(t, 'text/html'))).filter(Boolean);
    grid.replaceChildren(...cards);
    if (none) none.hidden = cards.length > 0;
    if (some) some.hidden = !cards.length;
    paintWish(); paintCards();
  };

  /* ---------- a list to tick: dish box, paste a list, recipe, festival box ---------- */
  const tally = (box) => {
    const rows = $$('.it[data-variant]:not([aria-disabled="true"])', box), on = rows.filter((r) => r.getAttribute('aria-checked') === 'true');
    const sum = on.reduce((a, r) => a + +r.dataset.price, 0);
    $$('[data-k-sum]', box).forEach((e) => { e.textContent = money(sum); });
    $$('[data-k-picked]', box).forEach((e) => { e.textContent = on.length + ' selected'; });
    $$('[data-k-num]', box).forEach((e) => { e.textContent = on.length; });
    $$('[data-k-items]', box).forEach((e) => { e.textContent = plural(on.length); });
    $$('[data-k-meter]', box).forEach((e) => { e.style.width = (rows.length ? on.length / rows.length * 100 : 0) + '%'; });
    $('.sal', box)?.setAttribute('aria-checked', on.length === rows.length && rows.length ? 'true' : 'false');
    const b = $('[data-k-add-list]', box);
    if (b) { b.disabled = !on.length; if (b.dataset.kAddList === 'dish') b.textContent = on.length === rows.length ? 'Add all to cart' : 'Add ' + on.length + ' to cart'; }
  };
  const addList = async (btn) => {
    const box = btn.closest('[data-k-list]'), rows = $$('.it[data-variant][aria-checked="true"]:not([aria-disabled="true"])', box);
    if (!rows.length || btn.dataset.busy) return;
    btn.dataset.busy = '1';
    pour(rows.map((r) => $('.slot', r)));
    try {
      await Promise.all([addMany(rows.map((r) => ({ id: r.dataset.variant }))), wait(calm() ? 0 : 620 + Math.min(rows.length, 6) * 60)]);
      location.href = root + 'cart';
    } catch (e) { say(e.message, true); }
    delete btn.dataset.busy;
  };

  /* ---------- "What are you cooking?" ----------
     1. If data-dish-url is set on .askb, the dish (and photo) is sent there. It must answer
        {title, groups:[{title, items:[{variant, title, size, price, available, image}]}]}  (price in cents)
     2. If not, the dishes saved in Shopify are used (JSON in [data-k-dishes]).
     3. If no dish fits, the store search is used. */
  let run = 0;
  const closeDish = () => { run++; $('.tst', app)?.remove(); $('.ais', app)?.remove(); document.documentElement.style.overflow = ''; };
  const dishRow = (p) => {
    const b = $('#k-tpl-row').content.firstElementChild.cloneNode(true);
    b.dataset.variant = p.variant; b.dataset.price = p.price;
    b.setAttribute('aria-checked', p.available ? 'true' : 'false');
    if (!p.available) b.setAttribute('aria-disabled', 'true');
    if (p.image) { const i = new Image(68, 84); i.src = p.image; i.alt = ''; $('.slot', b).replaceChildren(i); }
    $('.nn', b).firstChild.textContent = p.title;
    $('.nn small', b).textContent = [p.size, p.available ? 'in stock' : 'sold out'].filter(Boolean).join(', ');
    $('.pc1', b).textContent = money(p.price);
    return b;
  };
  /* one product of this store for one word, such as "turmeric". Every word must be in the name, type or tags */
  const asRow = (p) => { const v = p.variants.find((x) => x.available) || p.variants[0]; return { variant: v.id, url: p.url, title: p.title, size: v.title === 'Default Title' ? '' : v.title, price: v.price, available: v.available, image: p.featured_image ? p.featured_image + (p.featured_image.includes('?') ? '&' : '?') + 'width=120' : '' }; };
  const lookUp = async (term) => {
    const parts = term.toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean).map((w) => (w.length > 3 ? w.replace(/(oes|s)$/, '') : w));
    if (!parts.length) return null;
    try {
      const r = await fetch(`${root}search/suggest.json?q=${encodeURIComponent(term)}&resources[type]=product&resources[limit]=6&resources[options][fields]=title,product_type,tag`);
      const list = r.ok ? (await r.json()).resources.results.products : [];
      const fits = list.filter((p) => { const t = [p.title, p.type, ...(p.tags || [])].join(' ').toLowerCase(); return parts.every((w) => t.includes(w)); });
      const hit = fits.find((p) => p.available) || fits[0];
      const f = hit && await fetch(`${root}products/${hit.handle}.js`);
      return f && f.ok ? asRow(await f.json()) : null;
    } catch { return null; }
  };
  const findDish = async (text, photo, form) => {
    const url = form.dataset.dishUrl;
    if (url) {
      const f = new FormData(); f.append('dish', text); if (photo) f.append('photo', photo);
      const r = await fetch(url, { method: 'POST', body: f });
      if (!r.ok) throw new Error('dish');
      return r.json();
    }
    const say1 = text.toLowerCase(), terms = (readJSON('[data-k-dish-terms]') || []).find((x) => x.words.some((w) => say1.includes(w)));
    const saved = (readJSON('[data-k-dishes]') || []).some((x) => x.words.some((w) => w && say1.includes(w.toLowerCase())));
    if (terms && !saved) {
      const items = (await Promise.all(terms.terms.map(lookUp))).filter(Boolean).filter((p, n, l) => l.findIndex((x) => x.variant === p.variant) === n);
      if (items.length) return { title: text, groups: [{ title: 'Found in this store', items }] };
    }
    const low = text.toLowerCase(), d = (readJSON('[data-k-dishes]') || []).find((x) => x.words.some((w) => w && low.includes(w.toLowerCase())));
    if (d) return { title: text, groups: d.groups };
    const q = low.replace(/\bfor \d+\b/g, '').replace(/[^\p{L}\p{M}\p{N} ]/gu, ' ').trim();
    if (!q) return { title: text, groups: [] };
    const r = await fetch(`${root}search/suggest.json?q=${encodeURIComponent(q)}&resources[type]=product&resources[limit]=10`);
    const list = r.ok ? (await r.json()).resources.results.products : [];
    const full = await Promise.all(list.map((p) => fetch(`${root}products/${p.handle}.js`).then((x) => (x.ok ? x.json() : null)).catch(() => null)));
    const items = full.filter(Boolean).map(asRow);
    return { title: text, groups: items.length ? [{ title: 'Found in this store', items }] : [] };
  };
  const cook = async (text, photo, form) => {
    text = text.trim();
    if (!text) return;
    if (photo && !form.dataset.dishUrl) { say('Type the name of the dish to get its items'); $('input[type=text]', form)?.focus(); return; }
    closeDish();
    const me = ++run, box = $('#k-tpl-dish').content.firstElementChild.cloneNode(true);
    $$('[data-k-title]', box).forEach((e) => { e.textContent = text; });
    if (photo) { const i = $('[data-k-photo]', box); i.src = URL.createObjectURL(photo); i.hidden = false; }
    app.append(box); document.documentElement.style.overflow = 'hidden';
    paintCount(count);
    $('.gb', box).focus({ preventScroll: true });
    const step = calm() ? 150 : 750, dots = $$('.sts p', box);
    dots.forEach((p, i) => setTimeout(() => p.classList.add('dn'), step * (i + 1)));
    const show = (n) => $$('[data-k-view]', box).forEach((v) => { v.hidden = v.dataset.kView !== n; });
    let out = null;
    try { [out] = await Promise.all([findDish(text, photo, form), wait(step * 3 + 350)]); } catch { await wait(step * 3); }
    if (me !== run) return;
    const groups = (out && out.groups || []).filter((g) => g.items.length);
    if (!groups.length) return show('none');
    $('.lst', box).replaceChildren(...groups.map((g) => {
      const w = document.createElement('div'), h = document.createElement('h3'), b = document.createElement('div');
      h.textContent = g.title; b.className = 'grp gl'; b.append(...g.items.map(dishRow)); w.append(h, b); return w;
    }));
    $('[data-k-found]', box).textContent = plural(groups.reduce((a, g) => a + g.items.length, 0)) + ' found in this store';
    show('list'); tally(box);
  };

  /* ---------- paste a list: one item in each line, each line is looked up in this store ---------- */
  const findList = async (form) => {
    const btn = $('[type=submit]', form), lines = [...new Set($('textarea', form).value.split(/\n|,/).map((s) => s.trim()).filter(Boolean))].slice(0, 30);
    if (!lines.length) { $('textarea', form).focus(); return; }
    if (btn.dataset.busy) return;
    btn.dataset.busy = '1'; form.setAttribute('aria-busy', 'true');
    const found = [];
    for (let i = 0; i < lines.length; i += 5) found.push(...await Promise.all(lines.slice(i, i + 5).map(lookUp)));
    delete btn.dataset.busy; form.removeAttribute('aria-busy');
    const box = $('#k-tpl-list-found').content.cloneNode(true).firstElementChild, grp = $('.grp', box), yes = [], no = [], gone = [];
    found.forEach((p, i) => { if (!p) no.push(lines[i]); else if (!p.available) gone.push(p); else if (!yes.some((x) => x.variant === p.variant)) yes.push(p); });
    const line = (title, note, href, word) => {
      const r = $('#k-tpl-list-miss').content.firstElementChild.cloneNode(true);
      $('.nn', r).firstChild.textContent = title; $('.nn small', r).textContent = note; $('a', r).href = href; $('a', r).textContent = word;
      return r;
    };
    grp.append(...yes.map(dishRow),
      ...gone.map((p) => { const r = line(p.title, 'Sold out', p.url, 'Tell me'); if (p.image) { const i = new Image(68, 84); i.src = p.image; i.alt = ''; $('.slot', r).replaceChildren(i); } return r; }),
      ...no.map((t) => line(t, 'Not found', `${root}search?type=product&q=${encodeURIComponent(t)}`, 'Search')));
    $('[data-k-found]', box).textContent = [yes.length + ' found', gone.length && gone.length + ' sold out', no.length && no.length + ' not found'].filter(Boolean).join(', ');
    if (!yes.length) $('.stb', box).remove();
    const write = $('[data-k-write]');
    write.hidden = true; write.after(box); tally(box); scrollTo(0, 0);
    $$('[data-k-rewrite]', box).forEach((b) => b.addEventListener('click', () => { box.remove(); write.hidden = false; $('textarea', write).focus(); }));
    $('[data-k-rewrite]', box).focus({ preventScroll: true });
  };

  /* ---------- search while typing ---------- */
  let typeTimer, typeNo = 0;
  const typed = (input) => {
    clearTimeout(typeTimer);
    const q = input.value.trim(), out = $('[data-k-typed]'), idle = $('[data-k-idle]'), x = $('.bx1 .xx');
    if (x) x.hidden = !q;
    if (!out) return;
    if (!q) { typeNo++; out.replaceChildren(); if (idle) idle.hidden = false; return; }
    typeTimer = setTimeout(async () => {
      const me = ++typeNo;
      const r = await fetch(`${root}search/suggest?q=${encodeURIComponent(q)}&resources[type]=product,query&resources[limit]=6&section_id=karthika-typing`).catch(() => null);
      if (!r || !r.ok || me !== typeNo) return;
      const doc = new DOMParser().parseFromString(await r.text(), 'text/html');
      out.replaceChildren(...($('[data-k-result]', doc)?.childNodes || []));
      if (idle) idle.hidden = true;
      paintCards(); paintWish();
    }, 220);
  };

  /* ---------- loading screen: only when the next page is slow ---------- */
  let loadTimer;
  const loading = (href) => {
    const path = new URL(href, location.href).pathname;
    const kind = /\/products\//.test(path) ? 'product' : /\/collections(\/|$)/.test(path) ? 'list' : '';
    const t = kind && $('#k-tpl-load-' + kind);
    if (!t) return;
    clearTimeout(loadTimer);
    loadTimer = setTimeout(() => {
      const d = document.createElement('div');
      d.className = 'k-load'; d.setAttribute('aria-hidden', 'true'); d.append(t.content.cloneNode(true)); app.append(d);
    }, 260);
  };
  addEventListener('pageshow', () => { clearTimeout(loadTimer); $$('.k-load', app).forEach((e) => e.remove()); });

  /* ---------- one listener for every tap ---------- */
  document.addEventListener('click', async (e) => {
    const t = e.target;
    const plus = t.closest('.pc[data-variant] .pl'), less = t.closest('.pc[data-variant] .mi');
    if (plus || less) {
      e.preventDefault();
      const c = t.closest('.pc'), pic = $('.wl .slot', c);
      if (plus) {
        fly(plus, pic);
        if (!calm()) { c.classList.remove('hop'); void c.offsetWidth; c.classList.add('hop'); }
      }
      return change(c.dataset.variant, plus ? 1 : -1);
    }
    const heart = t.closest('[data-k-heart]');
    if (heart) { e.preventDefault(); wish.toggle(heart.dataset.kHeart); paintWish(); if (heart.closest('[data-k-wish-grid]')) wishPage(); return; }

    const row = t.closest('.it[data-variant]');
    if (row) {
      if (row.getAttribute('aria-disabled') === 'true') return;
      row.setAttribute('aria-checked', row.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
      return tally(row.closest('[data-k-list]'));
    }
    const all = t.closest('.sal');
    if (all) {
      const box = all.closest('[data-k-list]'), on = all.getAttribute('aria-checked') !== 'true';
      $$('.it[data-variant]:not([aria-disabled="true"])', box).forEach((r) => r.setAttribute('aria-checked', on ? 'true' : 'false'));
      return tally(box);
    }
    const addL = t.closest('[data-k-add-list]');
    if (addL) { e.preventDefault(); return addList(addL); }
    const set = t.closest('[data-k-add-set]');
    if (set) {
      e.preventDefault();
      pour($$('.tgx .slot', set.closest('.tgr')));
      try { await addMany(set.dataset.kAddSet.split(',').filter(Boolean).map((id) => ({ id }))); } catch (x) { say(x.message, true); }
      return;
    }
    if (t.closest('[data-k-dish-close]')) return closeDish();
    const dish = t.closest('[data-k-dish]');
    if (dish) { e.preventDefault(); return cook(dish.dataset.kDish, null, $('.askb') || dish); }

    /* cart page */
    const line = t.closest('.ci0[data-line]');
    if (line && t.closest('button')) {
      const n = $('.sq b', line), now = +n.textContent, next = t.closest('.rm') ? 0 : now + (t.closest('[data-k-more]') ? 1 : -1);
      if (next > now) fly(t.closest('button'), $('.slot', line));
      if (next < 1) line.classList.add('gone'); else n.textContent = next;
      clearTimeout(timers[line.dataset.line]);
      timers[line.dataset.line] = setTimeout(() => {
        chain = chain.then(async () => {
          try { const d = await send('cart/change.js', { id: line.dataset.line, quantity: next }); paintSections(d.sections); }
          catch (x) { line.classList.remove('gone'); n.textContent = now; say(x.message, true); }
        });
      }, next ? 260 : calm() ? 0 : 300);
      return;
    }

    /* product page: quantity */
    const step = t.closest('[data-k-step]');
    if (step) {
      const f = step.closest('[data-k-product]'), i = $('input[name=quantity]', f);
      i.value = Math.max(1, +i.value + +step.dataset.kStep);
      return paintBuy(f);
    }
    if (t.closest('[data-k-share]')) {
      e.preventDefault();
      const d = { title: document.title, url: location.href };
      if (navigator.share) navigator.share(d).catch(() => {}); else navigator.clipboard?.writeText(d.url).then(() => say('Link copied'));
      return;
    }
    if (t.closest('[data-k-clear]')) { e.preventDefault(); const i = $('.bx1 input[type=search]'); i.value = ''; typed(i); i.focus(); return; }

    /* filter and sort */
    if (t.closest('[data-k-sheet-close]')) { const s = t.closest('.k-sheet'); s.hidden = true; document.documentElement.style.overflow = ''; return; }
    const opener = t.closest('[data-k-sheet]');
    if (opener) { const s = opener.dataset.kSheet ? document.getElementById(opener.dataset.kSheet) : $('.k-sheet:not([id])'); if (s) { e.preventDefault(); app.append(s); s.hidden = false; document.documentElement.style.overflow = 'hidden'; $('button', s).focus({ preventScroll: true }); } return; }
    /* load more: the next page is added under the products */
    const next = t.closest('[data-k-more-link]');
    if (next) {
      e.preventDefault();
      if (next.dataset.busy) return;
      next.dataset.busy = '1';
      try {
        const doc = new DOMParser().parseFromString(await (await fetch(next.href)).text(), 'text/html');
        $('[data-k-grid]').append(...$('[data-k-grid]', doc).children);
        const more = $('[data-k-more-link]', doc);
        if (more) next.replaceWith(more); else next.remove();
        paintCards(); paintWish();
      } catch { location.href = next.href; }
      return;
    }
    /* product photo, large */
    if (t.closest('[data-k-over-close]')) { t.closest('.k-over').remove(); document.documentElement.style.overflow = ''; return; }
    const zoom = t.closest('[data-k-zoom]');
    if (zoom) {
      e.preventDefault();
      const o = $('#k-tpl-zoom').content.firstElementChild.cloneNode(true), ths = $$('.ths0 [data-k-photo-no]'), big = $('.zbx .slot', o);
      const show = (i) => { const im = new Image(); im.alt = ''; im.src = ths.length ? ths[i].dataset.src.replace(/width=\d+/, 'width=1600') : zoom.href; big.replaceChildren(im); $('.zc', o).textContent = ths.length ? i + 1 + ' of ' + ths.length : ''; [...$('.ths0', o).children].forEach((x, n) => x.classList.toggle('on', n === i)); };
      ths.forEach((x, i) => { const c = x.cloneNode(true); c.removeAttribute('data-k-photo-no'); c.addEventListener('click', (v) => { v.stopPropagation(); show(i); }); $('.ths0', o).append(c); });
      show(Math.max(0, ths.findIndex((x) => x.classList.contains('on'))));
      app.append(o); document.documentElement.style.overflow = 'hidden'; $('button', o).focus({ preventScroll: true });
      return;
    }

    /* thumbnails on the product page */
    const th = t.closest('[data-k-photo-no]');
    if (th) {
      const big = $('.gal [data-k-big]'), src = th.dataset.src;
      $$('.ths0 > *').forEach((x) => x.classList.toggle('on', x === th));
      const im = big && $('img', big); if (im && src) { im.removeAttribute('srcset'); im.src = src; }
      return;
    }
    /* categories page: left bar */
    const cat = t.closest('[data-k-cat]');
    if (cat) {
      e.preventDefault();
      $$('[data-k-cat]').forEach((b) => { b.classList.toggle('on', b === cat); b.setAttribute('aria-pressed', b === cat ? 'true' : 'false'); });
      $$('[data-k-cat-panel]').forEach((p) => { p.hidden = p.dataset.kCatPanel !== cat.dataset.kCat; });
      $('.cxr')?.scrollTo(0, 0);
      return;
    }

    const a = t.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    if (a.matches('[data-k-back]') && document.referrer.startsWith(location.origin) && history.length > 1) { e.preventDefault(); return history.back(); }
    if (a.matches('.dk2 a') && a.pathname === location.pathname && !a.hash) { e.preventDefault(); return scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); }
    if (a.matches('.mid, .dk2 [data-k-tab=search]')) store.set('karthika-cir', 1, sessionStorage);
    if (a.origin === location.origin && !a.hash) loading(a.href);
  });

  /* ---------- product page button ---------- */
  const paintBuy = (f) => {
    const n = +$('input[name=quantity]', f).value, b = $('[data-k-buy]', f), l = $('.qt b', f);
    if (l) l.textContent = n;
    if (b && b.dataset.price) { b.classList.remove('did'); b.firstChild.textContent = 'Add to cart, ' + money(+b.dataset.price * n); }
  };
  document.addEventListener('submit', async (e) => {
    const f = e.target;
    if (f.matches('.askb')) {
      e.preventDefault();
      const i = $('input[type=text]', f);
      return cook(i.value || i.placeholder, null, f);
    }
    if (f.matches('[data-k-list-form]')) { e.preventDefault(); return findList(f); }
    if (!f.matches('[data-k-product]')) return;
    const b = $('[data-k-buy]', f);
    e.preventDefault();
    if (b.dataset.busy) return;
    b.dataset.busy = '1';
    const n = +$('input[name=quantity]', f).value, id = $('[name=id]', f).value, plan = $('[name=selling_plan]', f)?.value;
    fly($('.gal .slot'), $('.gal .slot'), 1);
    try {
      const props = {}; new FormData(f).forEach((v, k) => { const m = k.match(/^properties\[(.+)\]$/); if (m && v) props[m[1]] = v; });
      if (plan) { const d = await send('cart/add.js', { items: [{ id: +id, quantity: n, selling_plan: +plan, properties: props }] }); paintSections(d.sections); }
      else await addMany([{ id, n, ...(Object.keys(props).length ? { properties: props } : {}) }]);
      b.classList.add('did'); b.firstChild.textContent = 'Added';
      setTimeout(() => { $('input[name=quantity]', f).value = 1; paintBuy(f); }, 1300);
    } catch (x) { say(x.message, true); }
    delete b.dataset.busy;
  });
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.matches('.askb input[type=file]')) { const f = t.files[0], form = t.closest('.askb'); if (f) cook($('input[type=text]', form).value || 'Your dish photo', f, form); t.value = ''; }
    if (t.matches('[data-k-product] [data-k-option]')) variant(t.closest('form'));
    if (t.matches('[data-k-attr]')) saveCart();
    if (t.matches('[data-k-sort]')) { const u = new URL(location.href); u.searchParams.set('sort_by', t.value); u.searchParams.delete('page'); location.href = u; }
  });
  document.addEventListener('input', (e) => { if (e.target.matches('.bx1 input[type=search]')) typed(e.target); });
  document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; closeDish(); $('.k-over', app)?.remove(); $$('.k-sheet').forEach((s) => { s.hidden = true; }); document.documentElement.style.overflow = ''; });

  /* gift details and delivery wish are kept on the order as cart attributes */
  const saveCart = () => {
    const attributes = {};
    $$('[data-k-attr]').forEach((i) => { if (i.type !== 'radio' || i.checked) attributes[i.dataset.kAttr] = i.value; });
    if (attributes['Send as'] !== 'Gift') Object.keys(attributes).forEach((k) => { if (/^Gift/.test(k)) attributes[k] = ''; });
    return fetch(root + 'cart/update.js', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ attributes }), keepalive: true });
  };
  const variant = (f) => {
    const list = readJSON('[data-k-variants]', f) || [], pick = $$('[data-k-option]', f).filter((i) => i.type !== 'radio' || i.checked).map((i) => i.value);
    const v = list.find((x) => pick.every((o, i) => x.options[i] === o));
    if (!v) return;
    const u = new URL(location.href); u.searchParams.set('variant', v.id); location.replace(u);
  };

  /* ---------- banners: one step every 5 seconds until touched ---------- */
  const hero = (h) => {
    if (h.dataset.on) return; h.dataset.on = '1';
    const dots = $$('i', h.parentNode.querySelector('.dots') || document.createElement('p'));
    const gap = () => (h.children[1] ? h.children[1].offsetLeft - h.children[0].offsetLeft : 1);
    const tilt = () => {
      const x = h.scrollLeft / gap();
      [...h.children].forEach((c, i) => c.style.setProperty('--d', calm() ? 0 : Math.max(-1, Math.min(1, i - x)).toFixed(3)));
      const end = h.scrollLeft + h.clientWidth > h.scrollWidth - 6, n = end ? dots.length - 1 : Math.round(x);
      dots.forEach((d, i) => d.classList.toggle('on', i === n));
    };
    let stop = false;
    ['pointerdown', 'focusin'].forEach((k) => h.addEventListener(k, () => { stop = true; }, { passive: true }));
    h.addEventListener('scroll', tilt, { passive: true });
    tilt();
    setInterval(() => {
      if (stop || calm() || document.hidden) return;
      h.scrollTo({ left: h.scrollLeft + h.clientWidth > h.scrollWidth - 6 ? 0 : h.scrollLeft + gap(), behavior: 'smooth' });
    }, 5000);
  };

  /* ---------- start ---------- */
  const boot = (r = app) => {
    $$('.rl.hero', r).forEach(hero);
    $$('[data-k-list]', r).forEach(tally);
    $$('[data-k-product]', r).forEach(paintBuy);
    paintCards(); paintWish(); paintCount(count);
  };
  opening(); boot(); wishPage();
  { const r = $('[data-k-related]'); if (r) fetch(r.dataset.kRelated).then((x) => (x.ok ? x.text() : '')).then((h) => { const n = $('section', new DOMParser().parseFromString(h, 'text/html')); if (n) { r.replaceChildren(n); boot(r); } }).catch(() => {}); }
  if (store.get('karthika-cir', sessionStorage)) {
    sessionStorage.removeItem('karthika-cir');
    if (document.body.dataset.template === 'search' && !calm()) { app.classList.add('cirb'); setTimeout(() => app.classList.remove('cirb'), 600); }
  }
  { const i = $('.bx1 input[type=search][data-k-focus]'); if (i && !i.value) i.focus({ preventScroll: true }); }
  document.addEventListener('shopify:section:load', (e) => boot(e.target));

  window.Karthika = { change, addMany, fly, pour, say, cook, wish, refresh: () => { paintCards(); paintWish(); } };
})();

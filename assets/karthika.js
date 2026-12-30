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
  const yieldTask = () => (globalThis.scheduler?.yield ? scheduler.yield() : new Promise((r) => setTimeout(r, 0)));

  /* ---------- shared scheduler: pauses when hidden, scrolling or touching ---------- */
  let isTouching = false, isScrolling = false, scrollIdleTimer;
  addEventListener('pointerdown', () => { isTouching = true; }, { passive: true });
  ['pointerup', 'pointercancel'].forEach((ev) => addEventListener(ev, () => { isTouching = false; }, { passive: true }));
  const schedJobs = [];
  const sched = {
    add(fn, ms) { const j = { fn, ms, last: performance.now(), alive: () => true }; schedJobs.push(j); return j; },
    addWhile(fn, ms, alive) { const j = { fn, ms, last: performance.now(), alive }; schedJobs.push(j); return j; },
  };
  let schedTick;
  const runSched = () => {
    const now = performance.now();
    if (!document.hidden && !isTouching && !isScrolling) {
      for (let i = schedJobs.length - 1; i >= 0; i--) {
        const j = schedJobs[i];
        if (!j.alive()) { schedJobs.splice(i, 1); continue; }
        if (now - j.last >= j.ms) { j.last = now; try { j.fn(); } catch {} }
      }
    }
    schedTick = setTimeout(runSched, 250);
  };
  runSched();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { clearTimeout(schedTick); runSched(); }
  });

  /* ---------- no internet: every request that fails says so in clear words ---------- */
  const OFF = 'No internet connection. Check it and try again.';
  let lost = false;
  const ask = (url, o) => fetch(url, o).catch(() => { lost = true; throw new Error(OFF); });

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
  /* the cart bar gets small on the way down and large on the way up, or when it is tapped */
  let barOpen = false;
  const paintBar = (down) => {
    const c = $('.dk2 .ca', app);
    if (!c) return;
    const small = !!down && !barOpen && !c.classList.contains('off0'), t = $('.tx b', c), o = $('.cao', c);
    if (small) c.style.setProperty('--sw', Math.round(58 + (t ? t.textContent.trim().length : 5) * 8.7) + 'px');
    c.classList.toggle('sm', small);
    if (o) o.hidden = !small;
  };
  /* back to top: only on the way up on a long page */
  const showTop = (on) => $('.upb', app)?.classList.toggle('on', !!on);
  let lastY = Math.max(0, scrollY);
  let cachedH = innerHeight, cachedAppLeft = 0, cachedAppWidth = 0;
  const cacheBox = () => {
    cachedH = innerHeight;
    const r = app.getBoundingClientRect();
    cachedAppLeft = r.left; cachedAppWidth = r.width;
  };
  cacheBox();
  addEventListener('resize', cacheBox, { passive: true });
  const paintScroll = () => {
    isScrolling = true; clearTimeout(scrollIdleTimer);
    scrollIdleTimer = setTimeout(() => { isScrolling = false; }, 160);
    const y = Math.max(0, scrollY), d = y - lastY;
    if (y < 6) page.classList.remove('min');
    else if (Math.abs(d) >= 6) page.classList.toggle('min', d > 0);
    if (Math.abs(d) >= 6 || y < 6) lastY = y;
    page.classList.toggle('stuck', y > 104);
    if (d >= 6) barOpen = false;
    if (Math.abs(d) >= 6 || y < 600) showTop(d < 0 && y > 1000);
    paintBar(page.classList.contains('min'));
  };
  addEventListener('scroll', paintScroll, { passive: true });
  $$('.cxl, .cxr', app).forEach((b) => b.addEventListener('scroll', () => {
    const y = Math.max(0, Math.min(b.scrollTop, b.scrollHeight - b.clientHeight)), d = y - (b.lastY || 0);
    if (Math.abs(d) < 6) return;
    b.lastY = y; if (d > 0) barOpen = false;
    paintBar(d > 0 && y > 6);
  }, { passive: true }));
  if (scrollY > 104) page.classList.add('stuck', 'min');

  /* ---------- turning words in the search bar ---------- */
  const words = (app.dataset.hints || '').split('|').map((s) => s.trim()).filter(Boolean);
  let wordNo = 0;
  if (words.length > 1) sched.add(() => {
    if (calm()) return;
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
    $('.lcb', box)?.style.setProperty('--dy', Math.round(innerHeight - 65 - innerHeight * 0.4) + 'px');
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

  /* ---------- fly to the cart (element.animate, transform + opacity only) ---------- */
  const cartPoint = () => {
    const H = cachedH || innerHeight, left = cachedAppLeft, w = cachedAppWidth || app.clientWidth;
    if (document.body.dataset.template === 'cart') return [left + 64, H - 134];
    if ($('.stb', app)) return [left + w * 0.78, H - 134];
    return [left + w * 0.7, H - 58];
  };
  let flyNo = 0;
  const fly = (from, picture, big) => {
    if (calm() || !from) return;
    const b = from.getBoundingClientRect();
    if (!b.width) return;
    const x = b.left + b.width / 2, y = b.top + b.height / 2, to = cartPoint();
    const dx = to[0] - x, dy = to[1] - y, s0 = big ? 2.6 : 1;
    const el = document.createElement('div'), ball = document.createElement('span');
    el.className = 'fly';
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = `position:fixed;left:${x}px;top:${y}px;pointer-events:none;z-index:45;will-change:transform,opacity;transform:translate(-50%,-50%) scale(${s0})`;
    const pic = (picture || from).cloneNode(true);
    pic.removeAttribute('id');
    [...pic.childNodes].forEach((n) => { if (n.nodeType === 3 || n.nodeName === 'BR') n.remove(); });
    pic.style.width = '20px'; pic.style.height = '25px'; pic.style.aspectRatio = 'auto'; pic.style.animation = 'none';
    ball.append(pic); el.append(ball); app.append(el);
    if (el.animate) {
      const anim = el.animate([
        { transform: `translate(-50%,-50%) scale(${s0})`, opacity: 1 },
        { transform: `translate(calc(-50% + ${dx * 0.5}px),calc(-50% + ${dy * 0.3 - 48}px)) scale(${Math.max(0.9, s0 * 0.7)})`, opacity: 1, offset: 0.45 },
        { transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(0.35)`, opacity: 0.15 },
      ], { duration: 560, easing: 'cubic-bezier(.22,.61,.36,1)', fill: 'forwards' });
      anim.onfinish = () => el.remove();
      anim.oncancel = () => el.remove();
    } else {
      setTimeout(() => el.remove(), 580);
    }
    flyNo++;
  };
  const pour = (rows) => rows.slice(0, 6).forEach((r, i) => setTimeout(() => fly(r, r), i * 80));

  /* ---------- cart ---------- */
  const start = readJSON('[data-k-cart]') || { count: 0, total: 0, q: {} };
  const have = { ...start.q };      // what Shopify has, by variant id
  const want = { ...start.q };      // what the shopper asked for
  let count = start.count, sum = start.total;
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
    if (move && n === 1) { barOpen = true; paintBar(false); }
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
      const way = $('[data-k-far]', doc), was = $(`[data-k-live="${id}"] [data-k-far]`);
      if (way && was) { was.className = way.className; was.style.cssText = way.style.cssText; }
      const bar = $('[data-k-free]', doc), old = $(`[data-k-live="${id}"] [data-k-free]`);
      if (bar && old) { old.className = bar.className; $('b', old).textContent = $('b', bar).textContent; $('.kx-fl', old).style.cssText = $('.kx-fl', bar).style.cssText; }
      fresh = readJSON('[data-k-cart]', doc) || fresh;
    });
    if (!fresh) return;
    sum = fresh.total;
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
    const res = await ask(root + path, {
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
    const cards = (await Promise.all(all.map((h) => ask(`${root}products/${encodeURIComponent(h)}?section_id=karthika-one-card`).then((r) => (r.ok ? r.text() : '')).catch(() => ''))))
      .map((t) => $('.pc', new DOMParser().parseFromString(t, 'text/html'))).filter(Boolean);
    if (lost && !cards.length) { lost = false; return say(OFF, true); }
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
    if (b) { b.disabled = !on.length; }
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
     karthika-cook.js has the recipes, the wheel and the recipe page. It is loaded with the wheel, or here when it is needed.
     findDish answers for dishes without a recipe:
     1. If data-dish-url is set on .askb, the dish (and photo) is sent there. It must answer
        {title, groups:[{title, items:[{variant, title, size, price, available, image}]}]}  (price in cents)
     2. If not, the dishes saved in Shopify are used (JSON in [data-k-dishes]).
     3. If no dish fits, the store search is used. */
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
      const r = await ask(`${root}search/suggest.json?q=${encodeURIComponent(term)}&resources[type]=product&resources[limit]=6&resources[options][fields]=title,product_type,tag`);
      const list = r.ok ? (await r.json()).resources.results.products : [];
      const fits = list.filter((p) => { const t = [p.title, p.type, ...(p.tags || [])].join(' ').toLowerCase(); return parts.every((w) => t.includes(w)); });
      /* a word in the name counts more than a tag ("fresh coconut" is not a tender coconut drink), then in stock, then the shortest name */
      const inName = (p) => parts.every((w) => p.title.toLowerCase().includes(w));
      const named = fits.filter(inName), pool = (named.length ? named : fits).sort((a, b) => (b.available - a.available) || (a.title.length - b.title.length)), hit = pool[0];
      const f = hit && await ask(`${root}products/${hit.handle}.js`);
      return f && f.ok ? asRow(await f.json()) : null;
    } catch { return null; }
  };
  /* "dal" fits "Dal curry" but not "kadala": a word has to start there */
  const says = (text, word) => { const w = word.trim().toLowerCase().normalize('NFC'); let i = w ? text.indexOf(w) : -1; while (i > 0 && /[\p{L}\p{M}]/u.test(text[i - 1])) i = text.indexOf(w, i + 1); return i >= 0; };
  const findDish = async (text, photo, form) => {
    const url = form.dataset.dishUrl;
    if (url) {
      const f = new FormData(); f.append('dish', text); if (photo) f.append('photo', photo);
      const r = await ask(url, { method: 'POST', body: f });
      if (!r.ok) throw new Error('dish');
      return r.json();
    }
    const low = text.toLowerCase().normalize('NFC');
    const d = (readJSON('[data-k-dishes]') || []).find((x) => x.words.some((w) => says(low, w)));
    if (d) return { title: text, groups: d.groups };
    const q = low.replace(/\bfor \d+\b/g, '').replace(/[^\p{L}\p{M}\p{N} ]/gu, ' ').trim();
    if (!q) return { title: text, groups: [] };
    const r = await ask(`${root}search/suggest.json?q=${encodeURIComponent(q)}&resources[type]=product&resources[limit]=10`);
    const list = r.ok ? (await r.json()).resources.results.products : [];
    const full = await Promise.all(list.map((p) => fetch(`${root}products/${p.handle}.js`).then((x) => (x.ok ? x.json() : null)).catch(() => null)));
    const items = full.filter(Boolean).map(asRow);
    return { title: text, groups: items.length ? [{ title: 'Found in this store', items }] : [] };
  };
  let cookFile;
  const kitchen = () => {
    const K = window.Karthika;
    if (K.kitchen) return Promise.resolve(K.kitchen);
    if (!cookFile) cookFile = new Promise((ok, no) => {
      const f = document.createElement('script');
      f.src = $('#k-cook').dataset.js; f.onload = () => ok(K.kitchen); f.onerror = () => { cookFile = null; no(new Error('Please try again')); };
      document.head.append(f);
    });
    return cookFile;
  };
  const cook = (text, photo, form) => {
    if (navigator.onLine === false) return say(OFF, true);
    return kitchen().then((k) => k.open(text, photo, form)).catch((e) => say(e.message, true));
  };
  const closeDish = () => { $('.tst', app)?.remove(); window.Karthika.kitchen?.close(); };

  /* ---------- paste a list: one item in each line, each line is looked up in this store ---------- */
  const findList = async (form) => {
    const btn = $('[type=submit]', form), lines = [...new Set($('textarea', form).value.split(/\n|,/).map((s) => s.trim()).filter(Boolean))].slice(0, 30);
    if (!lines.length) { $('textarea', form).focus(); return; }
    if (btn.dataset.busy) return;
    btn.dataset.busy = '1'; form.setAttribute('aria-busy', 'true');
    const found = []; lost = false;
    for (let i = 0; i < lines.length; i += 5) found.push(...await Promise.all(lines.slice(i, i + 5).map(lookUp)));
    delete btn.dataset.busy; form.removeAttribute('aria-busy');
    if (lost) return say(OFF, true);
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
      if (!r && me === typeNo) say(OFF, true);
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
  /* the Back button can show an old copy of the page: ask Shopify for the cart as it is now */
  addEventListener('pageshow', async (e) => {
    const nav = performance.getEntriesByType('navigation')[0];
    if (!e.persisted && !(nav && nav.type === 'back_forward')) return;
    try {
      const r = await fetch(location.pathname + '?sections=' + LIVE().map(encodeURIComponent).join(','), { cache: 'no-store' });
      if (r.ok) paintSections(await r.json());
    } catch { /* offline: keep what is shown */ }
  });

  /* ---------- account page ---------- */
  const panel = () => {
    const all = $$('.k-pan', app);
    if (!all.length) return;
    const want = location.hash.slice(1), on = all.find((p) => p.dataset.kPan === want) || all[0];
    all.forEach((p) => p.classList.toggle('on', p === on));
    scrollTo(0, 0);
  };
  addEventListener('popstate', panel); addEventListener('hashchange', panel);

  /* ---------- videos: quiet in the row, large with sound after a tap ---------- */
  const films = (r) => {
    const all = $$('.rel .k-vid', r).map((v) => (v.matches('video') ? v : $('video', v)) || v).filter((v) => v.play);
    if (!all.length || calm() || !window.IntersectionObserver) return;
    const eye = new IntersectionObserver((list) => list.forEach((x) => {
      const v = x.target;
      if (x.isIntersecting) v.play().then(() => v.closest('.k-vid').classList.add('on')).catch(() => {}); else { v.pause(); }
    }), { threshold: 0.6 });
    all.forEach((v) => { v.muted = true; eye.observe(v); });
  };
  const closeFilm = () => { $('.k-film', app)?.remove(); document.documentElement.style.overflow = ''; };
  const playFilm = (card) => {
    const src = $('video', card), tube = card.dataset.kYoutube, box = document.createElement('div'), name = $('span', card).textContent, link = 'kGo' in card.dataset ? card.getAttribute('href') : '';
    if (!src && !tube) return;
    closeFilm();
    box.className = 'k-film'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', name);
    let v;
    if (src) { v = src.cloneNode(true); v.muted = false; v.controls = true; v.loop = false; v.removeAttribute('class'); v.removeAttribute('muted'); }
    else { v = document.createElement('iframe'); v.title = name; v.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; v.allowFullscreen = true; v.referrerPolicy = 'strict-origin-when-cross-origin'; v.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(tube) + '?autoplay=1&playsinline=1&rel=0'; }
    const x = document.createElement('button'); x.className = 'gb gl'; x.type = 'button'; x.setAttribute('aria-label', 'Close'); x.dataset.kFilmClose = ''; x.innerHTML = '<span class="ic" aria-hidden="true">\ue4f6</span>';
    const go = document.createElement(link ? 'a' : 'button'); go.className = 'kp w bt0'; go.textContent = 'Get the items';
    if (link) go.href = link; else { go.type = 'button'; go.addEventListener('click', (e) => { e.stopPropagation(); closeFilm(); cook(name, null, $('.askb') || card); }); }
    box.append(v, x, go); app.append(box); document.documentElement.style.overflow = 'hidden'; x.focus({ preventScroll: true });
    if (src) v.play().catch(() => {});
  };

  /* ---------- products of a collection, without the page around them ---------- */
  const kept = new Map();
  const shelf = (url, kind = 'shelf', extra = '') => {
    const u = new URL(url, location.origin); u.searchParams.set('section_id', 'karthika-' + kind);
    new URLSearchParams(extra).forEach((v, k) => u.searchParams.set(k, v));
    const key = u.href;
    if (!kept.has(key)) kept.set(key, fetch(key).then((r) => { if (!r.ok) throw new Error('shelf'); return r.text(); }).catch((e) => { kept.delete(key); throw e; }));
    return kept.get(key).then((h) => {
      const box = $('[data-k-shelf]', new DOMParser().parseFromString(h, 'text/html'));
      return box ? { cards: $$('.pc', box), count: +box.dataset.count, pages: +box.dataset.pages } : { cards: [], count: 0, pages: 0 };
    });
  };
  const repaint = () => { paintCards(); paintWish(); };

  /* ---------- Home: chips under the search change the shelves below ---------- */
  let chipNo = 0;
  const chip = async (b) => {
    const me = ++chipNo, wrap = b.closest('[data-k-chips]'), key = b.dataset.kChip;
    $$('[data-k-chip]', wrap).forEach((x) => x.classList.toggle('on', x === b));
    $('.hmv', app)?.remove();
    page.classList.toggle('k-chip', !!key); page.classList.toggle('hm-x', !!key);
    if (!key) { const p = $('.pr0', app), i = p ? Math.round(p.scrollLeft / (p.children[1] ? p.children[1].offsetLeft - p.children[0].offsetLeft : 1)) : 0; page.style.setProperty('--hz', p?.children[i]?.dataset.tone || ''); return; }
    page.style.setProperty('--hz', b.dataset.tone);
    const box = document.createElement('div'); box.className = 'hmv';
    const top = document.createElement('div'); top.className = 'hmh';
    const t = document.createElement('div'), h = document.createElement('h1'), p = document.createElement('p'), i = new Image();
    h.textContent = key; p.textContent = b.dataset.text; t.append(h, p); i.alt = ''; i.src = b.dataset.pic; top.append(t, i); box.append(top);
    const back = document.createElement('button'); back.type = 'button'; back.className = 'lm'; back.textContent = 'Back to all products';
    back.addEventListener('click', () => { chip($('[data-k-chip=""]', wrap)); scrollTo(0, 0); });
    const list = JSON.parse(b.dataset.shelves || '[]').map(([name, url]) => {
      const s = document.createElement('section'), g = document.createElement('div'), n = document.createElement('h2');
      s.className = 'hsec'; n.textContent = name; g.className = 'gr sm'; g.innerHTML = '<span class="k-gh"></span>'.repeat(3); s.append(n, g); box.append(s);
      return shelf(url).then((d) => { if (me !== chipNo) return; if (d.cards.length) { g.replaceChildren(...d.cards); repaint(); } else s.remove(); }).catch(() => s.remove());
    });
    box.append(back); (wrap.closest('.shopify-section') || wrap).after(box);
    await Promise.all(list);
  };
  const chipsReady = () => { if ($('[data-k-chips]', app)) page.classList.add('hm', 'hp'); };

  /* ---------- Home: breakfast, lunch, chai time, dinner. Opens the one that fits the hour in Singapore ---------- */
  const openMoment = (n) => $$('[data-k-moment]', app).forEach((m, i) => { m.hidden = i !== n; });
  const moments = () => {
    const all = $$('[data-k-moment]', app);
    if (!all.length) return;
    const h = +new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Singapore' }).format(new Date());
    const n = all.findIndex((m) => { const a = +m.dataset.from, b = +m.dataset.to; return a < b ? h >= a && h < b : h >= a || h < b; });
    openMoment(Math.max(0, n));
    const t = $('.stt', app), on = t && $('.on', t);
    if (on) t.scrollLeft = on.offsetLeft - (t.clientWidth - on.offsetWidth) / 2;
  };

  /* ---------- Home: one colour block, many aisles ---------- */
  let stageNo = 0;
  const stage = async (b) => {
    const me = ++stageNo, box = b.closest('[data-k-stage]'), row = b.parentNode, d = b.dataset, head = $('.sth', box), grid = $('[data-k-stage-grid]', box), all = $('.vap', box);
    $$('[data-k-aisle]', row).forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    row.scrollTo({ left: b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2, behavior: calm() ? 'auto' : 'smooth' });
    box.style.setProperty('--c1', d.bg); box.style.setProperty('--c2', d.ink);
    $('h2', head).textContent = d.title; $('p', head).textContent = d.text;
    const im = $('.stp img', head); im.removeAttribute('srcset'); im.src = d.pic;
    head.classList.toggle('pB', head.classList.contains('pA')); head.classList.toggle('pA', !head.classList.contains('pB'));
    all.href = d.kAisle; $('[data-k-stage-all]', all).textContent = d.all;
    grid.classList.add('k-wait');
    try {
      const got = await shelf(d.kAisle);
      if (me !== stageNo) return;
      grid.replaceChildren(...got.cards); repaint();
      $$('.v3 i', all).forEach((x, i) => { const p = $('.wl .slot', got.cards[i + 3] || got.cards[i]); if (p) { const c = p.cloneNode(true); c.style.width = '15px'; c.style.height = '21px'; x.replaceChildren(c); } });
    } catch { location.href = d.kAisle; return; }
    grid.classList.remove('k-wait');
  };

  /* ---------- Home: keep exploring. 12 more, five times at most ---------- */
  const explore = async (b) => {
    const box = b.closest('[data-k-explore]'), grid = $('[data-k-explore-grid]', box), total = +box.dataset.count;
    if (b.dataset.busy) return;
    b.dataset.busy = '1';
    const seen = new Set($$('[data-k-heart]', grid).map((x) => x.dataset.kHeart)), turn = +(box.dataset.turn || 0), pages = Math.max(1, Math.ceil(total / 12)), day = Math.floor(Date.now() / 864e5);
    try {
      const got = await shelf(box.dataset.kExplore, 'more', 'page=' + ((day * 7 + turn) % pages + 1));
      grid.append(...got.cards.filter((c) => !seen.has($('[data-k-heart]', c)?.dataset.kHeart))); repaint();
      box.dataset.turn = turn + 1;
      $('.exn', box).textContent = 'You have seen ' + grid.children.length + ' of ' + total.toLocaleString('en');
      if (turn + 1 >= Math.min(5, pages)) { b.hidden = true; $('a.lm', box).hidden = false; }
    } catch { say('More products could not load. Please try again.', true); }
    delete b.dataset.busy;
  };

  /* ---------- categories: one long aisle ---------- */
  let eye = null, hold = 0, only = {};
  const wish2 = () => new URLSearchParams(only).toString();
  const fill = async (sec) => {
    if (sec.dataset.got) return;
    sec.dataset.got = '1';
    const grid = $('.gr', sec), ghost = $('.ghx', sec), more = $('[data-k-shelf-more]', sec), none = $('.bwn', sec), key = wish2();
    try {
      const d = await shelf(sec.dataset.url, 'shelf', key);
      if (key !== wish2()) return;
      grid.replaceChildren(...d.cards); grid.hidden = !d.cards.length; ghost?.remove();
      none.hidden = d.cards.length > 0; $('h2 small', sec).hidden = !!key || !sec.dataset.no;
      if (more) { more.hidden = d.count < 7; delete more.dataset.page; }
      repaint();
    } catch { delete sec.dataset.got; }
  };
  const seeRow = (row, on, soft) => row && on && row.scrollTo({ left: on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2, behavior: soft && !calm() ? 'smooth' : 'auto' });
  const markSub = (box, sec) => {
    const no = sec.dataset.no || '0', bar = $('.bwl', box);
    $$('[data-k-sub]', box).forEach((x) => { const on = x.dataset.kSub === no; if (on === x.classList.contains('on')) return; x.classList.toggle('on', on); if (on) { x.setAttribute('aria-current', 'true'); bar.scrollTo({ top: Math.max(0, x.offsetTop - bar.clientHeight * 0.32), behavior: calm() ? 'auto' : 'smooth' }); } else x.removeAttribute('aria-current'); });
  };
  const toSub = (box, no, soft) => {
    const list = $('.bwr', box), sec = no === '0' ? $('.bws', box) : $(`.bws[data-no="${no}"]`, box);
    if (!sec) return false;
    hold = Date.now() + 300; markSub(box, sec); fill(sec);
    list.scrollTo({ top: no === '0' ? 0 : sec.offsetTop - 2, behavior: 'auto' });
    return true;
  };
  const browser = () => {
    const box = $('[data-k-browser]', app);
    if (!box) return;
    only = {}; eye?.disconnect();
    const list = $('.bwr', box), secs = $$('.bws', box);
    seeRow($('.bwm', box), $('.bwm .on', box));
    eye = new IntersectionObserver((all) => all.forEach((x) => { if (x.isIntersecting) fill(x.target); }), { root: list, rootMargin: '700px 0px' });
    secs.forEach((s) => eye.observe(s));
    if (+box.dataset.start) toSub(box, box.dataset.start);
    [list, $('.bwl', box)].forEach((b) => b.addEventListener('scroll', () => {
      const y = Math.max(0, Math.min(b.scrollTop, b.scrollHeight - b.clientHeight)), d = y - (b.lastY || 0);
      if (Math.abs(d) >= 6) { b.lastY = y; if (d > 0) barOpen = false; paintBar(d > 0 && y > 6); if (b === list) { $('[data-k-sort-list]', box).hidden = true; showTop(d < 0 && y > 900); } }
      if (b !== list || Date.now() < hold) return;
      let now = secs[0]; secs.forEach((s) => { if (s.offsetTop - 90 <= y) now = s; }); markSub(box, now);
    }, { passive: true }));
    repaint();
  };
  const refill = (box) => {
    $$('.bws', box).forEach((s) => { delete s.dataset.got; });
    $$('[data-k-only]', box).forEach((b) => { const [k] = b.dataset.kOnly.split('='), on = k in only; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    $('.bwr', box).scrollTo(0, 0);
    const near = $('.bwr', box); $$('.bws', box).forEach((s) => { eye.unobserve(s); eye.observe(s); }); near.dispatchEvent(new Event('scroll'));
  };
  /* another main category: only this part of the page changes, the address changes with it */
  const mainTo = async (href, push = true) => {
    const box = $('[data-k-browser]', app), u = new URL(href, location.origin);
    box.classList.add('k-wait');
    try {
      const ask = new URL(u); ask.searchParams.set('section_id', box.dataset.kBrowser);
      const r = await fetch(ask), fresh = r.ok && $('[data-k-browser]', new DOMParser().parseFromString(await r.text(), 'text/html'));
      if (!fresh) { location.href = href; return; }
      const strip = $('.bwm', box).scrollLeft;
      box.replaceWith(fresh); $('.bwm', fresh).scrollLeft = strip;
      if (push) history.pushState({ k: 1 }, '', u);
      document.title = document.title.replace(box.dataset.title, fresh.dataset.title);
      browser(); seeRow($('.bwm', fresh), $('.bwm .on', fresh), false); showTop(false); barOpen = true; paintBar(false);
    } catch { location.href = href; }
  };
  addEventListener('popstate', () => { if ($('[data-k-browser]', app) && !location.hash) mainTo(location.href, false); });

  /* ---------- cart bar: a short poster with a real offer, then the bar again ---------- */
  { const el = $('[data-k-ad]', app), list = readJSON('[data-k-ads]') || [], free = el ? +el.dataset.free : 0;
    let old = null, at = 0, turn = -1, on = false;
    const show = (a) => {
      const bar = $('.dk2 .ca', app), up = bar.classList.contains('sm');
      on = true; at = Date.now();
      if (up) { barOpen = true; paintBar(true); }
      const im = $('img', el); im.src = a.im; $('b', el).textContent = a.t; $('small', el).textContent = a.s;
      el.style.background = a.bg; el.style.color = a.ink; el.classList.toggle('ad-free', !!a.party);
      void el.offsetWidth; el.classList.add('on');
      setTimeout(() => { el.classList.remove('on'); on = false; }, 2300);
      if (up) setTimeout(() => { barOpen = false; paintBar(page.classList.contains('min')); }, 3300);
    };
    const add = () => ({ t: 'Free delivery', s: 'Add ' + money(Math.max(1, free - sum)) + ' more to get it', im: el.dataset.box, bg: '#d6f0c6', ink: '#03381f' });
    const won = () => ({ t: 'Free delivery!', s: 'Your order is above ' + money(free).replace('.00', ''), im: el.dataset.box, bg: '#ffc23c', ink: '#03381f', party: true });
    if (el) sched.add(() => {
      const was = old; old = sum;
      const bar = $('.dk2 .ca', app);
      if (!bar || was === null || !sum || !count || on || calm() || !bar.offsetParent) { if (was === null) at = Date.now(); return; }
      if (free && sum > free && was <= free) return show(won());
      if (free && !was) return show(add());
      if (Date.now() - at < 12000 || bar.classList.contains('sm')) return;
      const l = list.filter((x) => !want[x.id]).concat(free ? [sum > free ? won() : add()] : []);
      if (l.length) { turn = (turn + 1) % l.length; show(l[turn]); }
    }, 500); }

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
    /* Home and categories */
    const ch = t.closest('[data-k-chip]');
    if (ch) { e.preventDefault(); return chip(ch); }
    const mt = t.closest('[data-k-moment-tab]');
    if (mt) return openMoment(+mt.dataset.kMomentTab);
    const ai = t.closest('[data-k-aisle]');
    if (ai) return stage(ai);
    const ex = t.closest('[data-k-explore-more]');
    if (ex) return explore(ex);
    if (t.closest('[data-k-top]')) { const l = $('.bwr', app); showTop(false); return (l || window).scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); }
    const bx = t.closest('[data-k-browser]');
    if (bx && !(e.metaKey || e.ctrlKey || e.shiftKey)) {
      const sub = t.closest('[data-k-sub]'), main = t.closest('[data-k-main]'), so = t.closest('[data-k-sorts]'), pick2 = t.closest('[data-sort]'), on = t.closest('[data-k-only]'), more = t.closest('[data-k-shelf-more]'), menu = $('[data-k-sort-list]', bx);
      if (sub && toSub(bx, sub.dataset.kSub, true)) { e.preventDefault(); return; }
      if (main) { e.preventDefault(); return mainTo(main.href); }
      if (so) { menu.hidden = !menu.hidden; so.setAttribute('aria-expanded', menu.hidden ? 'false' : 'true'); return; }
      if (pick2) {
        if (pick2.dataset.sort) only.sort_by = pick2.dataset.sort; else delete only.sort_by;
        $$('[data-sort]', menu).forEach((x) => x.classList.toggle('on', x === pick2)); menu.hidden = true;
        const b = $('[data-k-sorts]', bx); b.firstChild.textContent = pick2.textContent; b.classList.toggle('on', !!pick2.dataset.sort); b.setAttribute('aria-expanded', 'false');
        return refill(bx);
      }
      if (on) { const [k, v] = on.dataset.kOnly.split('='); if (k in only) delete only[k]; else only[k] = v; return refill(bx); }
      if (more) {
        if (more.dataset.busy) return;
        more.dataset.busy = '1';
        const sec = more.closest('.bws'), n = +(more.dataset.page || 0) + 1;
        try {
          const d = await shelf(sec.dataset.url, 'more', [wish2(), 'page=' + n].filter(Boolean).join('&'));
          if (n === 1) $('.gr', sec).replaceChildren(...d.cards); else $('.gr', sec).append(...d.cards);
          more.dataset.page = n; more.hidden = n >= d.pages; repaint();
        } catch { location.href = sec.dataset.url; }
        delete more.dataset.busy; return;
      }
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
      pour($$('.tgx .slot, .byg .slot', set.closest('.tgr, .byt')));
      try { const l = set.dataset.kAddSet.split(',').filter(Boolean); await addMany(l.map((id) => ({ id }))); if (set.closest('.byt')) say(plural(l.length) + ' added'); } catch (x) { say(x.message, true); }
      return;
    }
    if (t.closest('[data-k-dish-close]')) return closeDish();
    const dish = t.closest('[data-k-dish]');
    if (dish) { e.preventDefault(); return cook(dish.dataset.kDish, null, $('.askb') || dish); }

    if (t.closest('[data-k-cart-open]')) { barOpen = true; return paintBar(true); }
    /* cart choices: delivery day, time, sold-out wish. Kept on the order as cart attributes */
    const pick = t.closest('[data-k-pick] button');
    if (pick) {
      $$('button', pick.parentNode).forEach((b) => { b.classList.toggle('on', b === pick); b.setAttribute('aria-pressed', b === pick ? 'true' : 'false'); });
      return saveCart();
    }
    /* account page: one part at a time */
    const pan = t.closest('[data-k-panel]');
    if (pan) { e.preventDefault(); history.pushState(null, '', pan.dataset.kPanel === 'home' ? location.pathname + location.search : '#' + pan.dataset.kPanel); return panel(); }
    const again = t.closest('[data-k-reorder]');
    if (again) {
      if (again.dataset.busy) return;
      again.dataset.busy = '1';
      try { await addMany(again.dataset.kReorder.split(',').filter(Boolean).map((id) => ({ id }))); location.href = root + 'cart'; } catch (x) { say(x.message, true); delete again.dataset.busy; }
      return;
    }
    const film = t.closest('[data-k-video]');
    if (film) { e.preventDefault(); return playFilm(film); }
    if (t.closest('[data-k-film-close]')) return closeFilm();

    /* cart page */
    const line = t.closest('.ci0[data-line]');
    if (line && t.closest('button')) {
      const n = $('.sq b', line), now = +n.textContent, next = t.closest('.rm') ? 0 : now + (t.closest('[data-k-more]') ? 1 : -1);
      const lineKey = line.dataset.line, variantId = line.dataset.variant;
      if (next > now) fly(t.closest('button'), $('.slot', line));
      if (next < 1) line.classList.add('gone'); else n.textContent = next;
      clearTimeout(timers[lineKey]);
      timers[lineKey] = setTimeout(() => {
        chain = chain.then(async () => {
          try {
            let d;
            try {
              d = await send('cart/change.js', { id: lineKey, quantity: next });
            } catch (firstErr) {
              if (variantId) {
                d = await send('cart/update.js', { updates: { [variantId]: next } });
              } else {
                throw firstErr;
              }
            }
            paintSections(d.sections);
          } catch (x) { line.classList.remove('gone'); n.textContent = now; say(x.message, true); }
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
      if (navigator.share) navigator.share(d).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(d.url).then(() => say('Link copied')).catch(() => say('Copy the link from the address bar', true)); else say('Copy the link from the address bar', true);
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
        paintCards(); paintWish(); rest($('[data-k-grid]'));
      } catch { if (navigator.onLine) location.href = next.href; else { delete next.dataset.busy; say(OFF, true); } }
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

    /* the choices of the cart are on the order before the checkout opens */
    const pay = t.closest('.stb .cta');
    if (pay && $('[data-k-pick], [data-k-attr]') && !pay.dataset.saved) {
      e.preventDefault();
      if (pay.dataset.busy) return;
      pay.dataset.busy = '1';
      await Promise.race([Promise.all([chain, saveCart()]).catch(() => {}), wait(2500)]);
      location.href = pay.href;
      setTimeout(() => { delete pay.dataset.busy; }, 1500);
      return;
    }

    const a = t.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    if (a.matches('[data-k-back]') && document.referrer.startsWith(location.origin) && history.length > 1) { e.preventDefault(); return history.back(); }
    if (a.matches('.dk2 a') && a.pathname === location.pathname && !a.hash) { e.preventDefault(); return scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); }
    if (a.matches('.mid, .dk2 [data-k-tab=search]')) store.set('karthika-cir', 1, sessionStorage);
    if (a.origin === location.origin && !a.hash && navigator.onLine === false) { e.preventDefault(); return say(OFF, true); }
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
      if (!i.value.trim()) { i.focus(); return; }
      return cook(i.value, null, f);
    }
    if (f.matches('[data-k-list-form]')) { e.preventDefault(); return findList(f); }
    /* promo code: Shopify checks it. A wrong code is taken away again */
    if (f.matches('[data-k-code]')) {
      e.preventDefault();
      const i = $('input', f), code = i.value.trim(), box = f.parentNode, yes = $('[data-k-code-ok]', box), no = $('[data-k-code-no]', box);
      yes.hidden = no.hidden = true; f.classList.remove('er', 'ok');
      if (!code || f.dataset.busy) return;
      f.dataset.busy = '1';
      try {
        const d = await send('cart/update.js', { discount: code }), low = code.toLowerCase();
        const listed = (d.discount_codes || []).find((x) => String(x.code).toLowerCase() === low);
        const used = [...(d.cart_level_discount_applications || []), ...(d.items || []).flatMap((x) => (x.line_level_discount_allocations || []).map((y) => y.discount_application || {}))];
        const good = listed ? listed.applicable !== false : used.some((x) => String(x.title || x.code || '').toLowerCase() === low);
        if (good) paintSections(d.sections); else if (!listed || listed.applicable === false) await send('cart/update.js', { discount: '' }).then((x) => paintSections(x.sections));
        yes.hidden = !good; no.hidden = good; void f.offsetWidth; f.classList.add(good ? 'ok' : 'er');
      } catch (x) { if (x.message === OFF) say(OFF, true); else { no.hidden = false; f.classList.add('er'); } }
      delete f.dataset.busy;
      return;
    }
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
  document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; closeDish(); closeFilm(); $('.k-over', app)?.remove(); $$('.k-sheet').forEach((s) => { s.hidden = true; }); document.documentElement.style.overflow = ''; });

  /* gift details and delivery wish are kept on the order as cart attributes */
  const saveCart = () => {
    const attributes = {};
    $$('[data-k-attr]').forEach((i) => { if (i.type !== 'radio' || i.checked) attributes[i.dataset.kAttr] = i.value; });
    $$('[data-k-pick]').forEach((g) => { const b = $('.on', g); if (b) attributes[g.dataset.kPick] = b.dataset.value; });
    if (attributes['Send as'] !== 'Gift') Object.keys(attributes).forEach((k) => { if (/^Gift/.test(k)) attributes[k] = ''; });
    return fetch(root + 'cart/update.js', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ attributes }), keepalive: true });
  };
  const variant = (f) => {
    const list = readJSON('[data-k-variants]', f) || [], pick = $$('[data-k-option]', f).filter((i) => i.type !== 'radio' || i.checked).map((i) => i.value);
    const v = list.find((x) => pick.every((o, i) => x.options[i] === o));
    if (!v) return;
    const u = new URL(location.href); u.searchParams.set('variant', v.id); location.replace(u);
  };

  /* ---------- motion only where it is seen ---------- */
  const seen = window.IntersectionObserver ? new IntersectionObserver((list) => list.forEach((x) => { x.target.classList.toggle('k-off', !x.isIntersecting); }), { rootMargin: '40px 0px' }) : null;
  const rest = (r = app) => { if (seen && !calm()) $$('.pst, .kx-tick, .prm, .air, .cg, .ofr, .pc:not(.sold), .sth, .cook2, .sk, .mid .ball', r).forEach((e) => seen.observe(e)); };
  /* a phone that cannot keep up while scrolling gets less motion for this visit */
  const measure = () => {
    if (calm()) return;
    if (store.get('karthika-calm', sessionStorage)) { app.classList.add('k-calm'); return; }
    let slow = 0, all = 0, last = 0, on = false;
    const tick = (t) => {
      if (last) { all++; if (t - last > 34) slow++; }
      last = t;
      if (all < 90) { if (on) requestAnimationFrame(tick); return; }
      removeEventListener('scroll', start);
      if (slow > 30) { app.classList.add('k-calm'); store.set('karthika-calm', 1, sessionStorage); }
    };
    let end;
    const start = () => { clearTimeout(end); end = setTimeout(() => { on = false; last = 0; }, 160); if (!on && all < 90) { on = true; requestAnimationFrame(tick); } };
    setTimeout(() => addEventListener('scroll', start, { passive: true }), 3000);
  };
  /* the next page starts to load when the finger touches its link */
  const early = new Set();
  addEventListener('pointerdown', (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a || a.origin !== location.origin || a.target === '_blank' || a.matches('[data-k-sheet], [data-k-zoom], [data-k-dish], [data-k-video], [data-k-more-link], [data-k-panel], [data-k-back]') || navigator.connection?.saveData) return;
    const u = a.href.split('#')[0];
    if (early.has(u) || u === location.href.split('#')[0] || /\/(cart|checkout|account|customer_authentication|cdn)/.test(a.pathname)) return;
    early.add(u);
    if (window.HTMLScriptElement?.supports?.('speculationrules')) { const s = document.createElement('script'); s.type = 'speculationrules'; s.textContent = JSON.stringify({ prefetch: [{ source: 'list', urls: [u], eagerness: 'immediate' }] }); document.head.append(s); }
    else { const l = document.createElement('link'); l.rel = 'prefetch'; l.href = u; l.as = 'document'; document.head.append(l); }
  }, { passive: true });

  /* ---------- banners: one step every 5 seconds until touched ---------- */
  const hero = (h) => {
    const pause = +h.dataset.kSlides || 5000;
    if (h.dataset.on) return; h.dataset.on = '1';
    const dots = $$('i', h.parentNode.querySelector('.dots') || document.createElement('p'));
    const gap = () => (h.children[1] ? h.children[1].offsetLeft - h.children[0].offsetLeft : 1);
    const tilt = () => {
      const x = h.scrollLeft / gap();
      [...h.children].forEach((c, i) => c.style.setProperty('--d', calm() ? 0 : Math.max(-1, Math.min(1, i - x)).toFixed(3)));
      const end = h.scrollLeft + h.clientWidth > h.scrollWidth - 6, n = end ? dots.length - 1 : Math.round(x);
      dots.forEach((d, i) => d.classList.toggle('on', i === n));
      const tone = h.children[n]?.dataset.tone;
      if (tone && !page.classList.contains('k-chip')) page.style.setProperty('--hz', tone);
    };
    let stop = false, hidden = false;
    if (window.IntersectionObserver) new IntersectionObserver((l) => { hidden = !l[l.length - 1].isIntersecting; }).observe(h);
    ['pointerdown', 'focusin'].forEach((k) => h.addEventListener(k, () => { stop = true; }, { passive: true }));
    h.addEventListener('scroll', tilt, { passive: true });
    tilt();
    sched.addWhile(() => {
      if (stop || hidden || calm()) return;
      h.scrollTo({ left: h.scrollLeft + h.clientWidth > h.scrollWidth - 6 ? 0 : h.scrollLeft + gap(), behavior: 'smooth' });
    }, pause, () => h.isConnected);
  };

  /* ---------- start ---------- */
  const boot = (r = app) => {
    $$('[data-k-slides]', r).forEach(hero);
    films(r); rest(r);
    $$('[data-k-pick]', r).forEach((g) => { if (!$('.on', g)) { const b = $('button', g); if (b) { b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); } } });
    $$('[data-k-list]', r).forEach(tally);
    $$('[data-k-product]', r).forEach(paintBuy);
    paintCards(); paintWish(); paintCount(count);
  };
  opening(); boot(); wishPage(); panel(); measure();
  /* product page: "goes well with" also fills "buy together" */
  $$('[data-k-related]').forEach((r) => fetch(r.dataset.kRelated).then((x) => (x.ok ? x.text() : '')).then((h) => {
    const doc = new DOMParser().parseFromString(h, 'text/html'), n = $('section', doc), two = $('[data-k-two]', doc), set = $('[data-k-set]');
    if (n) { r.replaceChildren(n); boot(r); }
    const more = two ? [...two.content.children] : [];
    if (set && more.length === 2) {
      const b = $('[data-k-add-set]', set);
      $('.byg', set).append(...more);
      b.dataset.kAddSet = [b.dataset.kAddSet, ...more.map((x) => x.dataset.id)].join(',');
      $('span', b).textContent = 'Add all 3, ' + money(more.reduce((t, x) => t + +x.dataset.price, +b.dataset.sum));
      set.hidden = false;
    }
  }).catch(() => {}));
  chipsReady(); moments(); browser();
  if (location.hash === '#filter') $('[data-k-sheet]', app)?.click();
  if (store.get('karthika-cir', sessionStorage)) {
    sessionStorage.removeItem('karthika-cir');
    if (document.body.dataset.template === 'search' && !calm()) { app.classList.add('cirb'); setTimeout(() => app.classList.remove('cirb'), 600); }
  }
  { const i = $('.bx1 input[type=search][data-k-focus]'); if (i && !i.value) i.focus({ preventScroll: true }); }
  document.addEventListener('shopify:section:load', (e) => boot(e.target));

  window.Karthika = { kit: { $, $$, money, calm, root, app }, sched, yieldTask, findDish, count: () => paintCount(count), change, addMany, fly, panel, pour, say, cook, wish, refresh: () => { paintCards(); paintWish(); } };
})();

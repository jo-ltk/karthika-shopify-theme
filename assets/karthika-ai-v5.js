/* Karthika Supermarket — AI Research v5 enhancements
   Loaded ONLY on pages that include the dish wheel / AI Research section.
   - Fetches assets/karthika-recipes-v5.json on demand
   - Adds Singapore tab first in the dish wheel
   - Adds Ready mix / From scratch toggle, Cook with me (one step per screen,
     static row of ingredients, timer, read aloud, WakeLock), and
     Check your list sheet (predictive search, Change, Ask the store contact form).
   - Third-party curry mixes are never called Karthika's own.
   Plain JS, no libraries. Respects prefers-reduced-motion. */
(() => {
  'use strict';

  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const calm = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (cents) => {
    const n = (Number(cents) || 0) / 100;
    return '$' + n.toFixed(2);
  };

  let recipesCache = null;
  let recipesUrl = '';
  let cookState = {
    steps: [],
    items: [],
    title: '',
    img: '',
    idx: 0,
    timerId: null,
    secsLeft: 0,
    secsTotal: 0,
    wakeLock: null,
  };
  let checkState = {
    title: '',
    img: '',
    items: [],
    replacingIdx: -1,
    mode: 'mix', // 'mix' | 'scratch'
    recipe: null,
  };

  const loadRecipes = async () => {
    if (recipesCache) return recipesCache;
    if (!recipesUrl) return null;
    try {
      const r = await fetch(recipesUrl);
      if (!r.ok) return null;
      recipesCache = await r.json();
      return recipesCache;
    } catch {
      return null;
    }
  };

  /* ---------- Singapore tab & v5 recipe lookup ---------- */
  const findV5Recipe = async (query) => {
    const data = await loadRecipes();
    if (!data || !Array.isArray(data.r)) return null;
    const q = String(query || '').toLowerCase().trim();
    if (!q) return null;
    return data.r.find((x) => {
      if (x.id && x.id.toLowerCase() === q) return true;
      if (x.t && x.t.toLowerCase() === q) return true;
      if (x.t && x.t.toLowerCase().includes(q)) return true;
      if (x.w && x.w.toLowerCase().split('|').some((w) => w && q.includes(w))) return true;
      return false;
    }) || null;
  };

  const ensureSingaporeTab = () => {
    const wheel = $('[data-k-wheel]');
    if (!wheel) return;
    const tabBar = $('.ckt', wheel);
    if (!tabBar) return;
    if (tabBar.querySelector('[data-k-sg-tab]')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.kSgTab = '1';
    btn.setAttribute('aria-pressed', 'true');
    const fishIcon = wheel.dataset.sgImg || '';
    btn.innerHTML = (fishIcon ? `<img src="${esc(fishIcon)}" alt="" width="26" height="26" loading="lazy">` : '') + 'Singapore';

    // Set existing tabs to unpressed & put Singapore first
    $$('button', tabBar).forEach((b) => b.setAttribute('aria-pressed', 'false'));
    tabBar.insertBefore(btn, tabBar.firstChild);

    const activateSg = async () => {
      $$('button', tabBar).forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      const data = await loadRecipes();
      if (!data || !Array.isArray(data.r)) return;
      const sgList = data.r.filter((r) => r.id.startsWith('sg') || (r.s && /singapore/i.test(r.s)));
      if (!sgList.length) return;
      const nameBtn = $('.ckm', wheel);
      const first = sgList[0];
      if (nameBtn) {
        const b = $('b', nameBtn);
        const sm = $('small', nameBtn);
        if (b) b.textContent = first.t;
        if (sm) sm.textContent = `${first.m || 30} minutes, see the recipe`;
        nameBtn.dataset.kSgDish = first.t;
      }
      // Also render quick-pick SG chips row right below .ckt if not present
      let strip = $('[data-k-sg-strip]', wheel);
      if (!strip) {
        strip = document.createElement('div');
        strip.dataset.kSgStrip = '1';
        strip.style.cssText = 'display:flex;gap:6px;overflow-x:auto;padding:4px 12px 6px;scrollbar-width:none;';
        strip.innerHTML = sgList.map((r) =>
          `<button type="button" data-k-open-v5="${esc(r.id)}" style="flex:none;height:32px;padding:0 12px;border-radius:16px;border:0;background:#fff;color:#03381f;font-size:12.5px;font-weight:650;cursor:pointer;white-space:nowrap;box-shadow:0 2px 6px rgba(3,56,31,.08)">${esc(r.t)}</button>`
        ).join('');
        tabBar.after(strip);
      }
      strip.hidden = false;
    };

    btn.addEventListener('click', activateSg);
    $$('button', tabBar).forEach((b) => {
      if (b === btn) return;
      b.addEventListener('click', () => {
        btn.setAttribute('aria-pressed', 'false');
        const strip = $('[data-k-sg-strip]', wheel);
        if (strip) strip.hidden = true;
      });
    });

    // Activate Singapore tab by default on load
    activateSg();

    // Open any SG dish chip directly into Check your list / Cook with me sheet
    wheel.addEventListener('click', async (e) => {
      const openBtn = e.target.closest('[data-k-open-v5]');
      if (openBtn) {
        e.preventDefault();
        const data = await loadRecipes();
        const rec = data?.r?.find((x) => x.id === openBtn.dataset.kOpenV5);
        if (rec) openCheckSheet(rec);
        return;
      }
      const mBtn = e.target.closest('.ckm[data-k-sg-dish]');
      if (mBtn && btn.getAttribute('aria-pressed') === 'true') {
        e.preventDefault();
        e.stopPropagation();
        const rec = await findV5Recipe(mBtn.dataset.kSgDish);
        if (rec) openCheckSheet(rec);
      }
    });
  };

  /* ---------- WakeLock + SpeechSynthesis helpers ---------- */
  const requestWakeLock = async () => {
    try {
      if ('wakeLock' in navigator && !cookState.wakeLock) {
        cookState.wakeLock = await navigator.wakeLock.request('screen');
        cookState.wakeLock.addEventListener('release', () => { cookState.wakeLock = null; });
      }
    } catch {}
  };
  const releaseWakeLock = () => {
    try { cookState.wakeLock?.release(); } catch {}
    cookState.wakeLock = null;
  };
  const stopSpeech = () => {
    try { window.speechSynthesis?.cancel(); } catch {}
  };
  const speak = (text) => {
    try {
      if (!('speechSynthesis' in window)) return;
      stopSpeech();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-SG';
      window.speechSynthesis.speak(u);
    } catch {}
  };

  /* ---------- Predictive search against Shopify ---------- */
  const searchStore = async (query) => {
    const q = String(query || '').trim();
    if (!q) return [];
    try {
      const url = `/search/suggest.json?q=${encodeURIComponent(q)}&resources[type]=product&resources[limit]=6`;
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!res.ok) return [];
      const data = await res.json();
      return (data?.resources?.results?.products || []).map((p) => ({
        title: p.title,
        price: Math.round(parseFloat(p.price || '0') * 100),
        image: p.image || p.featured_image?.url || '',
        url: p.url,
        id: p.id,
        available: p.available !== false,
      }));
    } catch {
      return [];
    }
  };

  const resolveVariantId = async (productUrl) => {
    if (!productUrl) return null;
    try {
      const handleUrl = productUrl.split('?')[0] + '.js';
      const r = await fetch(handleUrl, { headers: { Accept: 'application/json' } });
      if (!r.ok) return null;
      const p = await r.json();
      const v = p.variants?.find((x) => x.available) || p.variants?.[0];
      return v ? { variantId: v.id, price: v.price, available: v.available, title: p.title, image: p.featured_image || '' } : null;
    } catch {
      return null;
    }
  };

  /* ---------- Build Cook with me modal (.cmk) ---------- */
  const ensureCookModal = () => {
    let el = $('#k-cook-v5');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'k-cook-v5';
    el.className = 'k cmk';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Cook with me');
    el.hidden = true;
    el.innerHTML = `
      <div class="cmt">
        <span class="cmg" data-cm-bars></span>
        <button class="vfc" type="button" aria-label="Stop cooking" data-cm-close><span class="ic" aria-hidden="true">&#xe4f6;</span></button>
      </div>
      <div class="cmb" aria-live="polite">
        <small data-cm-step-label></small>
        <p data-cm-step-text></p>
        <div class="cma">
          <button class="cmc" type="button" data-cm-timer hidden></button>
          <button class="cmv" type="button" data-cm-speak>Read aloud</button>
        </div>
      </div>
      <div class="cmw">
        <div class="cm-row" data-cm-items></div>
        <img class="cmd ph" data-cm-dish alt="" hidden>
      </div>
      <div class="cmn">
        <button class="cmp" type="button" data-cm-prev>Back</button>
        <button class="cmq" type="button" data-cm-next>Next step</button>
      </div>
    `;
    ($('.k.app') || document.body).appendChild(el);

    $('[data-cm-close]', el).addEventListener('click', closeCookMode);
    $('[data-cm-prev]', el).addEventListener('click', () => {
      if (cookState.idx > 0) {
        cookState.idx--;
        renderCookStep();
      }
    });
    $('[data-cm-next]', el).addEventListener('click', () => {
      if (cookState.idx < cookState.steps.length - 1) {
        cookState.idx++;
        renderCookStep();
      } else {
        closeCookMode();
      }
    });
    $('[data-cm-speak]', el).addEventListener('click', () => {
      const txt = cookState.steps[cookState.idx] || '';
      if (txt) speak(txt);
    });
    $('[data-cm-timer]', el).addEventListener('click', toggleCookTimer);
    return el;
  };

  const clearCookTimer = () => {
    if (cookState.timerId) {
      clearInterval(cookState.timerId);
      cookState.timerId = null;
    }
  };

  const formatTimer = (s) => {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, '0')}`;
  };

  const toggleCookTimer = () => {
    const btn = $('[data-cm-timer]', ensureCookModal());
    if (!btn) return;
    if (cookState.timerId) {
      clearCookTimer();
      btn.classList.remove('run');
      btn.textContent = `Resume ${formatTimer(cookState.secsLeft)}`;
      return;
    }
    if (cookState.secsLeft <= 0) cookState.secsLeft = cookState.secsTotal;
    btn.classList.add('run');
    btn.classList.remove('over');
    btn.textContent = formatTimer(cookState.secsLeft);
    cookState.timerId = setInterval(() => {
      cookState.secsLeft--;
      const pct = cookState.secsTotal > 0 ? Math.min(100, ((cookState.secsTotal - cookState.secsLeft) * 100) / cookState.secsTotal) : 100;
      btn.style.setProperty('--p', pct + '%');
      if (cookState.secsLeft <= 0) {
        clearCookTimer();
        btn.classList.remove('run');
        btn.classList.add('over');
        btn.textContent = 'Done!';
        speak('Timer done');
      } else {
        btn.textContent = formatTimer(cookState.secsLeft);
      }
    }, 1000);
  };

  const renderCookStep = () => {
    clearCookTimer();
    stopSpeech();
    const el = ensureCookModal();
    const step = cookState.steps[cookState.idx] || '';
    const total = cookState.steps.length;

    $('[data-cm-bars]', el).innerHTML = cookState.steps.map((_, i) =>
      `<i class="${i < cookState.idx ? 'on' : i === cookState.idx ? 'now' : ''}"></i>`
    ).join('');
    $('[data-cm-step-label]', el).textContent = `${cookState.title} · Step ${cookState.idx + 1} of ${total}`;
    $('[data-cm-step-text]', el).textContent = step;
    $('[data-cm-prev]', el).disabled = cookState.idx === 0;
    $('[data-cm-next]', el).textContent = cookState.idx >= total - 1 ? 'Done!' : 'Next step';

    // Parse minutes timer from step text (e.g. "cook 8 minutes", "2 min")
    const mMatch = step.match(/(\d+)\s*(?:minute|minutes|min)\b/i);
    const tBtn = $('[data-cm-timer]', el);
    if (mMatch) {
      const mins = parseInt(mMatch[1], 10);
      cookState.secsTotal = mins * 60;
      cookState.secsLeft = mins * 60;
      tBtn.hidden = false;
      tBtn.classList.remove('run', 'over');
      tBtn.style.setProperty('--p', '0%');
      tBtn.textContent = `Start ${mins} min timer`;
    } else {
      tBtn.hidden = true;
    }

    // Items sit still in a single horizontal row (never falling/moving)
    const row = $('[data-cm-items]', el);
    row.innerHTML = (cookState.items || []).slice(0, 6).map((it) => {
      if (it.image) {
        return `<span class="cmi" title="${esc(it.name)}"><img src="${esc(it.image)}" alt="${esc(it.name)}" width="52" height="52"></span>`;
      }
      return `<span class="cmi" title="${esc(it.name)}" style="font-size:11px;font-weight:700;padding:4px;text-align:center">${esc((it.name || '').slice(0, 10))}</span>`;
    }).join('');
  };

  const openCookMode = (recipeOrState) => {
    cookState.title = recipeOrState.title || recipeOrState.t || 'Recipe';
    cookState.steps = recipeOrState.steps || recipeOrState.st || [];
    cookState.items = recipeOrState.items || [];
    cookState.img = recipeOrState.img || '';
    cookState.idx = 0;
    if (!cookState.steps.length) return;
    const el = ensureCookModal();
    const imgEl = $('[data-cm-dish]', el);
    if (cookState.img) {
      imgEl.src = cookState.img;
      imgEl.hidden = false;
    } else {
      imgEl.hidden = true;
    }
    el.hidden = false;
    requestWakeLock();
    renderCookStep();
  };

  const closeCookMode = () => {
    clearCookTimer();
    stopSpeech();
    releaseWakeLock();
    const el = $('#k-cook-v5');
    if (el) el.hidden = true;
  };

  /* ---------- Build Check your list sheet (.vfo) ---------- */
  const ensureCheckSheet = () => {
    let el = $('#k-check-v5');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'k-check-v5';
    el.className = 'k vfo';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Check your list');
    el.hidden = true;
    el.innerHTML = `
      <button class="vfb" type="button" aria-label="Close" data-vf-close></button>
      <div class="vfx">
        <header style="padding-left:20px">
          <img class="vfd ph" data-vf-img alt="" hidden>
          <div>
            <h2>Check your list</h2>
            <p data-vf-sub></p>
          </div>
          <button class="vfc" type="button" aria-label="Close" data-vf-close><span class="ic" aria-hidden="true">&#xe4f6;</span></button>
        </header>
        <div class="mxb" data-vf-mxb hidden>
          <div class="mxs">
            <i></i>
            <button type="button" aria-pressed="true" data-vf-mode="mix">Ready mix</button>
            <button type="button" aria-pressed="false" data-vf-mode="scratch">From scratch</button>
          </div>
          <div class="mxr">
            <span class="mxt"><b data-vf-mx-title></b><small data-vf-mx-note></small></span>
          </div>
        </div>
        <form class="vfz" data-vf-search-form>
          <span class="ic" aria-hidden="true">&#xe30c;</span>
          <input type="text" enterkeyhint="search" autocomplete="off" aria-label="Add anything from the store" placeholder="Search the whole store…" data-vf-search>
          <button type="button" aria-label="Clear" data-vf-search-clear hidden><span class="ic" aria-hidden="true">&#xe4f6;</span></button>
        </form>
        <div class="vfl" data-vf-body>
          <div data-vf-search-results hidden></div>
          <div data-vf-list></div>
          <p class="vfa">AI can make mistakes. If you have an allergy, read the pack. Third-party curry mixes are made by their own brands.</p>
          <div style="text-align:center;margin-top:10px" data-vf-cook-wrap hidden>
            <button type="button" class="cmgo" data-vf-cook>Cook with me</button>
          </div>
        </div>
        <div class="abar gl dkg">
          <span class="tx"><b data-vf-sum>$0.00</b><span data-vf-count>0 items</span></span>
          <button type="button" data-vf-add-all>Add to cart</button>
        </div>
      </div>
    `;
    ($('.k.app') || document.body).appendChild(el);

    $$('[data-vf-close]', el).forEach((b) => b.addEventListener('click', closeCheckSheet));
    $('[data-vf-cook]', el).addEventListener('click', () => {
      if (checkState.recipe) {
        closeCheckSheet();
        openCookMode({
          title: checkState.recipe.t,
          steps: checkState.recipe.st || [],
          items: checkState.items.filter((i) => i.qty > 0),
          img: checkState.img,
        });
      }
    });

    // Ready mix / From scratch toggle
    $$('[data-vf-mode]', el).forEach((b) => {
      b.addEventListener('click', () => {
        checkState.mode = b.dataset.vfMode;
        const mxb = $('[data-vf-mxb]', el);
        mxb.classList.toggle('sc', checkState.mode === 'scratch');
        $$('[data-vf-mode]', mxb).forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
        buildItemsFromRecipe(checkState.recipe);
        renderCheckList();
      });
    });

    // Predictive search
    const sInput = $('[data-vf-search]', el);
    const sClear = $('[data-vf-search-clear]', el);
    const sRes = $('[data-vf-search-results]', el);
    const sForm = $('[data-vf-search-form]', el);
    let timer = null;

    const runSearch = async (q) => {
      const term = (q || '').trim();
      sClear.hidden = !term;
      if (!term) {
        sRes.hidden = true;
        sRes.innerHTML = '';
        $('[data-vf-list]', el).hidden = false;
        checkState.replacingIdx = -1;
        return;
      }
      $('[data-vf-list]', el).hidden = true;
      sRes.hidden = false;
      sRes.innerHTML = '<h3>Searching store…</h3>';
      const hits = await searchStore(term);
      if (!hits.length) {
        sRes.innerHTML = `
          <div class="vzn">
            <b>We couldn't find "${esc(term)}"</b>
            <p style="font-size:12.5px;color:#5a4a24;margin:4px 0 0">Ask the store and we'll check stock for you.</p>
            <button type="button" data-vf-show-ask>Ask the store</button>
            <form class="k-ask-form" action="/contact#contact_form" method="post" accept-charset="UTF-8" hidden data-vf-ask-form>
              <input type="hidden" name="form_type" value="contact">
              <input type="hidden" name="utf8" value="✓">
              <input type="email" name="contact[email]" placeholder="Your email" required inputmode="email">
              <textarea name="contact[body]" rows="2" required>Please check if you have: ${esc(term)}</textarea>
              <button type="submit">Send request</button>
            </form>
          </div>
        `;
        $('[data-vf-show-ask]', sRes)?.addEventListener('click', (ev) => {
          ev.currentTarget.hidden = true;
          $('[data-vf-ask-form]', sRes).hidden = false;
        });
        return;
      }
      sRes.innerHTML = `<h3>${checkState.replacingIdx >= 0 ? 'Choose a replacement' : 'From the store'}</h3><ul>` +
        hits.map((h, i) => `
          <li class="vzl" style="--i:${i}">
            <span class="vfi">${h.image ? `<img src="${esc(h.image)}" alt="" width="44" height="44">` : ''}</span>
            <span class="vfn"><b>${esc(h.title)}</b><small>${money(h.price)}</small></span>
            <button type="button" data-vf-pick="${i}">${checkState.replacingIdx >= 0 ? 'Use this' : 'Add'}</button>
          </li>
        `).join('') + '</ul>';

      $$('[data-vf-pick]', sRes).forEach((btn) => {
        btn.addEventListener('click', async () => {
          const hit = hits[Number(btn.dataset.vfPick)];
          if (!hit) return;
          btn.disabled = true;
          btn.textContent = '…';
          const resolved = await resolveVariantId(hit.url);
          const itemObj = {
            ing: resolved?.title || hit.title,
            name: resolved?.title || hit.title,
            need: '',
            price: resolved?.price ?? hit.price,
            variantId: resolved?.variantId || null,
            image: resolved?.image || hit.image,
            qty: 1,
            available: resolved ? resolved.available : hit.available,
          };
          if (checkState.replacingIdx >= 0 && checkState.items[checkState.replacingIdx]) {
            checkState.items[checkState.replacingIdx] = itemObj;
          } else {
            checkState.items.push(itemObj);
          }
          checkState.replacingIdx = -1;
          sInput.value = '';
          sClear.hidden = true;
          sRes.hidden = true;
          $('[data-vf-list]', el).hidden = false;
          renderCheckList();
        });
      });
    };

    sInput.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => runSearch(sInput.value), 220);
    });
    sForm.addEventListener('submit', (e) => {
      e.preventDefault();
      runSearch(sInput.value);
    });
    sClear.addEventListener('click', () => {
      sInput.value = '';
      runSearch('');
    });

    // Add checked items to cart
    $('[data-vf-add-all]', el).addEventListener('click', async (ev) => {
      const btn = ev.currentTarget;
      const toAdd = checkState.items.filter((i) => i.qty > 0 && i.variantId && i.available !== false);
      if (!toAdd.length) return;
      btn.disabled = true;
      btn.textContent = 'Adding…';
      try {
        const res = await fetch('/cart/add.js', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ items: toAdd.map((i) => ({ id: i.variantId, quantity: i.qty })) }),
        });
        if (!res.ok) throw new Error('Could not add items');
        el.classList.add('dn');
        setTimeout(() => {
          closeCheckSheet();
          location.href = '/cart';
        }, calm() ? 0 : 450);
      } catch {
        btn.disabled = false;
        btn.textContent = 'Add to cart';
      }
    });

    return el;
  };

  const buildItemsFromRecipe = (rec) => {
    if (!rec) return;
    const replaced = new Set(checkState.mode === 'mix' && rec.mx ? (rec.rp || []) : []);
    const list = [];
    if (checkState.mode === 'mix' && rec.mx) {
      list.push({
        ing: rec.mx[0].replace(/[-_]/g, ' '),
        name: 'Ready curry mix (third-party brand)',
        need: `${rec.mx[1]} ${rec.mx[2] || ''}`.trim(),
        price: 0,
        variantId: null,
        image: '',
        qty: 1,
        available: true,
        isMix: true,
      });
    }
    (rec.it || []).forEach(([key, qty, unit]) => {
      if (replaced.has(key)) return;
      list.push({
        ing: key.replace(/[-_]/g, ' '),
        name: 'Tap Change to pick from store',
        need: `${qty || ''} ${unit || ''}`.trim(),
        price: 0,
        variantId: null,
        image: '',
        qty: 1,
        available: true,
      });
    });
    checkState.items = list;
  };

  const renderCheckList = () => {
    const el = ensureCheckSheet();
    const listEl = $('[data-vf-list]', el);
    listEl.innerHTML = '<ul>' + checkState.items.map((it, i) => `
      <li class="vfr${it.qty === 0 ? ' no' : ''}" style="--i:${i}">
        <span class="vfi">
          ${it.image ? `<img src="${esc(it.image)}" alt="" width="52" height="52">` : `<span style="font-size:11px;font-weight:700;color:#5a6c61;text-align:center">${esc((it.ing || '').slice(0, 8))}</span>`}
          <i class="ck"></i>
        </span>
        <span class="vfn">
          <b>${esc(it.ing)}</b>
          <small>${esc(it.name)}</small>
          ${it.need ? `<em>${esc(it.need)}</em>` : ''}
          <button class="vfw" type="button" data-vf-change="${i}" aria-label="Change ${esc(it.ing)}">Change</button>
        </span>
        <span class="vfq">
          <strong>${it.price ? money(it.price * Math.max(1, it.qty)) : '—'}</strong>
          <span class="vfs">
            <button type="button" aria-label="One less ${esc(it.ing)}" data-vf-sub="${i}"><span class="ic" aria-hidden="true">&#xe32a;</span></button>
            <b>${it.qty}</b>
            <button type="button" aria-label="One more ${esc(it.ing)}" data-vf-add="${i}"><span class="ic" aria-hidden="true">&#xe3d4;</span></button>
          </span>
        </span>
      </li>
    `).join('') + '</ul>';

    let sum = 0;
    let count = 0;
    checkState.items.forEach((it) => {
      if (it.qty > 0 && it.variantId) {
        sum += (it.price || 0) * it.qty;
        count += it.qty;
      }
    });
    $('[data-vf-sum]', el).textContent = money(sum);
    $('[data-vf-count]', el).textContent = count === 1 ? '1 item ready' : `${count} items ready`;
    $('[data-vf-add-all]', el).disabled = count === 0;

    $$('[data-vf-sub]', listEl).forEach((b) => {
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.vfSub);
        checkState.items[idx].qty = Math.max(0, checkState.items[idx].qty - 1);
        renderCheckList();
      });
    });
    $$('[data-vf-add]', listEl).forEach((b) => {
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.vfAdd);
        checkState.items[idx].qty++;
        renderCheckList();
      });
    });
    $$('[data-vf-change]', listEl).forEach((b) => {
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.vfChange);
        checkState.replacingIdx = idx;
        const sInput = $('[data-vf-search]', el);
        sInput.value = checkState.items[idx].ing;
        sInput.focus();
        sInput.dispatchEvent(new Event('input'));
      });
    });
  };

  const openCheckSheet = (recipe) => {
    checkState.recipe = recipe;
    checkState.title = recipe.t;
    checkState.mode = recipe.mx ? 'mix' : 'scratch';
    buildItemsFromRecipe(recipe);

    const el = ensureCheckSheet();
    el.classList.remove('dn');
    $('[data-vf-sub]', el).textContent = `${recipe.t}${recipe.m ? ' · ' + recipe.m + ' min' : ''}`;
    const mxb = $('[data-vf-mxb]', el);
    if (recipe.mx) {
      mxb.hidden = false;
      mxb.classList.toggle('sc', checkState.mode === 'scratch');
      $('[data-vf-mx-title]', mxb).textContent = recipe.s || 'Cook it your way';
      $('[data-vf-mx-note]', mxb).textContent = 'Ready mix uses a third-party curry mix brand, or switch to From scratch.';
    } else {
      mxb.hidden = true;
    }
    const cookWrap = $('[data-vf-cook-wrap]', el);
    cookWrap.hidden = !(recipe.st && recipe.st.length);
    el.hidden = false;
    renderCheckList();
  };

  const closeCheckSheet = () => {
    const el = $('#k-check-v5');
    if (el) el.hidden = true;
  };

  const boot = () => {
    const wheel = $('[data-k-wheel]');
    if (!wheel) return;
    recipesUrl = wheel.dataset.recipesUrl || '';
    ensureSingaporeTab();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }

  window.KarthikaAIV5 = { openCheckSheet, openCookMode, findV5Recipe };
})();

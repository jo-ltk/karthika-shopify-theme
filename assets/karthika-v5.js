/* Karthika Supermarket — Version 5 behaviors (deferred)
   - Today's offers drop bar (once a day per visitor, real Shopify prices)
   - Cart bar truck progress sync & free-delivery scroll ring
   - Sign-in page email redirect to routes.storefront_login_url with login_hint + return_to
   - View Transition photo tagging for product photo grow
   Plain JS, no libraries. Respects prefers-reduced-motion. */
(() => {
  'use strict';

  const calm = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => [...p.querySelectorAll(s)];

  /* ---------- 1. Today's offers drop bar on Home (once per session, direct child of body) ---------- */
  const waitForImages = (imgs, maxMs = 1000) => new Promise((resolve) => {
    const pending = imgs.filter((img) => !img.complete);
    if (!pending.length) return resolve();
    let done = false;
    let left = pending.length;
    const finish = () => { if (!done) { done = true; resolve(); } };
    const timer = setTimeout(finish, maxMs);
    pending.forEach((img) => {
      const one = () => { left--; if (left <= 0) { clearTimeout(timer); finish(); } };
      img.addEventListener('load', one, { once: true });
      img.addEventListener('error', one, { once: true });
    });
  });

  const initOffersDrop = () => {
    const bar = $('[data-k-offers-drop]');
    if (!bar) return;

    const replay = /[?&]replay=1\b/.test(location.search);
    const key = 'karthika-offers-seen';
    if (replay) {
      try {
        sessionStorage.removeItem('karthika-open');
        sessionStorage.removeItem(key);
      } catch {}
    }

    const app = $('.k.app');
    const hasCart = app && app.classList.contains('has-cart');
    let seen = false;
    try { seen = sessionStorage.getItem(key) === '1'; } catch {}
    if (hasCart || (seen && !replay)) {
      bar.hidden = true;
      return;
    }

    // Move .ofd directly under <body> so no parent overflow/transform/filter/contain can clip falling products
    if (bar.parentElement !== document.body) {
      document.body.appendChild(bar);
    }
    // Mirror --kx on the bar if .k.app sets it (for desktop centered 390px view)
    const syncKx = () => {
      if (!app) return;
      const kx = getComputedStyle(app).getPropertyValue('--kx').trim();
      if (kx) bar.style.setProperty('--kx', kx);
    };
    syncKx();
    window.addEventListener('resize', syncKx, { passive: true });

    const markSeen = () => {
      try { sessionStorage.setItem(key, '1'); } catch {}
    };

    const showBar = async () => {
      if (app && app.classList.contains('has-cart')) {
        bar.hidden = true;
        return;
      }
      const imgs = $$('img', bar);
      await waitForImages(imgs, 1000);
      if (app && app.classList.contains('has-cart')) return;
      syncKx();
      bar.hidden = false;
      markSeen();
    };

    // Wait until opening finishes (lc-a / lc-b cleared), or 800ms after load when there is no opening
    const hadOpening = app && (app.classList.contains('lc-a') || app.classList.contains('lc-b') || !!$('.lch', app));
    if (hadOpening && !calm()) {
      let triggered = false;
      const fire = (delay) => {
        if (triggered) return;
        triggered = true;
        setTimeout(showBar, delay);
      };
      const obs = new MutationObserver(() => {
        if (!app.classList.contains('lc-a') && !app.classList.contains('lc-b')) {
          obs.disconnect();
          fire(800);
        }
      });
      obs.observe(app, { attributes: true, attributeFilter: ['class'] });
      // Safety fallback: show at 3.0s even if observer didn't fire
      setTimeout(() => { obs.disconnect(); fire(0); }, 3000);
    } else {
      setTimeout(showBar, calm() ? 0 : 800);
    }

    const closeBtn = $('[data-k-offers-close]', bar);
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        markSeen();
        bar.classList.add('go');
        setTimeout(() => { bar.hidden = true; }, calm() ? 0 : 750);
      });
    }

    const addBtn = $('[data-k-offers-add]', bar);
    if (addBtn) {
      addBtn.addEventListener('click', async () => {
        if (addBtn.disabled) return;
        const ids = (addBtn.dataset.variants || '').split(',').map((v) => v.trim()).filter(Boolean);
        if (!ids.length) return;
        const origText = addBtn.textContent;
        addBtn.disabled = true;
        addBtn.textContent = 'Adding…';
        try {
          const items = ids.map((id) => ({ id: Number(id) || id, quantity: 1 }));
          const res = await fetch('/cart/add.js', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ items }),
          });
          if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.description || 'Could not add offers');
          }
          markSeen();
          addBtn.textContent = 'Added!';
          bar.classList.add('go');
          setTimeout(() => { bar.hidden = true; }, calm() ? 0 : 600);
          const cRes = await fetch('/cart.js', { headers: { Accept: 'application/json' } });
          if (cRes.ok) {
            const c = await cRes.json();
            if (app) app.classList.toggle('has-cart', c.item_count > 0);
            $$('[data-k-count]').forEach((el) => {
              el.textContent = c.item_count;
              el.classList.toggle('show', c.item_count > 0);
            });
            const ca = $('.dk2 .ca');
            if (ca && c.item_count > 0) {
              ca.classList.remove('off0');
              const sumEl = $('[data-k-part="sum"] b', ca);
              if (sumEl) sumEl.textContent = '$' + (c.total_price / 100).toFixed(2);
            }
            const ctk = $('[data-k-truck]');
            if (ctk && c.item_count > 0) {
              const free = Number(ctk.dataset.free || 10000);
              const pct = free > 0 ? Math.min(100, (c.total_price * 100) / free) : 100;
              ctk.style.setProperty('--p', pct + '%');
              ctk.classList.toggle('ok', c.total_price > free);
              ctk.classList.remove('nil', 'dA', 'dB');
              void ctk.offsetWidth;
              ctk.classList.add('dA');
            }
            document.dispatchEvent(new CustomEvent('karthika:cart', { detail: c }));
            if (window.Karthika && typeof window.Karthika.refreshCart === 'function') {
              window.Karthika.refreshCart();
            }
          }
        } catch (e) {
          addBtn.disabled = false;
          addBtn.textContent = origText;
        }
      });
    }
  };

  /* ---------- 2. Cart bar truck sync & scroll ring ---------- */
  const initCartTruck = () => {
    const ctk = $('[data-k-truck]');
    const ca = $('.dk2 .ca');
    if (!ctk || !ca) return;
    let lastPct = parseFloat(ctk.style.getPropertyValue('--p')) || 0;
    let flip = false;

    const sync = (detail) => {
      const free = Number(ctk.dataset.free || 10000);
      const total = detail && typeof detail.total_price === 'number'
        ? detail.total_price
        : (window.Karthika && typeof window.Karthika.total === 'number' ? window.Karthika.total : null);
      const count = detail && typeof detail.item_count === 'number'
        ? detail.item_count
        : (window.Karthika && typeof window.Karthika.count === 'number' ? window.Karthika.count : null);

      if (total !== null) {
        const pct = free > 0 ? Math.max(0, Math.min(100, (total * 100) / free)) : 100;
        ctk.style.setProperty('--p', pct.toFixed(1) + '%');
        const ths = $('.ths', ca);
        if (ths) ths.style.setProperty('--p', pct.toFixed(1) + '%');
        ctk.classList.toggle('ok', free > 0 && total > free);
        if (Math.abs(pct - lastPct) > 0.5 && !calm()) {
          flip = !flip;
          ctk.classList.remove('dA', 'dB');
          void ctk.offsetWidth;
          ctk.classList.add(flip ? 'dA' : 'dB');
        }
        lastPct = pct;
      }
      if (count !== null) {
        ctk.classList.toggle('nil', count === 0);
      }
    };

    // Sync initial CSS variable onto .ths for the scroll ring
    const ths = $('.ths', ca);
    if (ths && !ths.style.getPropertyValue('--p')) {
      ths.style.setProperty('--p', ctk.style.getPropertyValue('--p') || '0%');
    }

    document.addEventListener('karthika:cart', (e) => sync(e.detail));

    // Also observe DOM changes on [data-k-part="sum"] when karthika.js updates the cart bar
    const sumEl = $('[data-k-part="sum"]', ca);
    if (sumEl && 'MutationObserver' in window) {
      const mo = new MutationObserver(() => {
        const cfp = $('.cfp', ca);
        if (cfp) {
          const p = cfp.style.getPropertyValue('--p');
          if (p) {
            ctk.style.setProperty('--p', p);
            if (ths) ths.style.setProperty('--p', p);
            ctk.classList.toggle('ok', cfp.classList.contains('ok'));
          }
        }
        ctk.classList.toggle('nil', ca.classList.contains('off0'));
      });
      mo.observe(sumEl, { childList: true, subtree: true, characterData: true });
    }
  };

  /* ---------- 3. Sign-in / Sign-up page form -> routes.storefront_login_url ---------- */
  const initLoginForm = () => {
    const form = $('[data-k-login-form]');
    if (!form) return;
    const input = $('input[type="email"]', form);
    const terms = $('[data-k-terms]', form);
    const err = $('[data-k-login-err]', form);
    const loginBase = form.dataset.loginUrl || '';
    const returnTo = new URLSearchParams(location.search).get('return_to') || form.dataset.returnTo || '/account';

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = (input?.value || '').trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (err) {
          err.textContent = 'Please enter a valid email address.';
          err.hidden = false;
        }
        input?.focus();
        return;
      }
      if (terms && !terms.checked) {
        if (err) {
          err.textContent = 'Please agree to the T & C and Privacy Policy.';
          err.hidden = false;
        }
        terms.focus();
        return;
      }
      if (err) err.hidden = true;
      if (!loginBase) return;
      const sep = loginBase.includes('?') ? '&' : '?';
      // Encode email alone, then add return_to=/account per shopify.dev docs
      const url = loginBase + sep + 'login_hint=' + encodeURIComponent(email) + '&return_to=' + encodeURIComponent(returnTo);
      location.href = url;
    });
  };

  /* ---------- 4. Product photo growing into product page (View Transitions) ---------- */
  const initProductTransition = () => {
    if (calm() || !('startViewTransition' in document)) return;
    let activeImg = null;
    document.addEventListener('click', (e) => {
      const card = e.target.closest('.pc a, a.pc');
      if (!card || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const img = $('img', card);
      if (!img) return;
      if (activeImg) activeImg.style.viewTransitionName = '';
      img.style.viewTransitionName = 'k-prod-hero';
      activeImg = img;
    }, true);
    const mainGalImg = $('.gal img, .pgr .gal .slot img');
    if (mainGalImg && document.body.dataset.template === 'product') {
      mainGalImg.style.viewTransitionName = 'k-prod-hero';
    }
  };

  const boot = () => {
    initOffersDrop();
    initCartTruck();
    initLoginForm();
    initProductTransition();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();

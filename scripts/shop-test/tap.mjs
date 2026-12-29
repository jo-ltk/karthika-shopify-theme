// Taps one of every kind of button on every kind of page and writes down whether anything happened.
// node tap.mjs <engine> <out.json> [base]
import { createRequire } from 'module'; import fs from 'fs';
const pw = createRequire(process.env.PW_FROM || import.meta.url)('playwright');
const [engine = 'chromium', out = 'tap.json', base = 'http://127.0.0.1:9294'] = process.argv.slice(2);
const urls = ['/', '/collections', '/collections/all', '/collections/types?q=Fresh+Fruits', '/collections/all?view=specials', '/collections/all?view=season', '/products/fresh-oranges', '/products/basmati-rice', '/search', '/search?type=product&q=fresh', '/search?type=product&q=zzzz', '/search?view=wishlist', '/search?view=list', '/search?view=account', '/search?view=buy-again', '/cart', '/pages/contact', '/pages/contact?view=faqs', '/pages/contact?view=recipe', '/pages/contact?view=festival-box', '/nope'];
const b = await pw[engine].launch(), rows = [], q = urls.filter((x) => !process.env.PAGE || x === process.env.PAGE);
const ID = 15396312481866;
const snap = () => { const a = document.activeElement; return [location.href, document.body.innerHTML.length, scrollY, document.querySelectorAll('[aria-pressed=true],[aria-checked=true],.on,[open]').length, [...document.querySelectorAll('[aria-pressed],[aria-checked]')].map((e) => (e.getAttribute('aria-pressed') || e.getAttribute('aria-checked'))[0]).join(''), [...document.querySelectorAll('[hidden]')].length, [...document.querySelectorAll('[open]')].length, a && a.tagName + a.name, document.body.innerText.length].join('|'); };
await Promise.all([1, 2, 3, 4, 5].map(async () => {
  const c = await b.newContext({ ignoreHTTPSErrors: true, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
  await c.addInitScript(() => { try { sessionStorage.setItem('karthika-open', '1'); } catch {} });
  const p = await c.newPage(); let errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
  const open = async (u) => { await p.goto(base + u, { waitUntil: 'load' }); if (p.url().includes('/password')) { console.error('STOP: password page'); process.exit(3); } await p.waitForTimeout(250); };
  while (q.length) {
    const u = q.shift();
    const fill = async () => { if (u.includes('view=wishlist')) { await open('/search'); await p.evaluate(() => localStorage.setItem('karthika_wishlist', JSON.stringify(['fresh-oranges']))); } if (u !== '/cart') return; await open('/'); await p.evaluate(async () => { const v = document.querySelector('.pc[data-variant]').dataset.variant; await fetch('/cart/add.js', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: +v, quantity: 2 }) }); }); };
    await fill();
    await open(u);
    const list = await p.evaluate(() => { const kinds = new Set(), r = []; [...document.querySelectorAll('button,summary,[data-k-dish],[data-k-sheet],label:has(input[type=radio]),label:has(input[type=file])')].forEach((e, i) => { const x = e.getBoundingClientRect(); if (!x.width || e.disabled || e.closest('[hidden]')) return; const k = e.tagName + e.className + Object.keys(e.dataset).join() + (e.closest('section,form,.tb2,.dk2')?.className || ''); if (kinds.has(k)) return; kinds.add(k); e.dataset.tapNo = i; r.push({ i, name: (e.getAttribute('aria-label') || e.innerText || e.className).trim().replace(/\s+/g, ' ').slice(0, 50), w: Math.round(x.width), h: Math.round(x.height), type: e.type || '' }); }); return r; });
    for (const x of list) {
      errs = [];
      try {
        await fill(); await open(u);
        const el = p.locator('button,summary,[data-k-dish],[data-k-sheet],label:has(input[type=radio]),label:has(input[type=file])').nth(x.i);
        await el.scrollIntoViewIfNeeded({ timeout: 2500 });
        const was = await p.evaluate(snap); let net = 0; const on = () => net++; p.on('request', on);
        let how = 'tap'; try { await el.tap({ timeout: 2500 }); } catch (e) { how = 'COVERED ' + (String(e).match(/<[^>]+>[^<]*?intercepts/) || [''])[0].slice(0, 90); }
        await p.waitForTimeout(450); const now = await p.evaluate(snap).catch(() => 'moved'); p.off('request', on);
        rows.push({ page: u, ...x, how, changed: was !== now, net, to: p.url().replace(base, ''), toast: await p.locator('.tst').first().innerText({ timeout: 50 }).catch(() => ''), errs });
      } catch (e) { rows.push({ page: u, ...x, how: 'FAIL ' + String(e).slice(0, 100), changed: false, net: 0, errs }); }
    }
  }
}));
await b.close(); fs.writeFileSync(out, JSON.stringify(rows, null, 1));
const bad = rows.filter((r) => !r.changed && !r.net || r.how !== 'tap' || r.errs.length); console.log(engine, rows.length, 'buttons tapped,', bad.length, 'to look at');
bad.forEach((r) => console.log(' ', r.page, '|', r.name, '|', r.how, '| changed', r.changed, '| net', r.net, r.errs.join(';')));
rows.filter((r) => r.w < 24 || r.h < 24).forEach((r) => console.log('  small', r.page, r.name, r.w + 'x' + r.h));

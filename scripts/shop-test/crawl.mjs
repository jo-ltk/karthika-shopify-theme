// Follows every link from Home and writes down what is broken.
// node crawl.mjs <chromium|webkit> <out.json> [base]      NODE_PATH must hold playwright
import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire(process.env.PW_FROM || import.meta.url);
const pw = require('playwright');
const [engine = 'chromium', out = 'crawl.json', base = 'http://127.0.0.1:9293'] = process.argv.slice(2);
const LIMIT = 110, WORKERS = +process.env.WORKERS || 4;
const browser = await pw[engine].launch();
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
await ctx.addInitScript(() => { try { sessionStorage.setItem('karthika-open', '1'); } catch {} });
const seeds = ['/', '/pages/contact?view=help', '/pages/contact?view=faqs', '/pages/contact?view=delivery', '/pages/contact?view=points', '/pages/contact?view=coin-deposit', '/pages/contact?view=restaurant', '/pages/contact?view=recipe', '/pages/contact?view=festival-box', '/pages/contact?view=about-us', '/pages/contact?view=brands', '/pages/contact?view=terms', '/pages/contact?view=privacy', '/blogs/news', '/search?type=product&q=rice', '/search?type=product&q=zzzz', '/this-page-does-not-exist', '/collections/festive-picks', '/policies/privacy-policy'];
/* one item in the cart, so the full cart page is tested too */
{ const p = await ctx.newPage(); await p.goto(base + '/products/fresh-curd', { waitUntil: 'load' }); await p.evaluate(async () => { const v = (await (await fetch('/products/fresh-curd.js')).json()).variants[0].id; await fetch('/cart/add.js', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: v, quantity: 2 }) }); }); await p.close(); }
const queue = [], seen = new Map(), pages = {};
const key = (u) => { const x = new URL(u, base); x.hash = ''; ['pr_prod_strat', 'pr_rec_id', 'pr_ref_pid', 'pr_rec_pid', 'pr_seq', '_pos', '_sid', '_ss', '_psq', '_fid'].forEach((k) => x.searchParams.delete(k)); return x.pathname + x.search; };
const add = (u, from) => { const k = key(u); if (seen.has(k)) return; seen.set(k, from); if (/^\/(checkout|customer_authentication|account|cdn|services|admin|password)(\/|$|\?)/.test(k)) return;
  /* this page asks a locked Shopify address and can end the preview session: visited last, alone */
  if (/data-sharing-opt-out/.test(k)) return; if (/filter\.|sort_by|page=/.test(k) && from !== '/') return; queue.push(k); };
seeds.forEach((s) => add(s, 'seed'));
const look = async () => {
  const p = await ctx.newPage();
  while (true) {
    const u = queue.shift();
    if (!u) { if (!busy) break; await p.waitForTimeout(200); continue; }
    if (Object.keys(pages).length >= LIMIT) break;
    busy++; const log = [], bad = [];
    const onC = (m) => m.type() === 'error' && log.push(m.text().slice(0, 220));
    const onE = (e) => log.push('EXC ' + String(e).slice(0, 220));
    const onR = (r) => { if (r.status() >= 400 && r.url() !== p.url()) bad.push(r.status() + ' ' + r.url().slice(0, 160)); };
    p.on('console', onC); p.on('pageerror', onE); p.on('response', onR);
    try {
      let r = await p.goto(base + u, { waitUntil: 'load', timeout: 30000 });
      if (r && r.status() >= 500) { await p.waitForTimeout(800); log.length = 0; bad.length = 0; r = await p.goto(base + u, { waitUntil: 'load', timeout: 30000 }); }
      await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } await new Promise((r) => setTimeout(r, 500)); });
      const d = await p.evaluate(() => {
        const vis = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden'; };
        const nm = (e) => (e.getAttribute('aria-label') || e.innerText || e.title || '').trim().replace(/\s+/g, ' ').slice(0, 60);
        const all = (q) => [...document.querySelectorAll(q)];
        const text = document.body.innerText;
        return {
          title: document.title.replace(/\s+/g, ' ').trim(), desc: document.querySelector('meta[name=description]')?.content || '', canon: document.querySelector('link[rel=canonical]')?.href || '', h1: all('h1').map((e) => e.innerText.trim()),
          links: all('a[href]').map((a) => ({ h: a.getAttribute('href'), u: a.href, t: nm(a), v: vis(a), d: a.dataset.kDish || a.dataset.kSheet !== undefined && 'sheet' || a.dataset.kPanel || a.dataset.kVideo !== undefined && 'video' || '' })),
          buttons: all('button,[role=button],input[type=submit]').filter(vis).map((b) => nm(b) || '(no name) ' + b.outerHTML.slice(0, 90)),
          noimg: all('img').filter((i) => i.complete && !i.naturalWidth && i.getAttribute('src')).map((i) => i.src.slice(0, 160)),
          nosize: all('img').filter((i) => !i.getAttribute('width') || !i.getAttribute('height')).map((i) => i.src.slice(0, 120)),
          empty: all('.slot,.ps,.rd,.ci,.dpx').filter((e) => vis(e) && !e.querySelector('img') && e.tagName !== 'IMG' && !e.closest('[aria-hidden=true]') && !e.innerText.trim()).map((e) => (e.closest('section,.pc,a')?.innerText || '').slice(0, 60).replace(/\s+/g, ' ')),
          standin: all('.slot').filter((e) => vis(e) && !e.querySelector('img') && e.innerText.trim()).map((e) => (e.closest('.pc,a,section')?.innerText || '').slice(0, 60).replace(/\s+/g, ' ')),
          square: (text.match(/\[[^\]\n]{2,80}\]/g) || []).slice(0, 10),
          cut: all('h1,h2,h3,a,b,span,p,button,strong,small,em').filter((e) => { const s = getComputedStyle(e); return vis(e) && e.innerText?.trim() && !e.closest('[aria-hidden=true],.kx-tick,.ofr,.hint') && /hidden|clip/.test(s.overflowX) && e.scrollWidth > e.clientWidth + 2 && s.display !== 'inline'; }).map((e) => e.className + ': ' + e.innerText.trim().slice(0, 60)).slice(0, 15),
          wide: document.documentElement.scrollWidth - innerWidth, err: /Liquid error|Translation missing/i.test(document.body.innerHTML), ph: text.match(/lorem|text needed|placeholder|coming soon|TODO/gi) || [],
        };
      });
      if (key(p.url()).startsWith('/password')) { console.error('STOP: the preview session ended at ' + u + '. Restart the preview. Results are not valid.'); process.exit(3); }
      pages[u] = { status: r?.status(), from: seen.get(u), final: key(p.url()), log: [...new Set(log)], bad: [...new Set(bad)], ...d };
      d.links.forEach((l) => { if (l.u.startsWith(base) && !l.h.startsWith('#')) add(l.u, u); });
    } catch (e) { pages[u] = { status: 0, from: seen.get(u), fail: String(e).slice(0, 200), log, bad, links: [], buttons: [] }; }
    p.off('console', onC); p.off('pageerror', onE); p.off('response', onR);
    busy--;
  }
  await p.close();
};
let busy = 0;
await Promise.all(Array.from({ length: WORKERS }, look));
await browser.close();
fs.writeFileSync(out, JSON.stringify({ engine, pages, left: queue.length, linked: [...seen] }, null, 1));
console.log(engine, Object.keys(pages).length, 'pages, not visited', queue.length);

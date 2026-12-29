// Lighthouse mobile, several runs, one after another (never at the same time: that would spoil the numbers).
// node speed.mjs <out.json> <base> <runs>
import { createRequire } from 'module'; import fs from 'fs'; import { pathToFileURL } from 'url';
const req = createRequire(process.env.PW_FROM || import.meta.url), pw = req('playwright');
const lighthouse = (await import(pathToFileURL(req.resolve('lighthouse')).href)).default, { launch } = await import(pathToFileURL(req.resolve('chrome-launcher')).href);
const [out, base, runs = 3] = process.argv.slice(2);
const pages = { home: '/', collection: '/collections/types?q=Fresh+Fruits', product: '/products/fresh-oranges', cart: '/cart' };
const up = await fetch(base + '/'); if (up.status !== 200 || up.url.includes('/password')) { console.error('STOP: the preview answers ' + up.status); process.exit(3); }
const pj = await (await fetch(base + '/products/fresh-oranges.js')).json();
const add = await fetch(base + '/cart/add.js', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: pj.variants[0].id, quantity: 2 }) });
const cookie = (add.headers.getSetCookie?.() || []).map((c) => c.split(';')[0]).filter((c) => /^cart/.test(c)).join('; ');
const res = {}, med = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
for (const [n, u] of Object.entries(pages)) { res[n] = [];
  for (let i = 0; i < +runs; i++) { const c = await launch({ chromePath: pw.chromium.executablePath(), chromeFlags: ['--headless=new', '--no-first-run', ...(base.startsWith('https') ? ['--ignore-certificate-errors'] : [])] });
    const { lhr } = await lighthouse(base + u, { port: c.port, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'seo', 'best-practices'], ...(n === 'cart' ? { extraHeaders: { Cookie: cookie } } : {}) }); try { await c.kill(); } catch {}
    const a = lhr.audits, v = (k) => Math.round(a[k]?.numericValue ?? -1), s = (k) => Math.round((lhr.categories[k]?.score || 0) * 100);
    res[n].push({ url: lhr.finalDisplayedUrl, perf: s('performance'), a11y: s('accessibility'), seo: s('seo'), bp: s('best-practices'), fcp: v('first-contentful-paint'), lcp: v('largest-contentful-paint'), tbt: v('total-blocking-time'), cls: +(a['cumulative-layout-shift'].numericValue || 0).toFixed(3), si: v('speed-index'), ttfb: v('server-response-time'), kb: Math.round(v('total-byte-weight') / 1024), reqs: a['network-requests']?.details?.items?.length });
    if (i === 0) fs.writeFileSync(out.replace('.json', '-' + n + '-full.json'), JSON.stringify(lhr)); }
  const m = {}; for (const k of Object.keys(res[n][0])) if (k !== 'url') m[k] = med(res[n].map((r) => r[k])); console.log(n, JSON.stringify(m), 'perf runs', res[n].map((r) => r.perf).join('/'), res[n][0].url); }
fs.writeFileSync(out, JSON.stringify(res, null, 1));

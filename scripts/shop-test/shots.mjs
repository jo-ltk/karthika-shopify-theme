// Pictures of pages. node shots.mjs <engine> <outdir> <base> <width> name=url ...
import { createRequire } from 'module'; import fs from 'fs';
const pw = createRequire(process.env.PW_FROM || import.meta.url)('playwright');
const [engine, dir, base, width, ...list] = process.argv.slice(2);
fs.mkdirSync(dir, { recursive: true });
const b = await pw[engine].launch(), c = await b.newContext({ ignoreHTTPSErrors: true, viewport: { width: +width, height: 844 }, deviceScaleFactor: 1, hasTouch: true, reducedMotion: 'reduce' });
const q = [...list];
await Promise.all([1, 2, 3].map(async () => { const p = await c.newPage(); while (q.length) { const [n, ...u] = q.shift().split('='); try { await p.goto(base + u.join('='), { waitUntil: 'load' }); if (p.url().includes('/password')) { console.error('STOP: password page'); process.exit(3); }
  await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); } scrollTo(0, 0); await new Promise((r) => setTimeout(r, 400)); });
  await p.screenshot({ path: `${dir}/${n}.png`, fullPage: true }); } catch (e) { console.log(n, String(e).slice(0, 120)); } } }));
await b.close(); console.log('done', list.length);

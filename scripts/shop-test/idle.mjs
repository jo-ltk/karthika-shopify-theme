// How busy is the phone while nobody touches Home? node idle.mjs <base>  (CPU 4x slower)
import { createRequire } from 'module'; const pw = createRequire(process.env.PW_FROM || import.meta.url)('playwright');
const base = process.argv[2] || 'http://127.0.0.1:9294', path = process.argv[3] || '/';
const tests = JSON.parse(process.env.TESTS || '{"as it is":""}');
const b = await pw.chromium.launch();
for (const [name, css] of Object.entries(tests)) {
  const c = await b.newContext({ ignoreHTTPSErrors: true, viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }); await c.addInitScript(() => { try { sessionStorage.setItem('karthika-open', '1'); } catch {} });
  const p = await c.newPage(); await p.goto(base + path, { waitUntil: 'load' }); if (css) await p.addStyleTag({ content: css }); await p.waitForTimeout(2500);
  const s = await c.newCDPSession(p); await s.send('Performance.enable'); await s.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const m = async () => Object.fromEntries((await s.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value])); const a = await m(); await p.waitForTimeout(4000); const z = await m();
  const d = (k) => Math.round((z[k] - a[k]) / (z.Timestamp - a.Timestamp) * 100);
  const frames = await p.evaluate(() => new Promise((r) => { let n = 0, last = performance.now(), worst = 0; const t0 = last; const f = (t) => { worst = Math.max(worst, t - last); last = t; n++; if (t - t0 < 1500) requestAnimationFrame(f); else r([Math.round(n / 1.5), Math.round(worst)]); }; requestAnimationFrame(f); }));
  console.log(name.padEnd(26), 'busy', d('TaskDuration') + '%', 'script', d('ScriptDuration') + '%', 'style', d('RecalcStyleDuration') + '%', 'layout', d('LayoutDuration') + '%', 'frames/s', frames[0], 'worst', frames[1] + 'ms', 'running', await p.evaluate(() => document.getAnimations().filter((x) => x.playState === 'running').length));
  await c.close();
}
await b.close();

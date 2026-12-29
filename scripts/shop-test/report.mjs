// Short summary of one or more crawl files
import fs from 'fs';
for (const f of process.argv.slice(2)) {
  const { engine, pages } = JSON.parse(fs.readFileSync(f)); const g = {};
  const put = (k, v, u) => { ((g[k] ||= {})[v] ||= []).push(u); };
  for (const [u, p] of Object.entries(pages)) {
    if (p.status !== 200) put('status ' + p.status, u + '  from ' + p.from + (p.fail ? ' ' + p.fail : ''), '');
    (p.log || []).forEach((x) => put('console', x, u)); (p.bad || []).forEach((x) => put('failed request', x, u));
    p.links.filter((l) => /^#?$/.test(l.h) || /javascript:/.test(l.h)).forEach((l) => put('dead link', l.t + ' [' + l.d + ']', u));
    for (const k of ['noimg', 'empty', 'standin', 'square', 'cut', 'ph', 'nosize']) (p[k] || []).forEach((x) => put(k, x, u));
    p.buttons.filter((b) => b.startsWith('(no name)')).forEach((b) => put('no name', b, u));
    if (p.wide > 0) put('sideways', p.wide + 'px', u); if (p.err) put('liquid error', 'x', u);
    if (p.h1 && p.h1.length !== 1) put('h1', p.h1.length + ': ' + p.h1.join(' / '), u); if (p.status === 200 && !p.desc) put('no description', '-', u);
  }
  console.log('\n######', engine, Object.keys(pages).length);
  for (const [k, v] of Object.entries(g)) { console.log('\n== ' + k); for (const [x, us] of Object.entries(v).slice(0, 25)) console.log('  ' + x + (us[0] ? '   (' + us.length + ') ' + us.slice(0, 3).join(' ') : '')); }
}

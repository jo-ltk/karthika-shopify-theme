// A small https door in front of the local preview. Safari (WebKit) sends the cart cookie only over https,
// and the files are compressed and remembered like on the real store.
// node https.mjs <folder with key.pem and cert.pem> [port] [preview]
import https from 'https'; import http from 'http'; import fs from 'fs'; import zlib from 'zlib';
const [dir, port = '9443', to = '127.0.0.1:9294'] = process.argv.slice(2), me = '127.0.0.1:' + port, agent = new http.Agent({ keepAlive: true, maxSockets: 200 }), kept = new Map();
const swap = (s, a, b) => s.replaceAll('http://' + a, 'https://' + b).replaceAll('http:\\/\\/' + a, 'https:\\/\\/' + b).replaceAll(a, b);
const Q = zlib.constants.BROTLI_PARAM_QUALITY;
https.createServer({ key: fs.readFileSync(dir + '/key.pem'), cert: fs.readFileSync(dir + '/cert.pem') }, (q, a) => {
  const file = q.method === 'GET' && /^\/cdn\/.*([?&]v=|\.min\.js|-[0-9a-f]{8}\.)/.test(q.url), name = q.url + (q.headers.accept || '') + (/br/.test(q.headers['accept-encoding'] || '') ? 'br' : ''), old = file && kept.get(name);
  if (old) { a.writeHead(200, old.head); return a.end(old.body); }
  const h = { ...q.headers, host: to }; delete h['accept-encoding']; if (file) { delete h['if-none-match']; delete h['if-modified-since']; delete h.range; }
  for (const k of ['origin', 'referer']) if (h[k]) h[k] = h[k].replaceAll('https://' + me, 'http://' + to);
  const r = http.request({ agent, host: to.split(':')[0], port: to.split(':')[1], method: q.method, path: q.url, headers: h }, (s) => {
    const o = { ...s.headers }, type = o['content-type'] || '', text = /text|javascript|json|svg|xml/.test(type) && !/event-stream/.test(type) && ![204, 304].includes(s.statusCode) && !o['content-encoding'];
    if (o.location) o.location = swap(o.location, to, me);
    delete o['transfer-encoding']; delete o.connection; delete o['keep-alive']; delete o['content-security-policy'];
    if (!text && !file) { a.writeHead(s.statusCode, o); return s.pipe(a); }
    const all = []; s.on('data', (d) => all.push(d)); s.on('end', () => {
      let body = Buffer.concat(all); delete o['content-length'];
      if (text) {
        body = Buffer.from(swap(body.toString('utf8'), to, me));
        if (/br/.test(q.headers['accept-encoding'] || '')) { body = zlib.brotliCompressSync(body, { params: { [Q]: file ? 9 : 4 } }); o['content-encoding'] = 'br'; o.vary = 'Accept-Encoding'; }
      }
      o['content-length'] = body.length;
      if (file && s.statusCode === 200) { delete o['set-cookie']; o['cache-control'] = 'public, max-age=31536000'; kept.set(name, { head: o, body }); }
      a.writeHead(s.statusCode, o); a.end(body);
    });
  });
  r.on('error', () => { if (!a.headersSent) a.writeHead(502); a.end(); }); a.on('close', () => { if (!a.writableFinished) r.destroy(); }); q.pipe(r);
}).listen(+port, '127.0.0.1', () => console.log('https://' + me + ' -> ' + to));

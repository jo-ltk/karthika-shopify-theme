// Talks to the DEMO store through `shopify store execute`. Run `shopify store auth` first.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export const STORE = 'karthika-demo-cjracfc7.myshopify.com';
const CLI = process.env.SHOPIFY_CLI_JS || path.join(process.env.APPDATA || '', 'npm/node_modules/@shopify/cli/bin/run.js');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'demo-'));

export function gql(query, variables = {}, write = false) {
  const q = path.join(tmp, 'q.graphql'), v = path.join(tmp, 'v.json'), out = path.join(tmp, 'out.json');
  fs.writeFileSync(q, query); fs.writeFileSync(v, JSON.stringify(variables)); fs.rmSync(out, { force: true });
  const args = [CLI, 'store', 'execute', '--store', STORE, '--query-file', q, '--variable-file', v, '--output-file', out, '--json'];
  if (write) args.push('--allow-mutations');
  try { execFileSync(process.execPath, args, { stdio: ['ignore', 'pipe', 'pipe'] }); }
  catch (e) { throw new Error(String(e.stderr || e.stdout || e.message).slice(0, 1500)); }
  const res = JSON.parse(fs.readFileSync(out, 'utf8'));
  return res.data ?? res;
}

export const check = () => {
  const { shop } = gql('{ shop { myshopifyDomain currencyCode } }');
  if (shop.myshopifyDomain !== STORE) throw new Error('STOP: this is not the demo store: ' + shop.myshopifyDomain);
  return shop;
};

/** every node of a connection */
export function all(field, pick, query = '') {
  const out = []; let after = null;
  do {
    const d = gql(`query($after: String, $query: String) { ${field}(first: 250, after: $after, query: $query) { nodes { ${pick} } pageInfo { hasNextPage endCursor } } }`, { after, query: query || null });
    out.push(...d[field].nodes); after = d[field].pageInfo.hasNextPage ? d[field].pageInfo.endCursor : null;
  } while (after);
  return out;
}

/** runs the same mutation for many inputs, several in one request. `make(i)` gives [signature, call] with variables named after i */
export function batch(items, size, types, field) {
  const results = [];
  for (let at = 0; at < items.length; at += size) {
    const part = items.slice(at, at + size), sig = [], body = [], vars = {};
    part.forEach((item, i) => {
      for (const [name, type] of Object.entries(types)) { sig.push(`$${name}${i}: ${type}`); vars[name + i] = item[name]; }
      body.push(`a${i}: ${field(i)}`);
    });
    const d = gql(`mutation(${sig.join(', ')}) { ${body.join('\n')} }`, vars, true);
    part.forEach((item, i) => {
      const r = d['a' + i];
      if (r.userErrors?.length) throw new Error(JSON.stringify(r.userErrors) + ' for ' + JSON.stringify(item).slice(0, 200));
      results.push(r);
    });
    process.stdout.write(`  ${Math.min(at + size, items.length)}/${items.length}\r`);
  }
  console.log();
  return results;
}

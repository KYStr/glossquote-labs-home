import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { overlay, readPackage } from './build.mjs';

const pins = JSON.parse(fs.readFileSync(new URL('./pins.json', import.meta.url)));
const old = { cuts:301, labels:308, tiles:302 };
const sites = 'agenda cuts grades labels printsize reading restock rota subscriptions tiles'.split(' ');
assert.deepEqual(Object.keys(pins).sort(), sites);
const input = process.argv[2];
const output = process.argv[3];
assert(input && output, 'Pass the release source and built directories');

for (const site of sites) {
  test(site, () => {
    const before = readPackage(path.join(input, pins[site].dir, 'dist-production'));
    const after = readPackage(path.join(output, site, 'dist-production'));
    assert.throws(() => overlay(site, {...before, extra:Buffer.alloc(0)}), /baseline drift/);
    assert.throws(() => overlay(site, {...before, _headers:Buffer.alloc(0)}), /baseline drift/);
    const { _redirects: previous, ...source } = before;
    const { _redirects: current, ...result } = after;
    assert.deepEqual(result, source);
    assert.deepEqual({...after}, overlay(site, before));
    if (old[site]) assert.equal(current.toString(), previous.toString() + '/en /en/index.html 301\n');
    else assert.equal(previous, undefined);
    const rules = current.toString().trimEnd().split('\n').map(line => line.split(' '));
    assert.equal(rules.length, 3);
    assert.deepEqual(rules.map(r => r[0]).sort(), ['/', '/en', '/en/']);
    for (const [from, to, code, ...extra] of rules) {
      assert.equal(extra.length, 0);
      assert.equal(code, String(from === '/en' ? 301 : old[site] ?? 301));
      assert.equal(to, from === '/' ? '/index.html' : '/en/index.html');
      assert(result[to.slice(1)].length > 0);
    }
  });
}

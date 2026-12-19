import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const pins = JSON.parse(fs.readFileSync(new URL('./pins.json', import.meta.url)));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const digests = files => Object.fromEntries(Object.entries(files).map(([f,b]) => [f,hash(b)]));

export function readPackage(root, prefix = '') {
  const files = Object.create(null);
  assert(fs.lstatSync(root).isDirectory());
  for (const item of fs.readdirSync(root, { withFileTypes: true })) {
    const file = path.join(root, item.name);
    const name = prefix + item.name;
    if (item.isDirectory()) Object.assign(files, readPackage(file, name + '/'));
    else {
      assert(item.isFile(), 'Expected a regular file');
      files[name] = fs.readFileSync(file);
    }
  }
  return files;
}

export function overlay(site, files) {
  assert(Object.hasOwn(pins, site));
  assert.deepEqual(digests(files), pins[site].h, site + ' baseline drift');
  const en = '/en /en/index.html 301\n';
  const rules = files._redirects
    ? files._redirects.toString() + en
    : '/ /index.html 301\n' + en + '/en/ /en/index.html 301\n';
  return { ...files, _redirects: Buffer.from(rules) };
}

export function build(input, output) {
  const packages = Object.entries(pins).map(([site, {dir}]) => {
    const source = readPackage(path.join(input, dir, 'dist-production'));
    return [site, overlay(site, source)];
  });
  fs.mkdirSync(output);
  const manifest = {};
  for (const [site, files] of packages) {
    const root = path.join(output, site, 'dist-production');
    for (const [name, bytes] of Object.entries(files)) {
      const dest = path.join(root, name);
      fs.mkdirSync(path.dirname(dest), {recursive:true});
      fs.writeFileSync(dest, bytes, {flag:'wx'});
    }
    manifest[site] = digests(readPackage(root));
    assert.deepEqual(manifest[site], digests(files));
  }
  fs.writeFileSync(path.join(output, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', {flag:'wx'});
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  assert.equal(process.argv.length, 4, 'Expected tool-projects directory and fresh output path');
  build(...process.argv.slice(2));
}

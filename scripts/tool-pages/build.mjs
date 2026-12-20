import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dateHtml, imageHtml, dateChecker, dateContract } from './content.mjs';
import { calendarHtml, calendarApp, calendarChecks } from './calendar.mjs';
import { verify } from './verify.mjs';

const repo = fileURLToPath(new URL('../../', import.meta.url));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const asJson = value => JSON.stringify(value, null, 2) + '\n';

const tools = [
  {
    id: 'date', slug: 'date-calculator', tree: 'e266742f11a89da43898bd7c1d7dcec0f62405ba',
    before: '42a57976f47d126ee2ef7cd008039c35565254f617ef51a4abde3b4f48c0a226',
    args: ['--production','--cloudflare','--site-url','https://date.glossquote.com/'],
    patches: {
      'public/index.html': text => calendarHtml(dateHtml(text), 'zh-Hant'),
      'public/en/index.html': text => calendarHtml(text, 'en'),
      'public/js/app.mjs': calendarApp,
      'scripts/check.mjs': dateChecker,
      'test/ui-contract.test.mjs': dateContract,
      'test/app-interactions.test.mjs': calendarChecks
    }
  },
  {
    id: 'images', slug: 'image-resizer', tree: '9d91c1c95da756808bfe6d2534a08f3730418c89',
    before: '1a1dc9c80592245e73a4d7ed3d01c17a3dfdcae8371752ba685ec1b4964d61f3',
    args: ['--release','--site=https://images.glossquote.com'],
    patches: {'public/index.html': imageHtml}
  }
];

// Use Git blobs to preserve mixed line endings independently of checkout settings.
function git(args, input) {
  return execFileSync('git', ['--no-optional-locks', ...args], {cwd:repo, input, windowsHide:true});
}
function sourceFiles({tree,slug}) {
  assert.equal(git(['rev-parse','HEAD:sources/legacy/' + slug]).toString().trim(), tree);
  const entries = git(['ls-tree','-r','-z',tree]).toString().split('\0').filter(Boolean).map(entry => {
    const match = /^100644 blob ([0-9a-f]{40})\t([a-zA-Z0-9._/-]+)$/.exec(entry);
    assert.ok(match, 'Only fixed regular files are supported');
    const [,hash,file] = match;
    assert.ok(file.split('/').every(segment => segment && !['.', '..', '.git'].includes(segment)));
    return {file,hash};
  });
  const bytes = git(['cat-file','--batch'], entries.map(e => e.hash + '\n').join(''));
  let cursor = 0;
  for (const entry of entries) {
    const end = bytes.indexOf(10,cursor);
    assert.notEqual(end,-1);
    const [hash,type,size] = bytes.toString('ascii',cursor,end).split(' ');
    assert.equal(hash,entry.hash);
    assert.equal(type,'blob');
    cursor = end + 1;
    entry.body = bytes.subarray(cursor,cursor + Number(size));
    cursor += entry.body.length;
    assert.equal(entry.body.length,Number(size));
    assert.equal(bytes[cursor++],10);
  }
  assert.equal(bytes.length,cursor);
  return entries;
}

function populate(root, files, patches) {
  mkdirSync(root);
  for (const {file,body} of files) {
    const dest = join(root,file);
    mkdirSync(dirname(dest),{recursive:true});
    const data = Object.hasOwn(patches,file) ? patches[file](body.toString('utf8')) : body;
    writeFileSync(dest, data, {flag:'wx'});
  }
  for(const name of Object.keys(patches)) assert.ok(files.some(f => f.file === name));
}

function hashes(dir, prefix = '') {
  const result = {};
  for (const entry of readdirSync(dir,{withFileTypes:true})) {
    const path = join(dir,entry.name), name = prefix + entry.name;
    if (entry.isDirectory()) Object.assign(result,hashes(path,name + '/'));
    else {
      assert.ok(entry.isFile());
      result[name] = sha(readFileSync(path));
    }
  }
  return result;
}

assert.ok(process.argv.length === 3, 'Usage: node scripts/tool-pages/build.mjs <new-directory>');
const dest = resolve(process.argv[2]);
mkdirSync(dest); // Deliberately fail if the target exists.
const manifest = {};
for (const tool of tools) {
  const files = sourceFiles(tool);
  const base = join(dest,tool.id + '-baseline'), after = join(dest,tool.id);
  const run = (cwd,args) => execFileSync(process.execPath,args,{cwd,stdio:'inherit',windowsHide:true});
  populate(base,files,{});
  run(base,['scripts/build.mjs',...tool.args]);
  const input = hashes(join(base,'dist'));
  assert.equal(input['index.html'],tool.before,'Pinned production input does not match');
  populate(after,files,tool.patches);
  run(after,['scripts/check.mjs']);
  run(after,tool.id === 'images' ? ['--test','test/*.test.mjs'] : ['--test']);
  run(after,['scripts/build.mjs',...tool.args]);
  if (tool.id === 'images') run(after,['scripts/verify-release.mjs']);
  const output = hashes(join(after,'dist'));
  assert.deepEqual(Object.keys(input).sort(), Object.keys(output).sort());
  const changed = tool.id === 'date' ? ['en/index.html', 'index.html', 'js/app.mjs'] : ['index.html'];
  assert.deepEqual(Object.keys(input).filter(k => input[k] !== output[k]).sort(), changed);
  await verify(tool.id, base, after);
  manifest[tool.id] = {tree:tool.tree,input,output};
  console.log(tool.id + ' checked ' + Object.keys(output).length + ' files, index.html ' + output['index.html']);
}
writeFileSync(join(dest,'manifest.json'),asJson(manifest),{flag:'wx'});

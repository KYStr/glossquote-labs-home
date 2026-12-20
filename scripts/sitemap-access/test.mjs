import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {overlay,build,readPackage,sites} from './build.mjs';
import {overlay as entryOverlay} from '../entry-repair/build.mjs';
const entryPins=JSON.parse(fs.readFileSync(new URL('../entry-repair/pins.json',import.meta.url)));
const [input,output]=process.argv.slice(2);
assert(input&&output,'Expected private release root and fresh test output');
const release=site=>readPackage(path.join(input,site,'release/dist-production'));
// Google robots path matching: longest matching rule; Allow wins ties.
function allowed(text,url) {
 const rules=text.split(/\r?\n/).filter(l=>/^(Allow|Disallow):/.test(l)).map(l=>{
  const [kind,value]=l.split(': ');
  const regex='^'+value.replace(/[.+?^{}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*');
  return {kind,value,regex:new RegExp(regex)};
 }).filter(r=>r.regex.test(url)).sort((a,b)=>b.value.length-a.value.length||(a.kind==='Allow'?-1:1));
 return !rules.length||rules[0].kind==='Allow';
}
for(const site of sites) test(site,()=>{
 const before=release(site),after=overlay(site,before);
 const prior={...before};
 if(!Object.hasOwn(entryPins[site].h,'_redirects')) delete prior._redirects;
 else prior._redirects=Buffer.from(before._redirects.toString().replace(/\/en \/en\/index.html 301\n$/,''));
 assert.deepEqual(entryOverlay(site,prior),{...before},'Composes on pinned entry-repair output');
 assert.deepEqual(Object.keys(after),Object.keys(before));
 for(const name of Object.keys(before)) if(name!=='robots.txt') assert.deepEqual(after[name],before[name],name);
 const text=after['robots.txt'].toString();
 assert.deepEqual(Buffer.from(text.replace('Allow: /sitemap.xml$'+(text.includes('\r\n')?'\r\n':'\n'),'')),before['robots.txt']);
 assert.equal(text.split('Allow: /sitemap.xml$').length,2);
 assert(allowed(text,'/sitemap.xml'));
 for(const url of ['/sitemap.xml.bak','/sitemap.xml/foo','/sitemap.xml/','/sitemap.xmlx','/private']) assert.equal(allowed(text,url),false,url);
 for(const url of ['/index.html','/en/index.html','/js/app.js','/styles/app.css']) assert.equal(allowed(text,url),allowed(before["robots.txt"].toString(),url),url);
 for(const name of Object.keys(before)) assert.throws(()=>overlay(site,{...before,[name]:Buffer.concat([before[name],Buffer.from('x')])}),/baseline drift/);
 assert.throws(()=>overlay(site,{...before,extra:Buffer.alloc(0)}),/baseline drift/);
 assert.throws(()=>overlay(site,after),/baseline drift/);
});
test('reproducible build and immutable input',()=>{
 const composed=path.join(output,'entry'); fs.mkdirSync(output);
 for(const site of sites) for(const [name,bytes] of Object.entries(release(site))) {
  const dest=path.join(composed,site,'dist-production',name);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,bytes);
 }
 const a=path.join(output,'a'),b=path.join(output,'b'); build(composed,a); build(composed,b);
 assert.deepEqual(readPackage(a),readPackage(b));
 for(const site of sites) assert.deepEqual(readPackage(path.join(composed,site,'dist-production')),release(site));
 assert.throws(()=>build(composed,a),/EEXIST/);
 fs.appendFileSync(path.join(composed,sites[0],'dist-production','_headers'),'x');
 const rejected=path.join(output,'rejected');assert.throws(()=>build(composed,rejected),/baseline drift/);assert(!fs.existsSync(rejected));
});



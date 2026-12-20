import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {readPackage} from '../entry-repair/build.mjs';
export {readPackage};
const pins=JSON.parse(fs.readFileSync(new URL('./pins.json',import.meta.url)));
export const sites=Object.keys(pins);
export const digests=files=>Object.fromEntries(Object.entries(files).map(([k,v])=>[k,createHash('sha256').update(v).digest('hex')]));
export function overlay(site,files) {
 assert(Object.hasOwn(pins,site),'Unknown site');
 assert.deepEqual(digests(files),pins[site],site+' baseline drift');
 const before=files['robots.txt'];
 const text=before.toString('utf8');
 assert.equal((text.match(/^User-agent: \*\r?$/gm)||[]).length,1);
 assert.equal((text.match(/^User-agent:/gm)||[]).length,1);
 const marker=Buffer.from('Disallow: /');
 const at=before.indexOf(marker);
 assert(at>=0);
 const newline=text.includes('\r\n')?'\r\n':'\n';
 return {...files,'robots.txt':Buffer.concat([before.subarray(0,at),Buffer.from('Allow: /sitemap.xml$'+newline),before.subarray(at)])};
}
export function build(input,output) {
 const packages=sites.map(site=>[site,overlay(site,readPackage(path.join(input,site,'dist-production')))]);
 // Validate everything before creating a fresh output directory.
 fs.mkdirSync(output);
 const manifest={};
 for(const [site,files] of packages) {
  const root=path.join(output,site,'dist-production');
  for(const [name,bytes] of Object.entries(files)) {
   const dest=path.join(root,name);
   fs.mkdirSync(path.dirname(dest),{recursive:true});
   fs.writeFileSync(dest,bytes,{flag:'wx'});
  }
  manifest[site]=digests(readPackage(root));
  assert.deepEqual(manifest[site],digests(files));
 }
 fs.writeFileSync(path.join(output,'manifest.json'),JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 assert.equal(process.argv.length,4,'Expected entry-repair output and fresh output path');
 build(...process.argv.slice(2));
}

// Run after build.py. Offline requests go only to the in-memory fixture.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve, join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {SourceTextModule} from 'node:vm';
const stage = resolve(process.argv[2]);
const readJSON=async p=>JSON.parse(await readFile(p,'utf8'));
const digest=d=>createHash('sha256').update(d).digest('hex');
const sites=await readJSON(join(stage,'sites.json'));
const sums=await readJSON(stage+'.manifest.json');
const files=new Map(), queue=Object.entries(sums);
await Promise.all(Array.from({length:10},async()=>{
  while(queue.length){
    const [f,h]=queue.pop();
    const data=await readFile(join(stage,f));
    assert.equal(digest(data),h,f);
    files.set(f,data);
  }
}));
const {default:worker}=await import(pathToFileURL(join(stage,'worker.mjs')));
const SH='https://review.glossquote.com';
const base='https://static.invalid';
const assets={ASSETS:{fetch(req){
  const u=new URL(req.url);
  assert.equal(u.origin,base);
  assert(!u.search);
  for(const k of ['cookie','authorization','referer'])assert(!req.headers.has(k));
  const f='assets'+u.pathname;
  assert(files.has(f),f);
  return new Response(req.method==='HEAD'?null:files.get(f),{headers:{'Set-Cookie':'fixture=omit','NEL':'{}'}});
}}};
const request=(url,method='GET')=>worker.fetch(new Request(url,{method,headers:{cookie:'fake=1',authorization:'fixture'}}),assets);
const available=new Set(),refs=[];
let count=0,modules=0,pages=0,aliases=0;
const paths=new Map();
for(const [host,site] of Object.entries(sites)){
  const root=site.slug==='review'?'':'/'+site.slug;
  const publicBase=SH+root;
  const local=path=>publicBase+path;
  const alt=site.slug==='review'?[]:[['','/index.html']];
  for(const [alias,to] of [...alt,['/','/index.html'],['/en','/en/index.html'],['/en/','/en/index.html']]){
    const r=await request(local(alias)+'?discard=1');
    assert.equal(r.status,301,local(alias));
    assert.equal(r.headers.get('location'),local(to));
    available.add(local(alias)); aliases++;
  }
  for(const p of site.paths){
    const url=local(p), from='assets/__sites/'+site.slug+p;
    const target=site.overrides.includes(p)?'assets/__paths/'+site.slug+p:from;
    const r=await request(url+'?test=1');
    assert.equal(r.status,200,url);
    const actual=Buffer.from(await r.arrayBuffer());
    assert(actual.equals(files.get(target)),target);
    for(const k of ['set-cookie','nel','report-to'])assert(!r.headers.has(k));
    assert.match(r.headers.get('content-security-policy'),/frame-ancestors 'none'/);
    assert.match(r.headers.get('x-robots-tag'),/noindex/);
    assert.equal(r.headers.get('x-content-type-options'),'nosniff');
    available.add(url); count++;
    if(root){
      const old=await request('https://'+host+p);
      assert.equal(old.status,200,host+p);
      assert(Buffer.from(await old.arrayBuffer()).equals(files.get(from)),from);
      assert.deepEqual([...old.headers],[...r.headers]);
    }
    const text=actual.toString();
    assert(![...text.matchAll(/https:\/\/([\w-]+\.glossquote\.com)\//g)].some(m=>m[1]!=='review.glossquote.com' && Object.hasOwn(sites,m[1])),url);
    function ref(href,type) {
      const dest=new URL(href,url);
      if(dest.origin!==SH){
        assert(type==='href'&&['https://glossquote.com','https://units.glossquote.com','https://github.com','https://www.w3.org'].includes(dest.origin),url+' => '+href);
        return;
      }
      if(root && !dest.pathname.startsWith(root+'/')){
        assert(type==='href'&&['/index.html','/en/index.html'].includes(dest.pathname),url+' => '+href);
      }
      refs.push([url,SH+dest.pathname]);
    }
    if(p.endsWith('/index.html')){
      pages++;
      assert(text.includes('href="'+url+'"'),url);
      assert(/<meta[^>]*name=["']robots["'][^>]*noindex/i.test(text),url);
      assert(!/<base\s/i.test(text));
      for(const m of text.matchAll(/\s(href|src|action)=["']([^"']*)["']/gi))ref(m[2],m[1]);
      assert(text.includes('href="'+local('/index.html')+'"')&&text.includes('href="'+local('/en/index.html')+'"'),url);
      if(root){
        assert.match(text,/<script\b[^>]*src=/i);
        assert(text.includes(SH+(p.startsWith('/en/')?'/en':'')+'/index.html'),url);
      }else{
        for(const tool of Object.values(sites).filter(x=>x.slug!=='review'))assert(text.includes('href="'+SH+'/'+tool.slug+p+'"'),tool.slug);
        assert.equal((text.match(/href="https:\/\/github.com\//g)||[]).length,140);
      }
    }
    if(p.endsWith('.xml')) for(const m of text.matchAll(/<loc>([^<]+)<\/loc>/g))ref(m[1],'loc');
    if(p.endsWith('.css')) for(const m of text.matchAll(/url\(\s*['"]?([^)'"\s]+)/g))if(!m[1].startsWith('data:'))ref(m[1],'css');
    if(/\.m?js$/.test(p)){
      const mod=new SourceTextModule(text,{identifier:url});
      paths.set(url,mod);
      for(const {specifier} of mod.moduleRequests)ref(specifier,'import');
      for(const m of text.matchAll(/(?:import|new URL)\(\s*['"](\.{0,2}\/[^'"]+)['"]/g))ref(m[1],'dynamic');
      if(site.overrides.includes(p)){
        const old=files.get(from).toString();
        if(site.slug+p==='bmi-tdee-calculator/js/app.js'){
          assert(text.includes('els.sexInputs.find(') && text.includes('convertedHeight = convertedWeight = true;'));
          assert.equal(text.replace(/let convertedHeight = false,[\s\S]*?function readInputs/, 'function readInputs')
            .replace(/^  if \(converted(?:Height|Weight)\).*\n/gm,'')
            .replace('    convertedHeight = convertedWeight = true;\n',''),
            old.replace('state.sexInputs.find(', 'els.sexInputs.find('));
          assert(!text.includes('state.sexInputs'));
        }else if(site.slug+p==='jwt-decoder/js/app.mjs'){
          assert.equal(text,old.replace('dateStyle: "medium",\n    timeStyle: "medium",',
            'year: "numeric", month: "short", day: "numeric",\n    hour: "numeric", minute: "2-digit", second: "2-digit",'));
          assert(!text.includes('timeStyle:')&&!text.includes('dateStyle:')&&text.includes('timeZoneName: "short"'));
        }else{
          assert(text.includes(root+'/') && !/['"]\/(?:en\/)?index\.html['"]/.test(text));
          assert.equal(text.replaceAll(root+'/','/'),old);
        }
      }
      modules++;
    }
  }
}
for(const [source,to]of refs)assert(available.has(to),source+' => '+to);
for(const [url,mod]of paths)if(mod.status==='unlinked')await mod.link((id,parent)=>{
  const href=new URL(id,parent.identifier).href;
  assert(paths.has(href),href);
  return paths.get(href);
});
for(const [suffix,code] of [['/missing/index.html',404],['/__sites/review/index.html',404],['/__paths/review/index.html',404],['/review/index.html',404],['/constructor/index.html',404],['/en/unknown.js',404],['/%2Findex.html',400],['/%5cindex.html',400],['//index.html',400],['/word-frequency/private.txt',404]]){
  assert.equal((await request(SH+suffix)).status,code,suffix);
}
assert.equal((await request(SH+'/word-frequency/index.html','POST')).status,405);
assert.equal((await request(SH+'/word-frequency/index.html','HEAD')).status,200);
assert.equal(Object.keys(sites).length,141);
assert.equal(count,1633);assert.equal(modules,601);assert.equal(pages,282);assert.equal(aliases,563);
console.log(JSON.stringify({tools:140,assets:count,modules,pages,aliases,links:refs.length,files:files.size,manifest:digest(await readFile(stage+'.manifest.json'))}));

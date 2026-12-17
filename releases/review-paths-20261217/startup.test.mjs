// Test the deployed module paths without network, credentials, or a real browser.
import test from 'node:test';
import assert from 'node:assert/strict';
import {SourceTextModule, createContext} from 'node:vm';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=process.argv[2];
const sites=Object.values(JSON.parse(readFileSync(join(root,'sites.json'))));
async function boot(slug,entry,lang){
  const site=sites.find(s=>s.slug===slug);
  const nodes=new Map();
  function field(id){
    if(!nodes.has(id)){
      const values={sex:'female',system:'metric',activity:'moderate',age:'30','height-cm':'175','weight-kg':'70'};
      const events=new Map();
      nodes.set(id,{
        checked:true,value:values[id]??'',textContent:'',classList:{remove(){},add(){}},
        removeAttribute(){},setAttribute(){},querySelectorAll(){return []},replaceChildren(){},focus(){},
        addEventListener(name,cb){if(!events.has(name))events.set(name,[]);events.get(name).push(cb)},
        fire(name,value){this.value=value;for(const cb of events.get(name)||[])cb({target:this});}
      });
    }
    return nodes.get(id);
  }
  const document={documentElement:{lang},getElementById:field,querySelector:s=>field(s.slice(1)),querySelectorAll:s=>[field(s.includes('sex')?'sex':'system')]};
  const context=createContext({document,window:{},TextEncoder,TextDecoder,setTimeout,clearTimeout});
  const origin='https://review.glossquote.com/'+slug;
  const cache=new Map();
  function load(url){
    assert(url.startsWith(origin+'/'));
    const file=url.slice(origin.length);
    assert(site.paths.includes(file));
    const data=readFileSync(join(root,'assets',site.overrides.includes(file)?'__paths':'__sites',slug,file),'utf8');
    if(!cache.has(url))cache.set(url,new SourceTextModule(data,{context,identifier:url}));
    return cache.get(url);
  }
  const app=load(origin+entry);
  await app.link((id,parent)=>load(new URL(id,parent.identifier).href));
  await app.evaluate({timeout:1200});
  return field;
}
for(const lang of ['zh-Hant','en']){
  test('BMI starts, changes sex and keeps dimensions on unit toggles '+lang,async()=>{
    const get=await boot('bmi-tdee-calculator','/js/app.js',lang);
    assert.equal(get('bmi-value').textContent,'22.9');
    const before=get('bmr-value').textContent;
    get('sex').fire('change','male');
    assert.notEqual(get('bmr-value').textContent,before);
    get('system').fire('change','imperial');
    get('system').fire('change','metric');
    assert.equal(Number(get('height-cm').value),175);
    get('height-cm').fire('input','180');
    get('weight-kg').fire('input','81');
    assert.equal(get('bmi-value').textContent,'25.0');
    get('system').fire('change','imperial');
    get('weight-lb').fire('input','160');
    get('system').fire('change','metric');
    assert.equal(Number(get('weight-kg').value),72.6);
    assert.equal(Number(get('height-cm').value),180);
  });
  test('JWT controller starts with real Intl and empty input '+lang,async()=>{
    const get=await boot('jwt-decoder','/js/app.mjs',lang);
    assert.equal(get('results').hidden,true);
    get('token-input').value='fixture';
    get('clear-button').fire('click','');
    assert.equal(get('token-input').value,'');
  });
}

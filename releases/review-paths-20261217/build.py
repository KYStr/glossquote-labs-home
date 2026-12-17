"""Build only from the pinned, publicly released R3 inspection artifacts."""
import argparse
import hashlib
import json
import re
import zipfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

HERE = Path(__file__).resolve().parent
FROZEN = HERE.parent / 'remaining-audit-2026-11-10/manifest.json'
DIGEST = 'eae0359a7d0d1eb5e3dffd1a05e23c9a09ef284a59010f6d5f8110eedf9cccb0'
HOST = 'review.glossquote.com'
SCRIPT = 'glossquote-inspection-tools'
# Apply these literal, pinned edits to the shared copy only. The complete digest
# list is checked before any rewrites. Keep local zone output including seconds.
STARTUP = {
    'bmi-tdee-calculator/js/app.js': ('state.sexInputs.find(', 'els.sexInputs.find('),
    'jwt-decoder/js/app.mjs': ('dateStyle: "medium",\n    timeStyle: "medium",',
        'year: "numeric", month: "short", day: "numeric",\n'
        '    hour: "numeric", minute: "2-digit", second: "2-digit",')
}
LANGUAGE_SCRIPTS = {
    'clip-path-polygon/assets/app.mjs', 'css-box-model-sizing/assets/app.mjs',
    'css-specificity/assets/texts.mjs', 'steps-easing/assets/app.mjs',
    'perspective-projection/assets/app.js', 'image-overlay/js/locales/en.mjs',
    'image-overlay/js/locales/zh-Hant.mjs'
}

def require(condition, reason):
    if not condition:
        raise ValueError(reason)

def sha(b):
    return hashlib.sha256(b).hexdigest()

def pinned_inputs(archive):
    manifest = FROZEN.read_bytes().replace(b'\r\n', b'\n')
    require(sha(manifest) == DIGEST, 'frozen manifest changed')
    files = json.loads(manifest)['files']
    with zipfile.ZipFile(archive) as z:
        data = {}
        for item in files:
            name = item['path']
            require(re.fullmatch('[a-zA-Z0-9._/-]+',name) and not name.startswith('/') and
                    '..' not in name and name not in data, name)
            member = 'deployed-artifacts/' + name
            require(z.getinfo(member).file_size == item['bytes'], member)
            payload = z.read(member)
            require(sha(payload) == item['sha256'], name)
            data[name] = payload
    require(len(data) == 1636,'unexpected release scope')
    return data

def rewrite(raw, slug, path, names):
    text = raw.decode('utf8')
    if path.endswith(('.js','.mjs')):
        require(not re.search(r'\b(localStorage|sessionStorage|indexedDB|serviceWorker|SharedWorker|BroadcastChannel|caches|document\.cookie)\b', text), 'storage requires review')
        if slug + path in STARTUP:
            before, after = STARTUP[slug+path]
            require(text.count(before) == 1, 'startup patch no longer matches')
            text = text.replace(before, after)
            if slug == 'bmi-tdee-calculator':
                # A unit toggle displays rounded values, but it is not a user edit.
                # Keep each unrounded dimension until its own field is edited.
                patches = [
                    ('function readInputs() {', '''let convertedHeight = false, convertedWeight = false;
for (const el of [els.heightCm, els.heightFt, els.heightIn]) {
  el.addEventListener('input', () => { convertedHeight = false; });
}
for (const el of [els.weightKg, els.weightLb]) {
  el.addEventListener('input', () => { convertedWeight = false; });
}
function readInputs() {'''),
                    ('  return { sex, age, height, weight };', '''  if (convertedHeight) height = { ok: true, value: state.lastValid.heightCm };
  if (convertedWeight) weight = { ok: true, value: state.lastValid.weightKg };
  return { sex, age, height, weight };'''),
                    ('    convertDisplayedValues();', '''    convertDisplayedValues();
    convertedHeight = convertedWeight = true;''')
                ]
                for old, new in patches:
                    require(text.count(old) == 1, 'unit display source changed')
                    text = text.replace(old, new)
            return text.encode()
        if slug + path in LANGUAGE_SCRIPTS:
            return re.sub(r'''(['"])(/(?:en/)?index\.html)\1''', lambda m: m[1]+'/'+slug+m[2]+m[1], text).encode()
        return raw
    if not path.endswith(('.html','.xml','.txt')):
        return raw
    def replace_host(m):
        domain = m[1]
        if domain == 'units.glossquote.com':
            return m[0]  # Existing production cross-link on two tools.
        require(domain in names, 'unexpected inspection link '+domain)
        return 'https://'+HOST+'/'+names[domain]
    if slug == 'review':
        text = text.replace('（本輪新增 39 款）','').replace(' (39 added in this release)','')
    elif path.endswith('.html'):
        if slug == 'contrast-checker' and path == '/index.html':
            text = text.replace('href="../en/"', 'href="en/index.html"')
        home = 'https://glossquote.com/' + ('en/' if path.startswith('/en/') else '') + 'index.html'
        text = re.sub(r'href="\.\./\.\./(?:en/)?(?:index\.html)?"', 'href="'+home+'"', text)
        if slug in ('box-shadow-builder','css-grid-layout-planner'):
            text = re.sub(r'href="(?:\.?/|/en/)" data-text="home"', 'href="'+home+'" data-text="home"', text)
        text = re.sub(r'''(\b(?:href|src|action)=["'])/(?!/)''', lambda m:m[1]+'/'+slug+'/',text)
    text = re.sub(r'https://((?!review\.)[a-z0-9-]+\.glossquote\.com)(?=/)',replace_host,text)
    return text.encode()

def build(archive, stage):
    original = pinned_inputs(archive)
    sites = json.loads(original['sites.json'])
    cfg = json.loads(original['wrangler.jsonc'])
    names = {host:s['slug'] for host,s in sites.items()}
    require(len(sites) == len(set(names.values())) == 141 and names[HOST]=='review' and
            all(re.fullmatch('[a-z0-9-]+',s) and s != 'en' for s in names.values()),'unexpected site map')
    require(cfg['name']==SCRIPT and {r['pattern'] for r in cfg['routes']} == {h+'/*' for h in names}, 'wrong worker')
    # Upload a version only. Route changes are a separate, inventory-checked operation.
    del cfg['routes']
    require(not cfg['workers_dev'] and not cfg['preview_urls'] and cfg['assets']['run_worker_first'],'unexpected deployment options')
    out = {}
    changed_scripts = set()
    for host,site in sites.items():
        slug = site['slug']
        site['overrides'] = []
        for p in site['paths']:
            key = 'assets/__sites/'+slug+p
            raw = original[key]
            out[key] = raw
            new = rewrite(raw,slug,p,names)
            if new != raw:
                site['overrides'].append(p)
                out['assets/__paths/'+slug+p] = new
                if p.endswith(('.js','.mjs')):
                    changed_scripts.add(slug+p)
    require(changed_scripts == LANGUAGE_SCRIPTS | set(STARTUP), 'script scope changed')
    require({f for f in out if f.startswith('assets/__sites/')} == {f for f in original if f.startswith('assets/')},'unexpected asset')
    for file, obj in [('sites.json',sites), ('wrangler.jsonc',cfg)]:
        out[file] = (json.dumps(obj, ensure_ascii=False, indent=2)+'\n').encode()
    out['worker.mjs'] = (HERE/'worker.mjs').read_bytes().replace(b'\r\n',b'\n')
    require(not stage.exists() and not stage.is_symlink(), 'supply a fresh directory')
    stage.mkdir(parents=True)
    def write(entry):
        name, data = entry
        file = stage/name
        file.parent.mkdir(exist_ok=True,parents=True)
        with file.open('xb') as stream:
            stream.write(data)
    with ThreadPoolExecutor(max_workers=8) as pool:
        list(pool.map(write,out.items()))
    manifest = {name:sha(data) for name,data in sorted(out.items())}
    with stage.with_suffix('.manifest.json').open('x',encoding='utf8',newline='\n') as stream:
        stream.write(json.dumps(manifest,indent=2)+'\n')
    print('Tools',len(sites)-1,'files',len(out),'changed',len(out)-len(original),
          'language scripts',len(LANGUAGE_SCRIPTS),'startup fixes',len(STARTUP))

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('archive',type=Path)
    parser.add_argument('stage',type=Path)
    opts = parser.parse_args()
    build(opts.archive,opts.stage)

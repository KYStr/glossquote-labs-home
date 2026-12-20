import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { dateGuide, imageGuide } from './content.mjs';

const read = root => readFileSync(join(root,'dist','index.html'),'utf8');
const code = (root,name) => import(pathToFileURL(join(root,'dist','js','core',name + '.mjs')).href);
const openings = source => source.match(/<(?:form|label|input|select|option|button|script|link|style|h[1-6]|details|a|textarea|canvas|img|video|audio|iframe)\b[^>]*>/gi);
const controlText = source => source.match(/<(?:label|button|option|summary)\b[^>]*>[\s\S]*?<\/(?:label|button|option|summary)>/gi);

export async function verify(id, base, candidate) {
  const before = read(base), after = read(candidate);
  const guide = id === 'date' ? dateGuide : imageGuide;
  const href = '<a href="' + guide + '">';
  assert.equal(after.split(href).length, 2);
  assert.deepEqual(openings(after.replace(href,'')), openings(before));
  assert.deepEqual(controlText(after),controlText(before));
  assert.deepEqual(after.match(/<meta (?!name="description")[^>]*>/g),before.match(/<meta (?!name="description")[^>]*>/g));
  assert.deepEqual(after.match(/\b(?:id|aria-[a-z-]+|role|tabindex)="[^"]*"/g),before.match(/\b(?:id|aria-[a-z-]+|role|tabindex)="[^"]*"/g));
  assert.equal(after.match(/<title>/g)?.length,1);
  assert.equal(after.match(/<h1\b/g)?.length,1);
  assert.equal(after.match(/<meta name="description"/g)?.length,1);
  assert.ok(after.includes('<link rel="canonical" href="https://' + id + '.glossquote.com/index.html">'));
  assert.doesNotMatch(after, /\bnoindex\b|\bon[a-z]+[ \t]*=|\bping=|<base\b/i);
  if (id === 'date') {
    assert.match(after, /<title>日期計算機 · 日期差與加減天數｜/);
    assert.match(after, /<h1 id="page-title">日期差與加減天數<\/h1>/);
    assert.ok(after.includes('用日期計算機安排跨月行程'));
    assert.ok(after.includes('2027-01-30 入住，2027-02-02 退房，兩個日期相隔 3 天，住 3 晚'));
    assert.ok(after.includes('行程共 4 天'));
    const english = root => readFileSync(join(root, 'dist', 'en', 'index.html'), 'utf8');
    const en = english(candidate);
    assert.match(after, /<p><strong>兩個日期相隔幾年幾個月又幾天？<\/strong>.*每滿 12 個月算 1 年/);
    assert.match(after, /<p>從 2026 年 1 月 31 日起算.*1 個月又 30 天，3 月 31 日才滿 2 個月。<\/p>/);
    assert.match(en, /<p><strong>How many years, months and days are between two dates\?<\/strong>.*12 months/);
    assert.match(en, /<p>Starting on 31 January 2026.*1 month and 30 days later.*2 full months on 31 March\.<\/p>/);
    assert.equal(en.replace(/<p><strong>How many years[^<]+<\/strong>[^<]+<\/p>\s+<p>Starting on 31 January 2026[^<]+<\/p>\s+/, ''), english(base));
    const {dateDifference,addDays} = await code(candidate,'calculator');
    for (const [start,end,deltaDays,inclusiveDays] of [
      ['2027-01-30','2027-02-02',3,4], ['2027-02-02','2027-01-30',-3,4],
      ['2027-01-30','2027-01-30',0,1], ['2028-02-28','2028-03-01',2,3]
    ]) {
      const diff = dateDifference({start,end});
      assert.ok(diff.ok);
      assert.equal(diff.value.deltaDays,deltaDays);
      assert.equal(diff.value.inclusiveDays,inclusiveDays);
      assert.equal(addDays({date:start,days:String(deltaDays)}).value.iso,end);
    }
  } else {
    assert.match(after, /<title>線上縮圖片，等比例縮小照片/);
    assert.match(after, /<h1>線上縮圖片<\/h1>/);
    for (const text of ['縮照片','2400 × 1800 px','800 × 600 px','200 kB＝200,000 bytes','200 KiB＝204,800 bytes','不會調整品質','若仍超過上限']) assert.ok(after.includes(text));
    const { strings } = await import(pathToFileURL(join(candidate,'dist/js/locales/zh-Hant.mjs')).href);
    assert.equal(strings.generate, '產生圖片');
    assert.equal(strings.generateTry, '嘗試壓到容量上限');
    assert.equal(strings.generateLimit, '產生並核對容量');
    const app = readFileSync(join(candidate,'dist/js/app.mjs'),'utf8');
    assert.ok(app.includes("limited?(state.settings.mime==='image/png'?t.generateLimit:t.generateTry):t.generate"));
    for (const text of ['JPEG 和瀏覽器支援的 WebP 按「嘗試壓到容量上限」', '瀏覽器支援的 WebP', 'PNG 按「產生並核對容量」，只檢查一次', '未開啟容量上限時，按「產生圖片」']) assert.ok(after.includes(text));
    assert.ok(after.includes('符合上限後才可按「下載圖片」'));
    assert.ok(!after.includes('按「產生圖片」後看實際大小'));
    assert.ok(!after.match(/<p>如果表單還限制 200 kB[\s\S]*?<\/p>/)[0].includes('；'));
    assert.equal(after.split('「嘗試壓到容量上限」').length - 1, 1);
    const {deriveDimensions} = await code(candidate,'dimensions');
    const {normalizeTargetSize} = await code(candidate,'target-size');
    assert.deepEqual(deriveDimensions({width:2400,height:1800,mode:'width',value:'800'}),{ok:true,value:{width:800,height:600}});
    assert.equal(deriveDimensions({width:400,height:300,mode:'width',value:'800'}).ok,false);
    assert.deepEqual(normalizeTargetSize('200','kB'),{ok:true,value:200000});
    assert.deepEqual(normalizeTargetSize('200','KiB'),{ok:true,value:204800});
    assert.equal(normalizeTargetSize('200','KB').ok,false);
  }
}

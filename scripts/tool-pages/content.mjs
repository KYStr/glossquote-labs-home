// Apply to the isolated source copy. Every change has a single exact anchor.
import assert from 'node:assert/strict';

export const dateGuide = 'https://glossquote.com/guides/date-calculator-days.html';
export const imageGuide = 'https://glossquote.com/guides/resize-image.html';

export function replaceOnce(text, before, after) {
  assert.equal(text.split(before).length, 2, 'Missing or ambiguous source text: ' + before);
  return text.replace(before, () => after);
}

export function dateHtml(text) {
  text = replaceOnce(text,
    '日期差與加減天數｜算出相隔幾天與指定日期 — GlossQuote-Labs',
    '日期計算機 · 日期差與加減天數｜GlossQuote-Labs');
  text = replaceOnce(text,
    '計算兩個公曆日期的天數差，或從指定日期加減整數天數。同時顯示含起訖日的日期數，在瀏覽器內完成，不上傳日期。',
    '輸入開始和結束日期，同時算出相隔幾天、含首尾共幾天。也可以從某一天往前或往後推算日期，週末和假日都算在內。日期只在瀏覽器內計算。');
  text = replaceOnce(text,
    '需要知道兩個日期相隔幾天，或七天後是哪一天？選擇計算方式、輸入日期，就能查看結果與計日規則。',
    '選「日期差」查看兩個日期相隔幾天、含首尾共幾天。要算 30 天後是哪一天，選「加減天數」。');
  text = replaceOnce(text,
    '<h2 id="how-to-title">使用方式</h2>',
    '<h2 id="how-to-title">用日期計算機安排跨月行程</h2>');
  return replaceOnce(text,
    '              <li>選擇「日期差」或「加減天數」。</li>\n' +
    '              <li>輸入所需日期；加減模式再輸入整數天數。</li>\n' +
    '              <li>直接查看答案與計日規則；需要重算時可交換日期或清除。</li>\n' +
    '            </ol>',
    '              <li>算住宿晚數，選「日期差」。2027-01-30 入住，2027-02-02 退房，兩個日期相隔 3 天，住 3 晚。</li>\n' +
    '              <li>算行程天數，查看同一組結果的「含起訖日的日期數」。出發和回程當天都要算，所以行程共 4 天。</li>\n' +
    '              <li>算回程日期，選「加減天數」，把基準日期設為 2027-01-30，輸入 3，結果是 2027-02-02。若要從回程日往前推，將基準日期改成 2027-02-02，輸入 -3。</li>\n' +
    '            </ol>\n' +
    '            <p><a href="' + dateGuide + '">看更多日期範例，分清楚第 7 天和 7 天後</a></p>');
}

export function imageHtml(text) {
  text = replaceOnce(text,
    '圖片縮放與 PNG、JPEG 匯出｜GlossQuote-Labs',
    '線上縮圖片，等比例縮小照片並設定容量上限｜GlossQuote-Labs');
  text = replaceOnce(text,
    '在瀏覽器內設定圖片尺寸與容量上限，以實際 bytes 核對 PNG、JPEG 或 WebP 結果。保留選定尺寸，達標才下載，圖片不由工具上傳。',
    '選擇 PNG 或 JPEG 照片，依寬、高或最長邊等比例縮小。表單限制 200 kB 時，可設定容量上限，產生後查看實際大小，符合上限才下載。圖片留在瀏覽器內。');
  text = replaceOnce(text,
    '<h1>圖片縮放與匯出</h1><p>設定需要的尺寸與容量上限，查看實際結果後下載。</p>',
    '<h1>線上縮圖片</h1><p>輸入目標尺寸就能等比例縮小照片。若表單也限制檔案大小，可再設定容量上限。</p>');
  return replaceOnce(text,
    '<h2 id="how-title">如何準備指定尺寸與容量的圖片</h2><ol>',
    '<h2 id="how-title">縮照片時，該改尺寸還是檔案大小？</h2>' +
    '<p>假設有張 2400 × 1800 px 的照片，表單要求寬 800 px。把「縮放基準」設為「寬」，輸入 800，就會等比例縮成 800 × 600 px。</p>' +
    '<p>如果表單還限制 200 kB，照片可選 JPEG，勾選「設定容量上限」，填 200 並選 kB。按「嘗試壓到容量上限」後看實際大小，符合上限才可按「下載圖片」。若仍超過上限，先確認表單是否允許改用更小的尺寸。瀏覽器支援的 WebP 也使用「嘗試壓到容量上限」；PNG 則按「產生並核對容量」，只檢查一次。PNG 無法靠調整品質縮小檔案。未開啟容量上限時，按鈕是「產生圖片」。</p>' +
    '<p><a href="' + imageGuide + '">查看縮圖步驟與 200 kB、200 KiB 的差別</a></p>' +
    '<ol>');
}

// The date checker allows individual navigation destinations. The added URL
// stays exact, with no wildcard, query string, remote resource or form access.
export function dateChecker(text) {
  const start = 'const FAMILY_LINKS = new Set([';
  return replaceOnce(text, start, start + '\n  "' + dateGuide + '",');
}

export function dateContract(text) {
  const before = '    assert.doesNotMatch(html.replace(familyNavigation, ""), /https?:\\/\\//i, "no remote resources or other external links are declared");';
  return replaceOnce(text, before, [
    '    const guideAnchor = \'<a href="' + dateGuide + '">\';',
    '    assert.equal(html.split(guideAnchor).length - 1, html === zhHtml ? 1 : 0);',
    '    assert.doesNotMatch(html.replace(familyNavigation, "").replace(guideAnchor, ""), /https?:\\/\\//i, "no remote resources or other external links are declared");'
  ].join('\n'));
}

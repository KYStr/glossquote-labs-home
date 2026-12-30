import assert from "node:assert/strict";
import { copyFileSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, renameSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createHash } from "node:crypto";
import { createSitemapLastmod, sitemapLastmod, sitemapReleases } from "../scripts/sitemap-dates.mjs";
import { defaultProjectRoot, readIcons, buildProject, expectedFilesForProject, verifyGeneratedTree } from "../scripts/generated.mjs";
import { guides } from "../scripts/guides.mjs";
import { generateSiteFiles } from "../scripts/site.mjs";
import { decisions } from "../scripts/business-decisions.mjs";
import { operations } from "../scripts/business-operations.mjs";
import { foundations } from "../scripts/business-foundations.mjs";

const originalCatalog = JSON.parse(readFileSync(new URL("../catalog.json", import.meta.url), "utf8"));

test("homepages lead to six matching business examples in both builds", () => {
  const cases = [
    ["web-design", /網頁設計.*報價/u, /web design quotes/i],
    ["domain-registration", /網址註冊.*續約/u, /domain.*three years/i],
    ["website-maintenance", /網站維護.*還原/u, /website restore/i],
    ["ecommerce", /電子商務.*對帳/u, /reconcile.*ecommerce/i],
    ["online-marketing", /網路行銷.*來客/u, /marketing channel.*visits/i],
    ["management-courses", /課綱.*企管課程/u, /management course.*syllabi/i]
  ];
  for (const mode of ["preview", "production"]) {
    const files = expectedFilesForProject(defaultProjectRoot(), mode);
    const robots = mode === "production" ? "index, follow" : "noindex, nofollow";
    for (const [prefix, lang, pattern] of [["", "zh-Hant", 1], ["en/", "en", 2]]) {
      const home = files.get(prefix + "index.html").toString();
      const nav = home.match(/<nav class="guide-index" id="business-examples" aria-labelledby="examples-title">[\s\S]+?<\/nav>/)?.[0];
      assert.ok(nav, lang);
      assert.equal(occurrences(home, 'id="business-examples"'), 1);
      assert.equal(occurrences(home, 'id="examples-title"'), 1);
      assert.match(nav, /<h2 id="examples-title">[^<]+<\/h2>/);
      const links = [...nav.matchAll(/<li><a href="([^"]+)">([^<]+)<\/a><\/li>/g)];
      assert.equal(occurrences(nav, "<a "), cases.length);
      assert.deepEqual(links.map(link => link[1]), cases.map(([slug]) => "/" + prefix + "business/" + slug + ".html"));
      for (const [i, [, href, label]] of links.entries()) {
        assert.match(label, cases[i][pattern]);
        assert.equal(occurrences(home, 'href="' + href + '"'), 1);
        const article = files.get(href.slice(1))?.toString();
        assert.ok(article?.includes('<html lang="' + lang + '">'), href);
        assert.ok(article.includes('<section id="example">'), href);
        assert.ok(article.includes('name="robots" content="' + robots + '"'), href);
      }
    }
  }
});

test("the tool jump and full directory still precede the passive example list", () => {
  for (const mode of ["preview", "production"]) {
    const files = expectedFilesForProject(defaultProjectRoot(), mode);
    for (const prefix of ["", "en/"]) {
      const home = files.get(prefix + "index.html").toString();
      const [before, after] = home.split('id="business-examples"');
      assert.ok(before.includes('href="/' + prefix + 'business/index.html"'));
      assert.ok(before.includes('class="primary-action" href="#all-tools"'));
      if (!prefix) assert.ok(before.includes('id="guides"'));
      assert.match(after, /<\/nav>\s*<section id="all-tools"/);
      assert.doesNotMatch(after.split("</nav>")[0], /<(?:script|iframe|img|form|input|style|link)\b|\b(?:on\w+|target|hidden|tabindex|style)=/i);
    }
  }
});

test("each home links to both public directories in the reader's language", () => {
  const destinations = [
    ["index.html", "更多 GlossQuote 網站", "範例資料",
      ["https://demo.glossquote.com/", "https://visuals.glossquote.com/zh-hant/"], ["點餐", "選配鍵盤"]],
    ["en/index.html", "More from GlossQuote", "sample data",
      ["https://demo.glossquote.com/?lang=en", "https://visuals.glossquote.com/en/"], ["inventory", "custom keyboards"]]
  ];
  for (const mode of ["preview", "production"]) {
    const files = expectedFilesForProject(defaultProjectRoot(), mode);
    for (const [file, title, notice, expected, labels] of destinations) {
      const home = files.get(file).toString();
      const nav = home.match(/<nav class="guide-index" aria-labelledby="more-sites-title">[\s\S]+?<\/nav>/)?.[0];
      assert.ok(nav, file);
      assert.equal(occurrences(home, 'id="more-sites-title"'), 1);
      assert.equal(occurrences(home, 'aria-labelledby="more-sites-title"'), 1);
      assert.ok(nav.includes(`<h2 id="more-sites-title">${title}</h2>`) && nav.includes(notice));
      assert.ok(home.indexOf(nav) > home.indexOf("</main>") && home.indexOf(nav) < home.indexOf("<footer"));
      const links = [...nav.matchAll(/<li><a href="([^"]+)">([^<]+)<\/a><\/li>/g)];
      assert.equal(occurrences(nav, "<a "), 2);
      assert.deepEqual(links.map(link => link[1]), expected);
      for (const [i, link] of links.entries()) {
        assert.equal(occurrences(home, `href="${link[1]}"`), 1);
        assert.ok(link[2].includes(labels[i]));
      }
      assert.doesNotMatch(nav, /<(?:script|iframe|img|form|input|style|link)\b|\b(?:on\w+|target|hidden|tabindex|style)=/i);
    }
    for (const [path, body] of files) {
      if (path.endsWith(".html") && !destinations.some(([home]) => home === path)) {
        assert.ok(!body.toString().includes("more-sites-title"), path);
      }
    }
  }
});

test("both locales and guides share reviewed, passive, same-origin icons", () => {
  for (const mode of ["preview","production"]) {
    const files = expectedFilesForProject(defaultProjectRoot(),mode);
    const svg = files.get("favicon.svg").toString();
    assert.match(svg,/viewBox="0 0 32 32"/);
    assert.ok(svg.includes('M31 13H16v6h15v12H16A15 15 0 1 1 31 13Z'));
    assert.ok(svg.includes('#111410') && svg.includes('#c8f56a'));
    assert.doesNotMatch(svg,/<script|href=|url\(|on\w+=|<foreignObject/i);
    const png = files.get("favicon.png");
    assert.equal(png.subarray(0,8).toString("hex"),"89504e470d0a1a0a");
    assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[96,96]);
    const ico=files.get("favicon.ico");
    assert.deepEqual([ico.readUInt16LE(2),ico.readUInt16LE(4),ico[6],ico[22],ico[38]],[1,3,16,32,48]);
    const pages = [...files.keys()].filter(k=>k.endsWith(".html"));
    assert.equal(pages.filter(path => !path.includes("business/")).length, 13);
    assert.equal(pages.length, 41);
    for (const page of pages) {
      const html=files.get(page).toString();
      assert.equal(occurrences(html,'rel="icon"'),2);
      assert.equal(occurrences(html,'sizes="96x96" href="/favicon.png"'),1);
      assert.equal(occurrences(html,'sizes="any" href="/favicon.svg"'),1);
      assert.equal(occurrences(html,'class="brand-mark" src="/favicon.svg"'),1);
    }
  }
});

test("tampering with a favicon stops both source and output checks", t=>{
  const {root}=createFixtureProject(t);
  const files=expectedFilesForProject(root,"production");
  buildProject(root,"production");
  writeFileSync(join(root,"dist-production","favicon.ico"),"broken");
  assert.throws(()=>verifyGeneratedTree(root,"production",files));
  writeFileSync(join(root,"public","favicon.svg"),"<svg/>");
  assert.throws(()=>expectedFilesForProject(root,"production"),/Unexpected brand asset/);
});

test("date counts cover cross-year, same-day, leap day and metre equivalents",()=>{
  const dates=guides.find(g=>g.host==="date");
  const ranges = [["2026-12-30","2027-01-02"],["2027-01-02","2027-01-02"],["2027-02-28","2027-03-01"],["2028-02-28","2028-03-01"]];
  assert.equal(dates.rows.length, ranges.length);
  for(const [index,[a,b]] of ranges.entries()){
    const diff=(Date.parse(b)-Date.parse(a))/86400000;
    assert.equal(dates.rows[index][0], (a+" 至 "+b).replaceAll("-","/"));
    assert.ok(dates.rows[index][1].includes("相隔 "+diff+" 天，含起訖日共 "+(diff+1)+" 天"));
  }
  for(const [key,text] of guides.find(g=>g.host==="units").rows) {
    const m=parseFloat(key);
    assert.equal(key, m+" 米＝"+m+" 公尺");
    assert.equal(text, (m*100)+" 公分 ＝ "+(m*1000)+" 毫米");
  }
});

test("published guides are linked, unique and indexable only on the live site", () => {
  assert.equal(guides.length, 11);
  for (const key of ["title","slug","summary","host"]) assert.equal(new Set(guides.map(g=>g[key])).size, guides.length);
  for (const mode of ["production","preview"]) {
    const files = generateSiteFiles({catalogInput: JSON.stringify(originalCatalog), mode, cssText: "body {}", businessCss: ".field-guide {}", icons: readIcons(defaultProjectRoot())});
    const home = files.get("index.html").toString();
    const live = mode === "production";
    for (const g of guides) {
      const path = "guides/" + g.slug + ".html";
      const page = files.get(path).toString();
      assert.equal(home.split('href="/'+path+'"').length, 3);
      assert.ok(page.includes('href="https://'+g.host+'.glossquote.com/index.html"'));
      assert.equal(page.match(/<h1>/g)?.length,1);
      assert.ok(page.includes(g.title) && page.includes(g.summary) && page.includes(g.question));
      assert.equal(page.includes('name="robots" content="index, follow"'),live);
      assert.equal(page.includes('name="robots" content="noindex, nofollow"'),!live);
      assert.equal(page.includes('rel="canonical"'),live);
      assert.ok(page.includes('href="/guides/'+g.related+'.html"'));
      for (const [, href] of page.matchAll(/href="\/([^"]+)"/g)) assert.ok(files.has(href.split("#")[0]),href);
      if (live) {
        const url = "https://glossquote.com/" + path;
        assert.ok(page.includes('rel="canonical" href="'+url+'"'));
        assert.equal(files.get("sitemap.xml").toString().split("<loc>"+url+"</loc>").length,2);
      }
    }
  }
});

test("metre guide distinguishes the main question from the centimetre conversion in both builds", () => {
  for (const mode of ["preview", "production"]) {
    const files = expectedFilesForProject(defaultProjectRoot(), mode);
    const page = files.get("guides/metres-to-centimetres.html").toString();
    assert.equal(occurrences(page, "<title>一米幾公尺？公分與毫米換算表｜GlossQuote</title>"), 1);
    assert.equal(occurrences(page, "<h1>一米幾公尺？公分與毫米換算表</h1>"), 1);
    assert.equal(occurrences(page, "<h2>1 米是幾公分？</h2>"), 1);
    const answer = page.indexOf('<p class="guide-answer">1 米就是 1 公尺，等於 100 公分或 1000 毫米');
    assert.ok(answer > page.indexOf("<h1>一米幾公尺？"));
    assert.ok(answer < page.indexOf("<h2>1 米是幾公分？</h2>"));
    assert.doesNotMatch(page, /<h2>1 米等於幾公尺？<\/h2>/);
  }
});

test("length guide explains equivalent units and usable conversions before the shopping example", () => {
  const guide = guides.find(g => g.slug === "metres-to-centimetres");
  assert.equal(guide.title, "一米幾公尺？公分與毫米換算表");
  assert.match(guide.summary, /^1 米就是 1 公尺，等於 100 公分或 1000 毫米/);
  assert.equal(guide.question, "1 米是幾公分？");
  assert.ok(guide.method.includes("1.8 米，就是 1.8 公尺"));
  assert.ok(guide.method.includes("1.8 × 100 ＝ 180 公分"));
  assert.ok(guide.method.includes("150 ÷ 100 ＝ 1.5 公尺"));
  const metres = guide.rows.map(([label]) => parseFloat(label));
  assert.deepEqual(metres, [...new Set(metres)].sort((a, b) => a - b));
  for (const value of [0.5, 1, 1.5, 1.8, 2, 15, 50, 200]) assert.ok(metres.includes(value));
  const clothCm = 135 + 2 * 15;
  const orderCm = Math.ceil(clothCm / 10) * 10;
  assert.ok(guide.example.text.includes(`${clothCm} ÷ 100 ＝ ${clothCm / 100} 米`));
  assert.ok(guide.example.text.includes(`買 ${orderCm / 100} 米就夠，還會多出 ${orderCm - clothCm} 公分`));
  for (const mode of ["preview","production"]) {
    const files = generateSiteFiles({catalogInput: JSON.stringify(originalCatalog), mode, cssText: "body {}", businessCss: ".field-guide {}", icons: readIcons(defaultProjectRoot())});
    const page = files.get("guides/metres-to-centimetres.html").toString();
    const article = page.split("<article>")[1].split("</article>")[0];
    for (const [key, value] of guide.rows) {
      assert.ok(article.includes("<dt>" + key + "</dt><dd>" + value + "</dd>"));
    }
    const parts = [guide.summary, "<h2>" + guide.question + "</h2>", guide.method, "<figure>", "1500 公分 ＝ 15000 毫米",
      "互換單位", "165 公分等於 1.65 公尺", guide.example.heading, guide.example.text, guide.edge];
    let last = -1;
    for (const part of parts) {
      const position = article.indexOf(part);
      assert.ok(position > last, part);
      last = position;
    }
    assert.equal(article.split('href="https://units.glossquote.com/index.html"').length, 3);
    assert.ok(page.includes('name="description" content="' + guide.summary + '"'));
    assert.ok(page.includes('property="og:description" content="' + guide.summary + '"'));
    assert.doesNotMatch(page, /<script|<form|undefined/);
    assert.equal([...files].filter(([path, html]) => path.endsWith(".html") && html.toString().includes(guide.example.heading)).length, 1);
  }
});

test("calendar examples distinguish reversed dates, lead time and counting today as day one", () => {
  const date = guides.find(g => g.slug === "date-calculator-days");
  assert.match(date.use.at(-1), /交換日期.*−3 天.*仍是 4 天/);
  assert.ok(date.example.text.includes("輸入 -7"));
  const offset = (start, days) => new Date(Date.parse(start) + days * 86400000).toISOString().slice(0, 10);
  for (const start of ["2027-03-01", "2028-03-01"]) {
    assert.ok(date.example.text.includes(start));
    assert.ok(date.example.text.includes(offset(start, -7)));
  }
  for (const days of [6, 7]) {
    const [, month, day] = offset("2026-12-30", days).split("-").map(Number);
    assert.ok(date.note.includes(`${month} 月 ${day} 日`));
  }
});

test("image examples use the selected axis, byte units and original pixels for printing", () => {
  const image = guides.find(g => g.slug === "resize-image");
  const cases = [[3000, 2000, "寬"], [2000, 3000, "寬"], [2000, 3000, "最長邊"]];
  assert.equal(image.rows.length, cases.length);
  for (const [i, [width, height, axis]] of cases.entries()) {
    const factor = 1200 / (axis === "寬" ? width : Math.max(width, height));
    assert.ok(image.rows[i][0].endsWith(`${width} × ${height}`));
    assert.equal(image.rows[i][1], `選「${axis}」，得到 ${width * factor} × ${height * factor}`);
  }
  const number = n => n.toLocaleString("en-US");
  assert.ok(image.example.heading.includes(number(201000)));
  assert.ok(image.example.text.includes(`200 kB 是 ${number(200 * 1000)} bytes`));
  assert.ok(image.example.text.includes(`超出 ${number(201000 - 200 * 1000)} bytes`));
  assert.ok(image.example.text.includes(`200 KiB，上限是 ${number(200 * 1024)} bytes`));
  assert.match(image.note, /超過上限時無法下載.*JPEG.*白色.*PNG/);
  for (const width of [3000, 1200]) assert.ok(image.visual.text.includes(`${width / 10} PPI`));
});

test("date and image instructions are accessible without scripts in both builds", () => {
  const visual = "https://visuals.glossquote.com/zh-hant/works/forma/";
  for (const mode of ["preview", "production"]) {
    const files = expectedFilesForProject(defaultProjectRoot(), mode);
    const dates = files.get("guides/date-calculator-days.html").toString();
    assert.ok(dates.includes("當月沒有這一天就算到月底"));
    assert.match(dates, /2025-01-15 到 2026-03-17 相隔 1 年 2 個月又 2 天，合計 14 個月又 2 天/);
    assert.ok(dates.includes("相隔 0 個月又 3 天"));
    for (const [slug, host, count] of [["date-calculator-days", "date", 3], ["resize-image", "images", 4]]) {
      const page = files.get("guides/" + slug + ".html").toString();
      assert.match(page, /<ol><li>.*<\/li><\/ol>/u);
      assert.equal(occurrences(page, "<li>"), count);
      assert.equal(occurrences(page, `href="https://${host}.glossquote.com/index.html"`), 2);
      assert.equal(occurrences(page, visual), Number(host === "images"));
      assert.doesNotMatch(page, /<script|<form|undefined|\[object Object\]/);
    }
    const image = files.get("guides/resize-image.html").toString();
    assert.match(image, /縮放基準.*最長邊.*目標尺寸.*設定容量上限.*嘗試壓到容量上限.*下載圖片/);
    assert.ok(image.includes('href="/guides/photo-print-ppi.html"'));
    assert.ok(files.get("guides/photo-print-ppi.html").toString().includes('href="/guides/resize-image.html"'));
    assert.equal([...files.values()].filter(bytes => bytes.toString().includes(visual)).length, 1);
  }
});

test("worked examples agree with the published guide text", () => {
  const byHost = host => guides.find(g=>g.host===host);
  assert.ok(byHost("printsize").example.text.includes(String(Math.ceil(300/25.4*300))));
  assert.ok(byHost("tiles").rows[2][1].includes(Math.ceil(11*1.1/0.36/4)+" 箱"));
  assert.ok(byHost("cuts").rows[0][1].includes((2400-2*5-3*790-2*3)+" mm"));
  assert.ok(byHost("hours").summary.includes(((80+375-45)/60).toFixed(2)));
  assert.ok(byHost("restock").summary.includes(Math.ceil(((112/14)*(3+7)+8-31)/12)+" 包"));
  assert.ok(byHost("subtitles").rows[1][1].includes((15.750-1.25).toFixed(3).replace(".",",")));
  assert.ok(byHost("bilingual-subs").rows[0][1].includes((2.5/3.5*100).toFixed(1)+"%"));
  assert.ok(byHost("reconcile").rows[1][1].includes("僅左"));
});
const testDirectory = resolve(fileURLToPath(new URL(".", import.meta.url)));
const temporaryDirectory = join(testDirectory, ".tmp");

function assertRegularDirectory(path) {
  const absolute = resolve(path);
  const details = lstatSync(absolute);
  if (!details.isDirectory() || details.isSymbolicLink() || realpathSync(absolute) !== absolute) {
    throw new Error("Test path must be a regular directory");
  }
}

function assertTreeHasNoLinks(path) {
  const details = lstatSync(path);
  if (details.isSymbolicLink()) throw new Error("Test cleanup refused a linked path");
  if (details.isDirectory()) {
    for (const name of readdirSync(path)) assertTreeHasNoLinks(join(path, name));
  } else if (!details.isFile()) {
    throw new Error("Test cleanup refused an unsupported filesystem entry");
  }
}

function safeRemoveFixtureArea(path) {
  const absolute = resolve(path);
  const rel = relative(temporaryDirectory, absolute);
  if (dirname(absolute) !== temporaryDirectory || rel === "" || rel === ".." || rel.startsWith(`..${sep}`) || isAbsolute(rel)) {
    throw new Error("Test cleanup target escaped test/.tmp");
  }
  assertRegularDirectory(temporaryDirectory);
  assertRegularDirectory(absolute);
  assertTreeHasNoLinks(absolute);
  rmSync(absolute, { recursive: true, force: false });
}

function createFixtureProject(t) {
  assertRegularDirectory(testDirectory);
  if (!existsSync(temporaryDirectory)) mkdirSync(temporaryDirectory, { recursive: false });
  assertRegularDirectory(temporaryDirectory);
  const area = mkdtempSync(join(temporaryDirectory, "fixture-"));
  t.after(() => safeRemoveFixtureArea(area));
  const root = join(area, "project");
  mkdirSync(root, { recursive: false });
  mkdirSync(join(root, "public", "styles"), { recursive: true });
  for (const [file,data] of readIcons(defaultProjectRoot())) writeFileSync(join(root,"public",file),data);
  copyFileSync(new URL("../public/styles/site.css", import.meta.url), join(root, "public", "styles", "site.css"));
  copyFileSync(new URL("../public/styles/business.css", import.meta.url), join(root, "public", "styles", "business.css"));

  const catalog = JSON.parse(JSON.stringify(originalCatalog));
  catalog.tools.push({
    slug: "third-fixture-tool",
    status: "published",
    // This fake tool must remain recent as the real catalog grows.
    publishedAt: "9999-12-31",
    urls: {
      "zh-Hant": "https://fixture.glossquote.com/index.html",
      en: "https://fixture.glossquote.com/en/index.html"
    },
    zh: {
      name: "第三個測試工具",
      description: "只用於驗證目錄更新的假資料。",
      useCase: "測試建置是否同步更新首頁。",
      example: { label: "測試範例", value: "<mark>安全文字</mark>", detail: "HTML 必須被轉義。" }
    },
    en: {
      name: "Third fixture tool",
      description: "Fake data used only to verify catalog updates.",
      useCase: "Check that a rebuild updates the homepage.",
      example: { label: "Test example", value: "<mark>safe text</mark>", detail: "HTML must be escaped." }
    }
  });
  catalog.tools.push({
    slug: "draft-fixture-tool",
    status: "draft",
    publishedAt: null,
    urls: null,
    zh: {
      name: "不可顯示的草稿",
      description: "測試草稿不會出現在公開頁面。",
      useCase: "只供離線 fixture 使用。",
      example: { label: "草稿範例", value: "999", detail: "不應輸出。" }
    },
    en: {
      name: "Hidden draft fixture",
      description: "The draft must not appear on the public page.",
      useCase: "Offline fixture only.",
      example: { label: "Draft example", value: "999", detail: "It must not be emitted." }
    }
  });

  writeFileSync(join(root, "catalog.json"), JSON.stringify(catalog), "utf8");
  return { root, area };
}

function occurrences(text, fragment) {
  return text.split(fragment).length - 1;
}

test("a real fixture rebuild adds a published third tool to both languages and excludes drafts", (t) => {
  const { root } = createFixtureProject(t);
  buildProject(root, "preview");
  const expected = expectedFilesForProject(root, "preview");
  verifyGeneratedTree(root, "preview", expected);

  for (const page of ["dist/index.html", "dist/en/index.html"]) {
    const html = readFileSync(join(root, page), "utf8");
    const fixtureName = page.includes("/en/") ? "Third fixture tool" : "第三個測試工具";
    const ogLocale = page.includes("/en/") ? "en_US" : "zh_TW";
    assert.deepEqual([...html.matchAll(/<meta property="og:locale" content="([^"]+)">/gu)].map((match) => match[1]), [ogLocale]);
    assert.ok(occurrences(html, fixtureName) >= 2, `${fixtureName} should appear in the all-tools and recent sections`);
    assert.doesNotMatch(html, /Hidden draft fixture|不可顯示的草稿/u);
    assert.match(html, /&lt;mark&gt;safe text&lt;\/mark&gt;|&lt;mark&gt;安全文字&lt;\/mark&gt;/u);
  }
});

test("production build creates exact canonical, language, robots, sitemap, redirect, and header files", (t) => {
  const { root } = createFixtureProject(t);
  buildProject(root, "production");
  const expected = expectedFilesForProject(root, "production");
  verifyGeneratedTree(root, "production", expected);

  const zh = readFileSync(join(root, "dist-production", "index.html"), "utf8");
  const en = readFileSync(join(root, "dist-production", "en", "index.html"), "utf8");
  assert.match(zh, /<meta property="og:locale" content="zh_TW">/u);
  assert.match(en, /<meta property="og:locale" content="en_US">/u);
  assert.match(en, /<html lang="en">/u);
  assert.match(zh, /hreflang="en" href="https:\/\/glossquote\.com\/en\/index\.html"/u);
  assert.match(zh, /rel="canonical" href="https:\/\/glossquote\.com\/index\.html"/u);
  assert.match(en, /rel="canonical" href="https:\/\/glossquote\.com\/en\/index\.html"/u);
  assert.match(zh, /hreflang="x-default" href="https:\/\/glossquote\.com\/index\.html"/u);
  assert.match(en, /hreflang="zh-Hant" href="https:\/\/glossquote\.com\/index\.html"/u);
  assert.match(zh, /name="robots" content="index, follow"/u);
  assert.match(readFileSync(join(root, "dist-production", "robots.txt"), "utf8"), /Sitemap: https:\/\/glossquote\.com\/sitemap\.xml/u);
  assert.match(readFileSync(join(root, "dist-production", "sitemap.xml"), "utf8"), /https:\/\/glossquote\.com\/en\/index\.html/u);
  assert.match(readFileSync(join(root, "dist-production", "_headers"), "utf8"), /connect-src 'none'/u);
  assert.equal(readFileSync(join(root, "dist-production", "_redirects"), "utf8"), "/ /index.html 301\n/en /en/index.html 301\n/en/ /en/index.html 301\n");
});

test("generated-output verification rejects missing, unexpected, and byte-tampered files", (t) => {
  const { root } = createFixtureProject(t);
  buildProject(root, "preview");
  const expected = expectedFilesForProject(root, "preview");
  verifyGeneratedTree(root, "preview", expected);

  writeFileSync(join(root, "dist", "index.html"), "tampered", "utf8");
  assert.throws(() => verifyGeneratedTree(root, "preview", expected), /Generated file differs: index\.html/u);

  buildProject(root, "preview");
  writeFileSync(join(root, "dist", "unexpected.txt"), "unexpected", "utf8");
  assert.throws(() => verifyGeneratedTree(root, "preview", expected), /unexpected: unexpected\.txt/u);

  buildProject(root, "preview");
  rmSync(join(root, "dist", "en", "index.html"));
  assert.throws(() => verifyGeneratedTree(root, "preview", expected), /missing: en\/index\.html/u);
});

test("preview stays noindex and uses local language links while production owns the public canonical URLs", (t) => {
  const { root } = createFixtureProject(t);
  buildProject(root, "preview");
  const preview = readFileSync(join(root, "dist", "index.html"), "utf8");
  assert.match(preview, /name="robots" content="noindex, nofollow"/u);
  assert.match(preview, /hreflang="en" href="\/en\/index\.html"/u);
  assert.doesNotMatch(preview, /rel="canonical"/u);
  assert.equal(readFileSync(join(root, "dist", "robots.txt"), "utf8"), "User-agent: *\nDisallow: /\n");
  assert.equal(expectedFilesForProject(root, "preview").has("sitemap.xml"), false);
});

test("linked catalog and stylesheet paths, plus remote CSS, fail before either output tree is replaced", (t) => {
  const { root, area } = createFixtureProject(t);
  const originalCatalogText = readFileSync(join(root, "catalog.json"), "utf8");
  const originalCssText = readFileSync(join(root, "public", "styles", "site.css"), "utf8");
  const expectedByMode = new Map();
  for (const mode of ["preview", "production"]) {
    buildProject(root, mode);
    expectedByMode.set(mode, expectedFilesForProject(root, mode));
  }

  const externalDirectory = join(area, "external-source");
  mkdirSync(externalDirectory, { recursive: false });
  writeFileSync(join(externalDirectory, "placeholder.txt"), "fixture", "utf8");

  const catalogPath = join(root, "catalog.json");
  rmSync(catalogPath);
  try {
    symlinkSync(externalDirectory, catalogPath, "junction");
    assert.throws(() => buildProject(root, "production"), /Linked source path is not allowed: catalog\.json/u);
    for (const mode of ["preview", "production"]) verifyGeneratedTree(root, mode, expectedByMode.get(mode));
  } finally {
    if (existsSync(catalogPath)) {
      const details = lstatSync(catalogPath);
      if (!details.isSymbolicLink()) throw new Error("Catalog junction cleanup refused an unexpected file");
      unlinkSync(catalogPath); // 上方已確認為符號連結；只移除連結，不遞迴刪除目標。
    }
    writeFileSync(catalogPath, originalCatalogText, "utf8");
  }

  const publicPath = join(root, "public");
  const preservedPublicPath = join(root, "public-source");
  const externalPublicPath = join(area, "external-public");
  mkdirSync(join(externalPublicPath, "styles"), { recursive: true });
  writeFileSync(join(externalPublicPath, "styles", "site.css"), "body { color: black; }", "utf8");
  renameSync(publicPath, preservedPublicPath);
  try {
    symlinkSync(externalPublicPath, publicPath, "junction");
    assert.throws(() => buildProject(root, "production"), /Linked source path is not allowed: public\/styles\/site\.css/u);
    for (const mode of ["preview", "production"]) verifyGeneratedTree(root, mode, expectedByMode.get(mode));
  } finally {
    if (existsSync(publicPath)) {
      const details = lstatSync(publicPath);
      if (!details.isSymbolicLink()) throw new Error("Stylesheet junction cleanup refused an unexpected directory");
      unlinkSync(publicPath); // 上方已確認為符號連結；保留外部來源目錄。
    }
    renameSync(preservedPublicPath, publicPath);
  }

  const stylesheetPath = join(root, "public", "styles", "site.css");
  writeFileSync(stylesheetPath, "body { background-image: url(https://example.invalid/pixel.png); }", "utf8");
  assert.throws(() => buildProject(root, "production"), /Stylesheet asset references are not allowed/u);
  for (const mode of ["preview", "production"]) verifyGeneratedTree(root, mode, expectedByMode.get(mode));
  writeFileSync(stylesheetPath, originalCssText, "utf8");
});

test("context links stay inside the four worked examples in both modes", () => {
  const targets = new Map([
    ["photo-print-ppi", "https://visuals.glossquote.com/zh-hant/works/afterimage-press/#gq-note"],
    ["tile-boxes", "https://visuals.glossquote.com/zh-hant/works/sill/#gq-note"],
    ["restock-packs", "https://demo.glossquote.com/guides/inventory-shortage/"],
    ["csv-composite-key", "https://demo.glossquote.com/guides/restaurant-pos/"]
  ]);
  assert.deepEqual(guides.filter(g => g.context).map(g => g.slug).sort(), [...targets.keys()].sort());
  assert.equal((4 * 3 * 0.3025).toFixed(2), "3.63");
  assert.equal(((4 * 3 - 1) * 0.3025).toFixed(2), "3.33");
  assert.equal(70 - 64, 6);
  assert.equal(70 + 30 - 64, 36);
  assert.equal(180 + 165, 345);
  for (const mode of ["preview", "production"]) {
    const files = expectedFilesForProject(defaultProjectRoot(), mode);
    for (const [slug, href] of targets) {
      for (const [path, bytes] of files) {
        assert.equal(bytes.toString().split(`href="${href}"`).length - 1, Number(path === `guides/${slug}.html`));
      }
      const page = files.get(`guides/${slug}.html`).toString();
      assert.doesNotMatch(page, /<script|<form|undefined|\[object Object\]/);
    }
    const room = files.get("guides/tile-boxes.html").toString();
    assert.match(room, /12 平方公尺，約 3.63 坪.*11 平方公尺，約 3.33 坪/);
    assert.match(files.get("guides/restock-packs.html").toString(), /70 公斤.*64 公斤.*6 公斤.*30 公斤.*36 公斤/);
    assert.match(files.get("guides/csv-composite-key.html").toString(), /第 8 桌.*單號不同.*180 ＋ 165 ＝ 345.*不能單用桌號/);
    assert.ok(files.get("guides/resize-image.html").toString().includes('href="https://visuals.glossquote.com/zh-hant/works/forma/"'));
  }
});

test("context renderer rejects arbitrary destinations and escapes all prose", () => {
  const guide = guides.find(g => g.context);
  const original = guide.context;
  try {
    for (const destination of ["javascript:alert(1)", "https://example.com", "__proto__", "toString"]) {
      guide.context = { ...original, destination };
      assert.throws(() => expectedFilesForProject(defaultProjectRoot(), "preview"), /Unknown guide context destination/);
    }
    guide.context = { ...original, before: '<img src=x onerror="alert(1)">', label: '<b>link</b>', after: '<script>bad</script>' };
    const page = expectedFilesForProject(defaultProjectRoot(), "preview").get(`guides/${guide.slug}.html`).toString();
    assert.ok(page.includes('&lt;img src=x onerror=&quot;alert(1)&quot;&gt;'));
    assert.ok(page.includes('&lt;b&gt;link&lt;/b&gt;'));
    assert.ok(page.includes('&lt;script&gt;bad&lt;/script&gt;'));
    assert.doesNotMatch(page, /<img src=x|<script|<b>/);
  } finally {
    guide.context = original;
  }
});


test("image capacity instructions match the selected format and limit state", () => {
  for (const mode of ["preview", "production"]) {
    const page = expectedFilesForProject(defaultProjectRoot(), mode).get("guides/resize-image.html").toString();
    assert.ok(page.includes('按「嘗試壓到容量上限」，查看實際尺寸和容量'));
    assert.ok(page.includes('PNG 按「產生並核對容量」，只檢查一次'));
    assert.ok(page.includes('未開啟容量上限時，按「產生圖片」'));
    assert.ok(page.includes('瀏覽器支援的 WebP 可沿用上述 JPEG 步驟'));
    assert.ok(page.includes('符合上限後才可按「下載圖片」'));
    assert.ok(!page.includes('按「產生圖片」，核對實際尺寸和容量'));
    assert.ok(!page.includes('；'));
    assert.equal(page.split('「嘗試壓到容量上限」').length - 1, 1);
  }
});

test("4x6 photo guide derives print sizes and centered phone crop in both modes", () => {
  const height = 4032 * 2 / 3;
  const lost = 3024 - height;
  for (const mode of ["preview", "production"]) {
    const html = expectedFilesForProject(defaultProjectRoot(), mode).get("guides/photo-print-ppi.html").toString();
    const lead = html.match(/<p class="guide-answer">([^<]+)<[/]p>/)[1];
    assert.ok(lead.startsWith("4×6 照片尺寸"));
    for (const text of [`${4 * 2.54} × ${6 * 2.54} 公分`, `直式需要 ${4 * 300} × ${6 * 300}`,
      `橫式則是 ${6 * 300} × ${4 * 300}`, "300 PPI", "店家實際裁切尺寸"]) assert.ok(lead.includes(text), text);
    for (const text of ["4032 × 3024", `4032 × ${height}`, `共少了 ${lost}`, `各裁掉 ${lost / 2}`,
      "左右留白", "保留原圖", `1200 ÷ 6 ＝ ${1200 / 6} PPI`, "30 × 24", "3544", "254 PPI",
      "A3、A2 海報的成品與出血尺寸"]) assert.ok(html.includes(text), text);
    assert.equal(html.split('href="https://printsize.glossquote.com/index.html"').length - 1, 2);
  }
});

const businessTopics = {
  startup: ["創業"],
  seo: ["SEO 是什麼", "SEO 優化"],
  advertising: ["廣告投放", "網路行銷", "ROAS"],
  "web-design": ["網頁設計費用", "網站設計"],
  "domain-registration": ["網址註冊", "DNS 設定"],
  ssl: ["SSL", "TLS"],
  vps: ["VPS"],
  "online-store": ["網路開店", "電子商務"],
  "website-maintenance": ["網站維護"],
  "business-consulting": ["企管課程", "企管顧問", "企業顧問"],
  ecommerce: ["電子商務", "B2B", "B2C", "C2C", "金流", "物流"],
  "online-marketing": ["網路行銷", "自然搜尋", "社群", "預約率", "付費", "退訂"],
  "management-courses": ["企管課程", "入學年度", "先修", "在職進修", "講評", "重交"]
};

test("exactly 28 paired business routes are discoverable and their metadata respects the build mode", () => {
  const topics = Object.keys(businessTopics);
  const names = ["index", ...topics].map(slug => `business/${slug}.html`);
  const paths = [...names, ...names.map(name => "en/" + name)];
  for (const mode of ["preview", "production"]) {
    const files = expectedFilesForProject(defaultProjectRoot(), mode);
    const live = mode === "production";
    const origin = live ? "https://glossquote.com/" : "/";
    const titles = new Set();
    const summaries = new Set();
    assert.equal(files.size, live ? 50 : 49);
    assert.deepEqual([...files.keys()].filter(name => name.includes("business/")).sort(), [...paths].sort());
    if (live) {
      const sitemap = [...files.get("sitemap.xml").toString().matchAll(/<loc>([^<]+)<\/loc>/gu)].map(m => m[1]);
      assert.deepEqual(sitemap.sort(), [...files.keys()].filter(k => k.endsWith(".html")).map(k => origin + k).sort());
    } else assert.equal(files.has("sitemap.xml"), false);
    for (const [prefix, other, lang, alt, locale] of [["", "en/", "zh-Hant", "en", "zh_TW"], ["en/", "", "en", "zh-Hant", "en_US"]]) {
      const home = files.get(prefix + "index.html").toString();
      const hub = files.get(prefix + names[0]).toString();
      assert.equal(occurrences(home, `href="/${prefix}business/index.html"`), 1);
      assert.ok(!home.includes("business.css"));
      assert.ok(hub.includes(prefix ? ">13 guides<" : ">13 篇指南<"));
      assert.equal(occurrences(hub, 'class="field-link"'), 13);
      for (const slug of ["index", ...topics]) {
        const path = `business/${slug}.html`;
        const html = files.get(prefix + path).toString();
        const title = html.match(/<title>([^<]+)<\/title>/u)[1];
        const summary = html.match(/<meta name="description" content="([^"]+)">/u)[1];
        titles.add(title);
        summaries.add(summary);
        for (const fragment of [
          `<html lang="${lang}">`, `<meta property="og:locale" content="${locale}">`,
          `<meta property="og:title" content="${title}">`, `<meta property="og:description" content="${summary}">`,
          `<meta property="og:type" content="${slug === "index" ? "website" : "article"}">`,
          `<meta name="robots" content="${live ? "index, follow" : "noindex, nofollow"}">`,
          '<meta name="referrer" content="no-referrer">', '<link rel="stylesheet" href="/styles/business.css">',
          `<link rel="alternate" hreflang="zh-Hant" href="${origin + path}">`,
          `<link rel="alternate" hreflang="en" href="${origin}en/${path}">`,
          `<a href="/${other + path}" lang="${alt}" hreflang="${alt}">`,
          'class="skip-link" href="#main"', '<main id="main"', "<h1>"
        ]) assert.equal(occurrences(html, fragment), 1, path + " " + fragment);
        if (live) {
          assert.ok(html.includes(`<link rel="canonical" href="${origin + prefix + path}">`));
          assert.ok(html.includes(`<link rel="alternate" hreflang="x-default" href="${origin + path}">`));
          assert.ok(html.includes(`<meta property="og:url" content="${origin + prefix + path}">`));
        } else assert.doesNotMatch(html, /glossquote\.com|rel="canonical"|x-default|og:url/u);
        assert.doesNotMatch(html, /<(?:script|iframe|form|embed|object|style)\b|\son[a-z]+=|javascript:|localStorage|sessionStorage|style="/iu);
        for (const [, href] of html.matchAll(/(?:href|src)="([/#][^"]*)"/gu)) {
          const [target, fragment] = href.split("#");
          const destination = target ? files.get(target.slice(1))?.toString() : html;
          assert.ok(destination, href);
          if (fragment) assert.equal(occurrences(destination, `id="${fragment}"`), 1, href);
        }
        if (slug === "index") continue;
        assert.equal(occurrences(html, 'href="/guides/metres-to-centimetres.html"'), Number(slug === "seo"));
        if (slug === "seo" && lang === "en") assert.ok(html.includes("original length conversion guide (Traditional Chinese)"));
        assert.equal(occurrences(hub, `href="/${prefix + path}"`), 1);
        assert.ok(html.includes(`href="/${prefix}business/index.html"`));
        assert.equal(occurrences(html, `class="field-link" href="/${prefix}business/`), 2);
        assert.equal(occurrences(html, '<label><input type="checkbox" autocomplete="off">'), 4);
        assert.equal(occurrences(html, 'class="paper-line"'), 2);
        assert.equal(occurrences(html, '<th scope="col">'), 3);
        assert.equal(occurrences(html, "<h3>"), slug === "domain-registration" ? 4 : 3);
        assert.ok(occurrences(html, '<th scope="row">') >= 2);
        if (lang === "zh-Hant") for (const keyword of businessTopics[slug]) assert.ok(html.includes(keyword), keyword);
        else {
          assert.doesNotMatch(html.replace("繁體中文", ""), /\p{Script=Han}/u);
          if (slug === "advertising") assert.ok(html.includes("online marketing"));
        }
      }
    }
    assert.equal(titles.size, 28);
    assert.equal(summaries.size, 28);
  }
});

test("business worksheets preserve the same quantities and independently computed decisions in both languages", () => {
  const files = expectedFilesForProject(defaultProjectRoot(), "production");
  const goalCPA = 1200 - 840 - 60;
  const paidShipping = 90 * (800 + 60 - 430) - 100 * (75 + 35) - 10 * 90;
  const freeShipping = paidShipping - 90 * 60;
  const cases = {
    startup: [4800 / (600 - 200), Math.ceil(4800 / (480 - 200)), (8 / 30 * 100).toFixed(1) + "%"],
    seo: [(5 / 425 * 100).toFixed(2) + "%", "425", "140", "9.5", "9.2", "14", "2026"],
    advertising: [goalCPA, 1200 / goalCPA * 100 + "%", 18 * 1200 / 6000 * 100 + "%", 6000 + 160 + 500 - 18 * 360],
    "web-design": [36000 + 6000 + 3600 + 2400, 48000 - 45000, 48000 - 3600, 320, 390, 1440],
    "domain-registration": [129 + 680 * 2, 459 * 3, 129 + 680 * 2 - 459 * 3, "AAAA", "MX", "CNAME"],
    ssl: ["*.example.com", "pay.shop.example.com", "02:00 UTC", "10:05", "SAN"],
    vps: [2048 * .75 - 400 * 2 - 130 * 4, 320 - 216, "MiB"],
    "online-store": [paidShipping, freeShipping, (paidShipping - freeShipping) / 100, Math.ceil(100 * paidShipping / freeShipping)],
    "website-maintenance": ["09:36", "10:52", 60 - 36, "RTO", "RPO"],
    "business-consulting": [(30 - 18) / 500 * 100 + "%", 9 / 300 * 100 + "%", 30 - 500 * .02]
  };
  for (const [slug, numbers] of Object.entries(cases)) {
    const [zh, en] = ["", "en/"].map(prefix => files.get(`${prefix}business/${slug}.html`).toString());
    for (const page of [zh, en]) {
      const text = page.match(/<article>([\s\S]*?)<\/article>/u)[1].replace(/<[^>]+>/gu, " ").replaceAll(",", "");
      for (const value of numbers) assert.ok(text.includes(String(value)), slug + " " + value);
    }
    assert.equal(occurrences(zh, '<th scope="row">'), occurrences(en, '<th scope="row">'));
    assert.equal(occurrences(zh, 'rel="noreferrer"'), occurrences(en, 'rel="noreferrer"'));
  }
});

test("business articles escape editorial content, reject arbitrary or cross-locale URLs and guard CSS", t => {
  const zh = operations.find(g => g.slug === "startup").zh;
  const saved = structuredClone(zh);
  try {
    zh.lead = "<em>not markup</em>";
    const html = expectedFilesForProject(defaultProjectRoot(), "preview").get("business/startup.html").toString();
    assert.ok(html.includes("&lt;em&gt;not markup&lt;/em&gt;"));
    for (const url of ["javascript:alert(1)", "https://example.org/", saved.sources[0][1].replace("zh-Hant", "en")]) {
      zh.sources[0][1] = url;
      assert.throws(() => expectedFilesForProject(defaultProjectRoot(), "production"), /Invalid business reference/u);
    }
    zh.sources.length = 0;
    assert.throws(() => expectedFilesForProject(defaultProjectRoot(), "preview"), /Missing business source/u);
  } finally { Object.assign(zh, saved); }
  const { root } = createFixtureProject(t);
  const css = join(root, "public", "styles", "business.css");
  assert.ok(readFileSync(css, "utf8").includes("@media print"));
  writeFileSync(css, "body {background:url(https://example.org/)}");
  assert.throws(() => buildProject(root, "preview"), /Stylesheet asset references/u);
  writeFileSync(css, "x".repeat(256 * 1024 + 1));
  assert.throws(() => buildProject(root, "production"), /Source file exceeds the size limit/u);
});

test("eight bilingual choices link to the relevant decision before the original case", () => {
  const sales = 1200 / ((5 - 2) / 100);
  const examples = {
    "website-maintenance": ["維護年費", "Annual costs", [12 * 2000, (5 - 2) * 900, 12 * 2000 + 3 * 900 + 3000, "10:15"]],
    "online-store": ["開店平台", "Selling platforms", ["B2B", "B2C", "C2C", sales, sales * .05, 1200 + 60000 * .02, 800 - (60000 * .03 - 1200)], 7],
    "advertising": ["投放前檢查", "Before spending", [30], 6],
    "web-design": ["製作方式", "Build options", []],
    "business-consulting": ["範圍與顧問費", "Scope and fees", [24000 + 4000, 24000 + 4000 - 27000]],
    ecommerce: ["電商模式", "Business models", ["B2C", "B2B", "C2C"]],
    "online-marketing": ["選行銷管道", "Choose a channel", [], 4],
    "management-courses": ["五類課程", "Five subject areas", [], 5]
  };
  for (const mode of ["preview", "production"]) {
    const files = expectedFilesForProject(defaultProjectRoot(), mode);
    for (const slug of Object.keys(businessTopics)) {
      for (const [index, prefix] of ["", "en/"].entries()) {
        const html = files.get(prefix + "business/" + slug + ".html").toString();
        const item = examples[slug];
        assert.equal(occurrences(html, 'href="#choice"'), item ? 1 : 0);
        assert.equal(occurrences(html, 'id="choice"'), item ? 1 : 0);
        if (!item) continue;
        assert.ok(html.includes('<a href="#choice">' + item[index] + '</a>'));
        assert.ok(html.indexOf('id="choice"') < html.indexOf('id="example"'));
        const body = html.split('<section id="choice">')[1].split("</section>")[0].replaceAll(",", "");
        assert.equal(occurrences(body, "<li><strong>"), item[3] ?? 3);
        for (const value of item[2]) assert.ok(body.includes(String(value)), slug + " " + value);
        if (slug === "advertising") {
          assert.ok(html.includes((6000 / (12 + 9)).toFixed(2)));
          assert.ok(html.includes("9 − 3 " + (index ? "=" : "＝") + " 18"));
        }
      }
    }
  }
});

test("choice headings, anchor labels and descriptions are escaped", () => {
  const choice = operations.find(g => g.slug === "online-store").en.choice;
  const saved = structuredClone(choice);
  try {
    choice.label = choice.title = choice.intro = choice.options[0][0] = choice.options[0][1] = "<em>test</em>";
    const html = expectedFilesForProject(defaultProjectRoot(), "preview").get("en/business/online-store.html").toString();
    assert.equal(occurrences(html, "&lt;em&gt;test&lt;/em&gt;"), 5);
    assert.ok(!html.includes("<em>test</em>"));
  } finally {
    Object.assign(choice, saved);
  }
});

test("each foundation guide and its practical companion have separate titles and reciprocal contextual links", () => {
  const pairs = [
    ["ecommerce", "online-store", ["電子商務", "網路開店"], ["ecommerce", "online store"]],
    ["online-marketing", "advertising", ["網路行銷", "廣告投放"], ["online marketing", "ad budget"]],
    ["management-courses", "business-consulting", ["企管課程", "企管顧問"], ["management courses", "consulting fees"]]
  ];
  for (const mode of ["preview", "production"]) {
    const files = expectedFilesForProject(defaultProjectRoot(), mode);
    for (const [a, b, zh, en] of pairs) {
      for (const [prefix, terms] of [["", zh], ["en/", en]]) {
        for (const [page, target, index] of [[a, b, 0], [b, a, 1]]) {
          const html = files.get(prefix + "business/" + page + ".html").toString();
          const title = html.match(/<title>([^<]+)<\/title>/u)[1].toLowerCase();
          const heading = html.match(/<h1>([^<]+)<\/h1>/u)[1].toLowerCase();
          assert.ok(title.startsWith(heading) && heading.includes(terms[index]), page);
          assert.ok(!heading.includes(terms[1 - index]), page);
          if (!prefix && page === "business-consulting") assert.ok(heading.includes("企業顧問"));
          const choice = html.split('<section id="choice">')[1].split("</section>")[0];
          assert.equal(occurrences(choice, 'href="/' + prefix + "business/" + target + '.html"'), 1);
        }
      }
    }
  }
});

test("worked examples reconcile orders, appointment rates and course requirements in both languages", () => {
  const files = expectedFilesForProject(defaultProjectRoot(), "production");
  const charge = 3 * 420 + 60;
  const retained = charge - 420;
  const visits = [12 - 2 - 1, 12 - 2 - 2];
  const totalVisits = visits[0] + visits[1];
  const percent = (n, total) => Number((n / total * 100).toFixed(2)) + "%";
  const individual = 20 + 10 + 10 + 15;
  const teamwork = 25 + 20;
  const cases = {
    ecommerce: {
      rows: [["17", "8", "3", "5"], ["0", "5"], ["3", "420", "60", String(charge), "5"], ["3", "5"], ["1", "420", "5", "1", "6"]],
      expected: ["A17", charge, retained, retained - 30, charge - 30, "OECD", "Shopify"],
      refs: 2
    },
    "online-marketing": {
      rows: [["120", "200"], ["12", "12"], ["2", "1", "2", "2"], ["12", "2", "1", "9", "12", "2", "2", "8"],
        ["12", "120", "10", "12", "200", "6"], ["9", "120", "7.5", "8", "200", "4"]],
      expected: [percent(12, 120), percent(12, 200), percent(visits[0], 120), percent(visits[1], 200),
        totalVisits, percent(totalVisits, 120 + 200), percent(6, 80 - 4), "UTM"],
      refs: 2
    },
    "management-courses": {
      rows: [["20"], ["10", "10"], ["3", "15"], ["2", "25"], ["20"], [String(individual), String(teamwork)]],
      expected: ["MIT", "2013", "15.761", (individual - 20) + "%", 4 * (2 + 1), 30 * 60, 30 * 60 / 45, 30 * 60 / 48],
      refs: 4
    }
  };
  assert.equal(individual + teamwork, 100);
  for (const [slug, { rows, expected, refs }] of Object.entries(cases)) {
    for (const prefix of ["", "en/"]) {
      const html = files.get(prefix + "business/" + slug + ".html").toString();
      const article = html.split("<article>")[1].split("</article>")[0].replaceAll(",", "");
      const numbers = [...article.matchAll(/<tr><th scope="row">(.+?)<\/tr>/gu)].map(m => m[1].match(/\d+(?:\.\d+)?/gu));
      assert.deepEqual(numbers, rows, prefix + slug);
      const text = article.replace(/<[^>]+>/gu, " ");
      for (const n of expected) assert.ok(text.includes(String(n)), prefix + slug + " " + n);
      assert.equal(occurrences(article, 'rel="noreferrer"'), refs);
    }
  }
});

test("companion links escape their labels and reject invalid pairings or unapproved sources", () => {
  const page = foundations.find(g => g.slug === "online-marketing");
  const saved = structuredClone(page);
  const render = () => expectedFilesForProject(defaultProjectRoot(), "preview");
  try {
    page.zh.choice.next = "<strong>channel</strong>";
    const html = render().get("business/online-marketing.html").toString();
    assert.ok(html.includes("&lt;strong&gt;channel&lt;/strong&gt;"));
    for (const slug of ["seo", "../../other", 'a" onclick="b']) {
      page.companion = slug;
      assert.throws(render, /Invalid companion guide/u);
    }
    page.companion = saved.companion;
    page.zh.sources[0][1] = page.en.sources[0][1];
    assert.throws(render, /Invalid business reference/u);
  } finally {
    Object.assign(page, saved);
  }
});

test("only the seven designated guides add a decision and a working contextual link in each language", () => {
  const expected = {
    "web-design": ["seo#decision", 3], "domain-registration": ["ssl#decision", 5],
    seo: ["web-design#decision", 5], ssl: ["domain-registration#practice", 3],
    vps: ["website-maintenance#example", 6],
    startup: ["business-consulting#practice", 2], "business-consulting": ["startup#example", 3]
  };
  for (const mode of ["preview", "production"]) {
    const files = expectedFilesForProject(defaultProjectRoot(), mode);
    for (const prefix of ["", "en/"]) {
      for (const slug of ["index", ...Object.keys(businessTopics)]) {
        const path = prefix + "business/" + slug + ".html";
        const html = files.get(path).toString();
        const item = expected[slug];
        assert.equal(occurrences(html, 'href="#decision"'), item ? 1 : 0, path);
        assert.equal(occurrences(html, 'id="decision"'), item ? 1 : 0, path);
        if (!item) continue;
        const block = html.split('<section id="decision">')[1].split("</section>")[0];
        const [target, anchor] = item[0].split("#");
        const dest = prefix + "business/" + target + ".html";
        assert.equal(occurrences(block, "<li><strong>"), item[1], path);
        assert.equal(occurrences(block, `href="/${dest}#${anchor}"`), 1);
        assert.equal(occurrences(files.get(dest).toString(), `id="${anchor}"`), 1);
        assert.ok(html.indexOf('id="decision"') < html.indexOf('id="example"'));
        assert.equal(occurrences(html, 'class="decision-reviewed"'), 1);
        assert.doesNotMatch(block, /<(?:input|button|form|script|iframe|img)\b/iu);
      }
    }
  }
});

test("Taiwan advice links preserve the original resources and pair local questions with verification steps", () => {
  const examples = {
    startup: [
      "https://startup.sme.gov.tw/home/modules/talk/", "https://startup.sme.gov.tw/home/modules/rMap/", "6281888",
      ["場地保留期限", "報名流程卡住", "保留原價和時段"], ["hold deadline", "got stuck signing up", "price and time"]
    ],
    "business-consulting": [
      "https://www.sme.gov.tw/article-tw-2893-13195", "https://data.gov.tw/dataset/29791", "1272900",
      ["中小企業認定標準", "登錄期限", "政府推薦", "誰收回舊揀貨單"], ["SME criteria", "expiry date", "Registration doesn’t mean the government recommends the provider or guarantees results.", "Who withdraws"]
    ]
  };
  for (const mode of ["preview", "production"]) {
    const files = expectedFilesForProject(defaultProjectRoot(), mode);
    for (const prefix of ["", "en/"]) {
      for (const [slug, [first, second, google, zh, en]] of Object.entries(examples)) {
        const html = files.get(prefix + "business/" + slug + ".html").toString();
        const block = html.split('<section id="decision">')[1].split("</section>")[0];
        const tools = block.split('<ul class="decision-tools">')[1].split("</ul>")[0];
        assert.deepEqual([...tools.matchAll(/<a href="([^"]+)" rel="noreferrer">([^<]+)<\/a>/gu)].map(m => m[1]), [first, second]);
        assert.equal(occurrences(tools, "(in Chinese)"), prefix ? 2 : 0);
        for (const text of prefix ? en : zh) assert.ok(block.includes(text), text);
        for (const url of [first, second, `https://support.google.com/docs/answer/${google}?hl=${prefix ? "en" : "zh-Hant"}`]) {
          assert.equal(occurrences(html, `href="${url}" rel="noreferrer"`), 1);
        }
      }
    }
  }
});

test("Taiwan support resources reject substitutions, missing links and reversed order", () => {
  const saved = structuredClone(decisions);
  const generate = () => expectedFilesForProject(defaultProjectRoot(), "preview");
  try {
    decisions.startup.zh.tools.reverse();
    assert.throws(generate, /Invalid business reference/u);
    decisions.startup.zh.tools = structuredClone(saved.startup.zh.tools);
    decisions["business-consulting"].en.tools[0][1] = saved.startup.en.tools[0][1];
    assert.throws(generate, /Invalid business reference/u);
    decisions["business-consulting"].en.tools.pop();
    assert.throws(generate, /Missing business source/u);
  } finally { Object.assign(decisions, saved); }
});

test("the bike shop exercise has one native disclosure, readable times and two booking outcomes", () => {
  const files = expectedFilesForProject(defaultProjectRoot(), "production");
  for (const [prefix, action, full, available] of [
    ["", "查看週六時段", "額滿", "可預約"], ["en/", "See Saturday times", "Full", "Available"]
  ]) {
    const html = files.get(prefix + "business/web-design.html").toString();
    const study = html.split('<section id="decision">')[1].split("</section>")[0];
    for (const side of ["before", "after"]) {
      assert.equal(occurrences(study, `aria-labelledby="repair-${side}"`), 1);
      assert.equal(occurrences(study, `id="repair-${side}"`), 1);
    }
    assert.equal(occurrences(study, "<details>"), 1);
    assert.match(study, /<details>\s*<summary>[^<>]+<\/summary>/u);
    for (const value of ["NT$350", "30", `<summary>${action}</summary>`,
      `<dt>10:00</dt><dd>${full}</dd>`, `<dt>11:00</dt><dd>${available}</dd>`, "R-17",
      prefix ? "no confirmation number" : "沒有發出成功編號"]) assert.ok(study.includes(value), value);
    assert.doesNotMatch(study, /tabindex|role="button"|foreignObject|\ssrc=/iu);
  }
});

test("Taiwan registration links pin the language and diagnosis and certificate sources stay page-specific", () => {
  const files = expectedFilesForProject(defaultProjectRoot(), "production");
  for (const prefix of ["", "en/"]) {
    const read = slug => files.get(prefix + "business/" + slug + ".html").toString();
    const twLang = prefix ? "en" : "zh-tw";
    const domain = read("domain-registration");
    for (const path of ["register/", "register/registrar.php", "qa.php"]) {
      const link = `href="https://twnic.tw/dnservice/${path}?lang=${twLang}" rel="noreferrer"`;
      assert.equal(occurrences(domain, link), 1);
      if (path !== "qa.php") assert.ok(domain.indexOf(link) < domain.indexOf('id="example"'));
    }
    for (const value of [".com.tw", "ICANN", prefix ? "tax registration" : "稅籍登記"]) assert.ok(domain.includes(value));
    const seo = read("seo");
    for (const id of ["9012289", "7440203"]) {
      assert.ok(seo.includes(`https://support.google.com/webmasters/answer/${id}?hl=${prefix ? "en" : "zh-Hant"}`));
    }
    const diagnosis = seo.split('<section id="decision">')[1].split("</section>")[0];
    for (const value of ["GSC", "noindex", "CTR", prefix ? "canonical URL" : "標準網址"]) assert.ok(diagnosis.includes(value));
    const tls = read("ssl");
    for (const value of ["DV", "OV", "EV", "SAN", "*.shop.example.com", "taipei.example.com",
      "https://www.rfc-editor.org/rfc/rfc9525.html", "https://cabforum.org/working-groups/server/baseline-requirements/requirements/"]) {
      assert.ok(tls.includes(value), value);
    }
  }
});

test("annual hosting costs reconcile monthly fees, backup, traffic and staff time in both guides", () => {
  const files = expectedFilesForProject(defaultProjectRoot(), "production");
  const plans = [[300, 80, 0, 0.5], [450, 100, 50, 2], [950, 150, 100, 0.5]];
  const rate = 600;
  const money = n => n.toLocaleString("en-US");
  for (const prefix of ["", "en/"]) {
    const html = files.get(prefix + "business/vps.html").toString();
    const rows = [...html.split('<dl class="hosting-costs">')[1].split("</dl>")[0].matchAll(/<div>([\s\S]+?)<\/div>/gu)];
    assert.equal(rows.length, plans.length);
    const annual = plans.map(([base, backup, transfer, hours], i) => {
      const fee = base + backup + transfer;
      const total = (fee + hours * rate) * 12;
      assert.ok(rows[i][1].includes(`<strong>NT$${money(total)}</strong>`));
      assert.ok(rows[i][1].includes(`(${money(fee)} + ${hours} × ${rate}) × 12`));
      for (const n of [base, backup, transfer].filter(Boolean)) assert.ok(rows[i][1].includes(String(n)));
      return total;
    });
    assert.ok(html.includes(money(annual[1] - annual[2])));
  }
});

test("the new exercise and links escape text and reject mismatched destinations", () => {
  const saved = structuredClone(decisions);
  const generate = () => expectedFilesForProject(defaultProjectRoot(), "preview");
  try {
    const design = decisions["web-design"].zh;
    design.label = design.study.notices[0][0] = design.study.action = design.link = design.steps[0][1] = "<em>test</em>";
    const html = generate().get("business/web-design.html").toString();
    assert.equal(occurrences(html, "&lt;em&gt;test&lt;/em&gt;"), 5);
    assert.ok(!html.includes("<em>test</em>"));
    const domain = decisions["domain-registration"];
    domain.zh.tools[0][1] = domain.en.tools[0][1];
    assert.throws(generate, /Invalid business reference/u);
    domain.zh.tools = structuredClone(saved["domain-registration"].zh.tools);
    decisions.ssl.en.sources[0][1] = "https://example.org/";
    assert.throws(generate, /Invalid business reference/u);
    decisions.ssl.en.sources = structuredClone(saved.ssl.en.sources);
    for (const next of [["../bad", "decision"], ["seo", "decision"], ["ssl", 'bad"'], ["ecommerce", "decision"]]) {
      decisions.seo.next = next;
      assert.throws(generate, /Invalid follow-up guide/u);
    }
  } finally { Object.assign(decisions, saved); }
});

test("dated Taiwan platform comparisons total rounded order fees and retain the separate hypothetical", () => {
  const annualFee = 390 * 12;
  const orderValue = 399;
  const entryOrderFee = Math.ceil(orderValue * .05);
  const paidOrderFee = Math.ceil(orderValue * .02);
  const annualOrders = 1200;
  const seasonalOrders = 300;
  const equalityOrders = annualFee / (entryOrderFee - paidOrderFee);
  const values = [annualFee, annualOrders * entryOrderFee, annualFee + annualOrders * paidOrderFee,
    seasonalOrders * entryOrderFee, annualFee + seasonalOrders * paidOrderFee, equalityOrders,
    annualOrders * entryOrderFee - annualOrders * orderValue * .05, 3099 * 12];
  for (const mode of ["preview", "production"]) {
    const files = expectedFilesForProject(defaultProjectRoot(), mode);
    for (const prefix of ["", "en/"]) {
      const html = files.get(prefix + "business/online-store.html").toString();
      const choice = html.split('<section id="choice">')[1].split("</section>")[0].replaceAll(",", "");
      for (const n of values) assert.ok(choice.includes(String(n)), `${prefix} ${n}`);
      for (const text of ["ShopStore", "WACA", "2026-12-28", "1200", "24", "30", "2000"]) assert.ok(choice.includes(text));
      assert.ok(choice.includes(prefix ? "paid annually" : "限年繳"));
      assert.ok(choice.includes(prefix ? "each order" : "每筆"));
      assert.ok(choice.includes(prefix ? "payment collection" : "收款"));
      assert.ok(choice.includes(prefix ? "after billing" : "帳單產生後"));
      for (const href of ["https://shopstore.tw/price/", "https://shopstore.tw/article/67", "https://www.waca.net/pricing/online-store"]) assert.equal(occurrences(html, `href="${href}"`), 1);
      if (prefix) assert.equal(occurrences(html, "(in Chinese)"), 3);
    }
  }
});

test("Google Ads trial calculations distinguish daily averages, monthly limits and budget edits", () => {
  const trial = 6000;
  const days = 10;
  const naiveDaily = trial / days;
  const dailyLimit = naiveDaily * 2;
  const fullMonth = 200 * 30.4;
  const roundedDown = Math.floor(trial / 30.4);
  assert.equal(trial / dailyLimit, 5);
  assert.ok(fullMonth > trial);
  assert.ok(roundedDown * 30.4 < trial);
  assert.equal(days * 2 * 300, trial);
  for (const mode of ["preview", "production"]) {
    const files = expectedFilesForProject(defaultProjectRoot(), mode);
    for (const prefix of ["", "en/"]) {
      const html = files.get(prefix + "business/advertising.html").toString();
      const choice = html.split('<section id="choice">')[1].split("</section>")[0].replaceAll(",", "");
      for (const n of [trial, naiveDaily, dailyLimit, fullMonth, fullMonth - trial, roundedDown, (roundedDown * 30.4).toFixed(2)]) assert.ok(choice.includes(String(n)), `${prefix} ${n}`);
      for (const text of prefix ? ["2026-12-28", "calendar month", "highest average daily budget that day × 2", "Pay for Conversions", "pay-per-lead", "billed costs", "tax", "spend before the change + new average daily budget × remaining calendar days including the edit day"] : ["2026-12-28", "曆月", "當天最高平均每日預算 × 2", "按轉換付費", "按潛在客戶付費", "已計費用", "稅費", "變更前已花費用 ＋ 新平均每日預算 × 剩餘曆日（含修改日）"]) assert.ok(choice.includes(text), text);
      for (const id of ["10486637", "10487143"]) assert.equal(occurrences(html, `href="https://support.google.com/google-ads/answer/${id}?hl=${prefix ? "en" : "zh-Hant"}"`), 1);
    }
  }
});


test("sitemap release dates require the exact canonical path and complete released bytes", () => {
  const bytes = Buffer.from("released page\n");
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  const lastmod = "2026-01-02T03:04:05Z";
  const resolveDate = createSitemapLastmod([{ lastmod, pages: { "guide.html": sha256 } }]);
  assert.equal(resolveDate("guide.html", bytes), lastmod);
  for (const path of ["unknown.html", "/guide.html", "./guide.html", "en/guide.html", "GUIDE.html", "guide.html?x=1", "guide.html#top"]) {
    assert.equal(resolveDate(path, bytes), undefined, path);
  }
  for (const changed of [Buffer.from("released page"), Buffer.from("released page\r\n"), Buffer.concat([bytes, Buffer.from(" ")])]) {
    assert.equal(resolveDate("guide.html", changed), undefined);
  }
  assert.equal(resolveDate("guide.html", undefined), undefined);
  assert.equal(resolveDate("guide.html", bytes.toString()), undefined);
});

test("public release records have valid UTC chronology and unique canonical HTML paths", () => {
  let previous = -Infinity;
  const paths = new Set();
  for (const release of sitemapReleases) {
    assert.match(release.lastmod, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
    const time = Date.parse(release.lastmod);
    assert.equal(new Date(time).toISOString(), release.lastmod.replace("Z", ".000Z"));
    assert.ok(time >= previous);
    previous = time;
    assert.ok(Number.isInteger(release.pr) && release.pr > 0);
    for (const [path, hash] of Object.entries(release.pages)) {
      assert.match(path, /^(?:[a-z0-9-]+\/)*[a-z0-9-]+\.html$/);
      assert.match(hash, /^[0-9a-f]{64}$/);
      assert.ok(!paths.has(path));
      paths.add(path);
    }
  }
});

test("production sitemap emits optional dates only for matching current HTML and preview has none", () => {
  const files = expectedFilesForProject(defaultProjectRoot(), "production");
  const xml = files.get("sitemap.xml").toString();
  const entries = [...xml.matchAll(/<url><loc>https:\/\/glossquote\.com\/([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?<\/url>/g)];
  assert.ok(entries.length > 0);
  for (const [, path, date] of entries) {
    assert.equal(date, sitemapLastmod(path, files.get(path)), path);
  }
  assert.equal((xml.match(/<lastmod>/g) || []).length, entries.filter(([, , date]) => date).length);
  assert.ok(!expectedFilesForProject(defaultProjectRoot(), "preview").has("sitemap.xml"));
});


test("catalog changes and removed guides remain buildable without carrying stale dates", () => {
  const catalog = structuredClone(originalCatalog);
  catalog.tools = [];
  const files = generateSiteFiles({ catalogInput: JSON.stringify(catalog), mode: "production", cssText: "body {}", businessCss: ".field-guide {}", icons: readIcons(defaultProjectRoot()) });
  const xml = files.get("sitemap.xml").toString();
  assert.doesNotMatch(xml, /<loc>[^<]*\/guides\//);
  for (const path of ["index.html", "en/index.html"]) {
    assert.equal(sitemapLastmod(path, files.get(path)), undefined);
    assert.ok(xml.includes(`<loc>https://glossquote.com/${path}</loc></url>`));
  }
});

test("Taiwan VPS quote checks keep each provider listing beside its exact official source in both builds", () => {
  const urls = [
    "https://host.com.tw/%E5%8F%B0%E7%81%A3VPS%E4%B8%BB%E6%A9%9F",
    "https://6do.com.tw/tw-hicloud.php",
    "https://my.6do.com.tw/index.php/store/tw-hicloud",
    "https://www.mtsc.com.tw/cloud-hosting/"
  ];
  const monthlyTotal = 840 * 12;
  const annualPayment = 9240;
  const billedTransfer = 150;
  for (const mode of ["preview", "production"]) {
    const files = expectedFilesForProject(defaultProjectRoot(), mode);
    for (const prefix of ["", "en/"]) {
      const html = files.get(prefix + "business/vps.html").toString();
      const quotes = html.split('<div class="vps-quotes">')[1].split("</div>")[0];
      const rows = [...quotes.matchAll(/<li><strong>([^<]+)<\/strong><p>(.*?)<\/p><\/li>/gu)].map(m => m[0]);
      assert.equal(rows.length, 4);
      for (const [i, url] of urls.entries()) {
        assert.equal(occurrences(rows[i], `href="${url}" rel="noreferrer"`), 1);
        assert.equal(occurrences(html, `href="${url}"`), 1);
      }
      const values = [monthlyTotal, annualPayment, monthlyTotal - annualPayment, billedTransfer,
        billedTransfer - 100, 200 - billedTransfer, 2000, 2900, 3690];
      for (const n of values) assert.ok(quotes.replaceAll(",", "").includes(String(n)), `${prefix} ${n}`);
      for (const value of ["1", "2 GB", "25 GB", "50 Mbps"]) assert.ok(rows[0].includes(value));
      for (const value of ["1 vCPU", "2 GB", "30 GB SSD", "1 Gbps", "100 GB"]) assert.ok(rows[1].includes(value));
      for (const value of ["Linux", "1 vCPU", "2 GB", "30 GB NVMe SSD", "1 Gbps", "200 GB"]) assert.ok(rows[2].includes(value));
      for (const text of prefix ? ["GB", "GiB", "2026-12-28", "Weekly VM backups cost extra", "daily-backup", "verified business", "application date", "tax treatment", "contract"] : ["GB", "GiB", "2026-12-28", "每週 VM 備份需加購", "每天備份", "企業實名", "申請當日", "含稅口徑", "合約"]) assert.ok(quotes.includes(text), text);
      if (prefix) assert.equal(occurrences(quotes, "(in Chinese)"), 4);
    }
    assert.equal([...files.values()].filter(b => b.toString().includes('class="vps-quotes"')).length, 2);
  }
});

test("VPS quote prose is escaped and its nearby references reject substitutions and reordering", () => {
  const original = structuredClone(decisions.vps.zh);
  const restore = () => { decisions.vps.zh = structuredClone(original); };
  try {
    const q = decisions.vps.zh.quotes;
    q.title = q.intro = q.follow = q.items[0][0] = q.items[0][1] = q.items[0][2][0] = "<em>quote</em>";
    const html = expectedFilesForProject(defaultProjectRoot(), "preview").get("business/vps.html").toString();
    assert.equal(occurrences(html, "&lt;em&gt;quote&lt;/em&gt;"), 6);
    assert.ok(!html.includes("<em>quote</em>"));
    restore();
    for (const href of ["javascript:alert(1)", "https://example.org/", original.quotes.items[1][2][1], original.quotes.items[0][2][1].replace("%E5", "%e5")]) {
      decisions.vps.zh.quotes.items[0][2][1] = href;
      assert.throws(() => expectedFilesForProject(defaultProjectRoot(), "preview"), /Invalid business reference/u);
    }
    restore();
    decisions.vps.zh.quotes.items.pop();
    assert.throws(() => expectedFilesForProject(defaultProjectRoot(), "production"), /Missing business source|Invalid VPS quote checks/u);
  } finally { restore(); }
});

test("later VPS content changes omit dates without affecting other sitemap entries", () => {
  const before = expectedFilesForProject(defaultProjectRoot(), "production").get("sitemap.xml").toString();
  const originals = Object.fromEntries(["zh", "en"].map(lang => [lang, structuredClone(decisions.vps[lang])]));
  const changed = ["business/vps.html", "en/business/vps.html"];
  try {
    for (const lang of ["zh", "en"]) decisions.vps[lang].quotes.title += " Updated content";
    const files = expectedFilesForProject(defaultProjectRoot(), "production");
    let expected = before;
    for (const path of changed) {
      assert.equal(sitemapLastmod(path, files.get(path)), undefined);
      const entry = [...before.matchAll(/<url>[\s\S]*?<\/url>/g)].map(match => match[0])
        .find(value => value.includes(`<loc>https://glossquote.com/${path}</loc>`));
      assert.ok(entry);
      expected = expected.replace(entry, entry.replace(/<lastmod>[^<]+<\/lastmod>/, ""));
    }
    assert.equal(files.get("sitemap.xml").toString(), expected);
  } finally {
    for (const lang of ["zh", "en"]) decisions.vps[lang] = originals[lang];
  }
});


test("bilingual sitemap release records cannot borrow a sibling page's released bytes", () => {
  const zh = Buffer.from("released Chinese article\n");
  const en = Buffer.from("released English article\n");
  const lastmod = "2026-01-02T03:04:05Z";
  const resolveDate = createSitemapLastmod([{ lastmod, pages: {
    "business/example.html": createHash("sha256").update(zh).digest("hex"),
    "en/business/example.html": createHash("sha256").update(en).digest("hex")
  } }]);
  for (const [path, bytes, sibling] of [["business/example.html", zh, en], ["en/business/example.html", en, zh]]) {
    assert.equal(resolveDate(path, bytes), lastmod);
    assert.equal(resolveDate(path, sibling), undefined);
    assert.equal(resolveDate(path, Buffer.concat([bytes, Buffer.from("Updated content")])), undefined);
    assert.equal(resolveDate("/" + path, bytes), undefined);
  }
});

test("ordinary .tw fee comparisons preserve bilingual arithmetic, adjacent sources and old practice", () => {
  const urls = ["https://www.cht.com.tw/home/enterprise/products-services/enterprise-value-added/business-app/165", "https://hosting.url.com.tw/buyurl.html"];
  for (const mode of ["preview", "production"]) {
    const files = expectedFilesForProject(defaultProjectRoot(), mode);
    const changed = [];
    for (const prefix of ["", "en/"]) {
      const path = prefix + "business/domain-registration.html";
      const html = files.get(path).toString();
      const block = html.split('<div class="domain-fees">')[1].split("</div>")[0];
      const rows = [...block.matchAll(/<li><strong>([^<]+)<\/strong><p>(.*?)<\/p><\/li>/gu)].map(m => m[0]);
      assert.equal(rows.length, 2);
      for (const [i, url] of urls.entries()) {
        assert.equal(occurrences(rows[i], `href="${url}" rel="noreferrer"`), 1);
        assert.equal(occurrences(html, `href="${url}"`), 1);
      }
      for (const n of [800, 800 * 3, 2160, 800 * 3 - 2160, 820, 820 * 3, 720, 700, 720 + 700 * 2, 820 * 3 - (720 + 700 * 2)]) assert.ok(block.replaceAll(",", "").includes(String(n)), `${path} ${n}`);
      for (const word of prefix ? ["URL.com.tw", "2026-12-29", "not market-wide", "assume unchanged", "tax", "expiry", "cost extra", "unneeded", "resells", "Net-Chinese", "hypothetical", "NT$112"] : ["URL.com.tw", "2026-12-29", "不代表全市場", "假設", "稅費", "到期", "另計", "不需要", "網路中文", "假設練習", "NT$112"]) assert.ok(block.includes(word), word);
      assert.ok(html.indexOf('class="domain-fees"') < html.indexOf('id="example"'));
      for (const value of [129 + 680 * 2, 459 * 3, 129 + 680 * 2 - 459 * 3]) assert.ok(html.replaceAll(",", "").includes(String(value)));
      if (prefix) assert.equal(occurrences(block, "(in Chinese)"), 2);
      changed.push(path);
    }
    assert.deepEqual([...files].filter(([, b]) => b.toString().includes('class="domain-fees"')).map(([p]) => p).sort(), changed.sort());
  }
});

test("domain fee text is escaped and exact page sources reject missing, swapped and foreign references", () => {
  const original = structuredClone(decisions["domain-registration"]);
  const restore = () => { decisions["domain-registration"] = structuredClone(original); };
  const generate = () => expectedFilesForProject(defaultProjectRoot(), "preview");
  try {
    const q = decisions["domain-registration"].zh.fees;
    q.title = q.intro = q.follow = q.items[0][0] = q.items[0][1] = q.items[0][2][0] = "<em>fees</em>";
    const html = generate().get("business/domain-registration.html").toString();
    assert.equal(occurrences(html, "&lt;em&gt;fees&lt;/em&gt;"), 6);
    assert.ok(!html.includes("<em>fees</em>"));
    restore();
    for (const href of ["javascript:alert(1)", "https://example.org/", original.zh.fees.items[1][2][1], original.zh.fees.items[0][2][1] + "?tracking=1"]) {
      decisions["domain-registration"].zh.fees.items[0][2][1] = href;
      assert.throws(generate, /Invalid business reference/u);
    }
    restore();
    decisions["domain-registration"].zh.fees.items.pop();
    assert.throws(generate, /Missing business source|Invalid domain fee checks/u);
    restore();
    decisions.ssl.zh.fees = structuredClone(original.zh.fees);
    assert.throws(generate, /Missing business source|Unexpected domain fee checks/u);
  } finally {
    restore();
    delete decisions.ssl.zh.fees;
  }
});


test("PR573 domain release hashes require their own paths and exact production bytes", () => {
  const pages = {
    "business/domain-registration.html": "78d11fad941d4d7828aace79aba1e8e8c211a760925bb465491cfa1af53627a7",
    "en/business/domain-registration.html": "7f1e06cab0980708239bf40e5c58023be0f596cf14256a6f2658c49c6514e2e5"
  };
  const lastmod = "2026-12-29T02:20:19Z";
  const resolveDate = createSitemapLastmod([{ lastmod, pages }]);
  const files = expectedFilesForProject(defaultProjectRoot(), "production");
  for (const [path, sha256] of Object.entries(pages)) {
    const bytes = files.get(path);
    const matchesRelease = createHash("sha256").update(bytes).digest("hex") === sha256;
    const expected = matchesRelease ? lastmod : undefined;
    assert.equal(resolveDate(path, bytes), expected);
    if (matchesRelease) assert.equal(sitemapLastmod(path, bytes), lastmod);
    const sibling = Object.keys(pages).find(other => other !== path);
    assert.equal(resolveDate(path, files.get(sibling)), undefined);
    assert.equal(resolveDate(path, Buffer.concat([bytes, Buffer.from("Changed article")])), undefined);
    assert.equal(resolveDate("/" + path, bytes), undefined);
    assert.equal(resolveDate(path, undefined), undefined);
  }
});

test("later domain article edits drop only their hash-bound sitemap dates", () => {
  const before = expectedFilesForProject(defaultProjectRoot(), "production").get("sitemap.xml").toString();
  const original = structuredClone(decisions["domain-registration"]);
  try {
    for (const locale of ["zh", "en"]) decisions["domain-registration"][locale].fees.title += " revised";
    const files = expectedFilesForProject(defaultProjectRoot(), "production");
    let expected = before;
    for (const path of ["business/domain-registration.html", "en/business/domain-registration.html"]) {
      assert.equal(sitemapLastmod(path, files.get(path)), undefined);
      const entry = [...before.matchAll(/<url>[\s\S]*?<\/url>/g)].map(match => match[0])
        .find(value => value.includes(`<loc>https://glossquote.com/${path}</loc>`));
      assert.ok(entry);
      expected = expected.replace(entry, entry.replace(/<lastmod>[^<]+<\/lastmod>/, ""));
    }
    assert.equal(files.get("sitemap.xml").toString(), expected);
  } finally {
    decisions["domain-registration"] = original;
  }
});

test("four ecommerce orders distinguish structured remote ordering from human chat and on-premise kiosks", () => {
  const source = "https://www.oecd.org/en/publications/the-2025-oecd-definition-of-e-commerce-and-guidelines-for-interpretation_2254f1de-en.html";
  const values = { included: (1 + 3) * 420, total: (1 + 2 + 3 + 4) * 420, countShare: 2 / 4 * 100, valueShare: (1 + 3) / (1 + 2 + 3 + 4) * 100 };
  for (const mode of ["preview", "production"]) {
    const files = expectedFilesForProject(defaultProjectRoot(), mode);
    const paths = ["business/ecommerce.html", "en/business/ecommerce.html"];
    assert.deepEqual([...files].filter(([, b]) => b.toString().includes('id="order-check"')).map(([p]) => p).sort(), paths.sort());
    for (const [lang, prefix] of ["", "en/"].entries()) {
      const html = files.get(prefix + "business/ecommerce.html").toString();
      const block = html.split('<section id="order-check">')[1].split("</section>")[0];
      const orders = [...block.matchAll(/<li><strong>(.*?)<\/strong><p>(.*?)<\/p><\/li>/gu)];
      assert.equal(orders.length, 4);
      for (const [i, row] of orders.entries()) assert.ok(row[1].includes(String(i + 1)));
      assert.ok(orders[1][2].includes(lang ? "At home" : "在家"));
      assert.ok(block.includes(lang ? "Count each order once" : "每張訂單計一次"));
      assert.ok(block.includes(lang ? "4 orders" : "共 4 筆"));
      assert.doesNotMatch(block.replace(/<[^>]+>/gu, " "), /;|；|不是|not individual|tool names, not|orders buy/iu);
      const answers = [...block.matchAll(/<dt>(.*?)<\/dt><dd>(.*?)<\/dd>/gu)];
      assert.deepEqual(answers.map(m => m[1]), lang ? ["A counts", "B does not count", "C counts", "D does not count"] : ["甲計入", "乙不計入", "丙計入", "丁不計入"]);
      for (const word of lang ? ["at home", "pays and collects in store", "human clerk", "online transfer", "same messaging app", "catalogue", "checkout button", "automatically", "inside the physical shop"] : ["在家", "到店付款取貨", "真人店員", "線上轉帳", "同一通訊軟體", "商品目錄", "結帳按鈕", "自動接單", "實體店內"]) assert.ok(block.includes(word), word);
      for (const word of lang ? ["Four shoppers place four independent orders at the same retail shop", "NT$420 per bag", "shipping, discounts and returns", "A17 below covers payments and returns", "All four are B2C", "statistical", "QR", "15–17", "19–20"] : ["四位消費者分別向同一家零售店各下一筆獨立訂單", "每個 NT$420", "不計運費、折扣與退貨", "下方 A17 另練習付款與退貨", "四筆都是 B2C", "統計", "QR", "15–17", "19–20"]) assert.ok(block.includes(word), word);
      for (const n of [values.included, values.total]) assert.ok(block.replaceAll(",", "").includes("NT$" + n));
      for (const n of [values.countShare, values.valueShare]) assert.ok(block.includes(n + "%"));
      assert.ok(block.includes("2 ÷ 4 = 50%"));
      assert.ok(block.includes("1,680 ÷ 4,200 = 40%"));
      assert.equal(occurrences(block, 'href="#order-answers"'), 1);
      assert.equal(occurrences(block, 'id="order-answers"'), 1);
      assert.ok(block.indexOf('href="#order-answers"') < block.indexOf('id="order-answers"'));
      assert.ok(html.indexOf('id="choice"') < html.indexOf('id="order-check"'));
      assert.ok(html.indexOf('id="order-check"') < html.indexOf('id="example"'));
      assert.equal(occurrences(block, 'href="#references"'), 1);
      assert.equal(occurrences(html, `href="${source}" rel="noreferrer"`), 1);
      assert.doesNotMatch(block, /<(?:details|summary|input|button|form|script|iframe|img)\b|hidden|display:/iu);
    }
  }
});

test("ecommerce exercise text is escaped and the four-order scope and approved reference are enforced", () => {
  const page = foundations.find(g => g.slug === "ecommerce");
  const original = structuredClone(page.zh);
  const generate = () => expectedFilesForProject(defaultProjectRoot(), "preview");
  const restore = () => { page.zh = structuredClone(original); };
  try {
    const q = page.zh.orderExercise;
    q.title = q.intro = q.orders[0][0] = q.orders[0][1] = q.prompt = q.jump = q.answerTitle = q.answers[0][0] = q.answers[0][1] = q.totals[0] = q.boundary = q.reference = "<em>exercise</em>";
    const html = generate().get("business/ecommerce.html").toString();
    assert.equal(occurrences(html, "&lt;em&gt;exercise&lt;/em&gt;"), 12);
    assert.ok(!html.includes("<em>exercise</em>"));
    restore();
    for (const key of ["orders", "answers", "totals"]) {
      page.zh.orderExercise[key].pop();
      assert.throws(generate, /Invalid ecommerce order exercise/u);
      restore();
    }
    for (const href of ["javascript:alert(1)", "https://example.org/", original.sources[1][1]]) {
      page.zh.sources[0][1] = href;
      assert.throws(generate, /Invalid business reference/u);
    }
    restore();
    const other = foundations.find(g => g.slug === "online-marketing");
    other.zh.orderExercise = structuredClone(original.orderExercise);
    try { assert.throws(generate, /Unexpected ecommerce order exercise/u); }
    finally { delete other.zh.orderExercise; }
  } finally { restore(); }
});


test("PR575 ecommerce release hashes require their own paths and exact production bytes", () => {
  const pages = {
    "business/ecommerce.html": "dc1846b60c1499656e5dfc9f3659bd08162239853e0c8a65de7f08853bb28b24",
    "en/business/ecommerce.html": "73c551b2acb450180f1a24e29b8946fbaf3b359357631b41fe66a5dcc74a1640"
  };
  const lastmod = "2026-12-30T02:46:56Z";
  const resolveDate = createSitemapLastmod([{ lastmod, pages }]);
  const files = expectedFilesForProject(defaultProjectRoot(), "production");
  for (const [path, sha256] of Object.entries(pages)) {
    const bytes = files.get(path);
    const matchesRelease = createHash("sha256").update(bytes).digest("hex") === sha256;
    const expected = matchesRelease ? lastmod : undefined;
    assert.equal(resolveDate(path, bytes), expected);
    if (matchesRelease) assert.equal(sitemapLastmod(path, bytes), lastmod);
    const sibling = Object.keys(pages).find(other => other !== path);
    assert.equal(resolveDate(path, files.get(sibling)), undefined);
    assert.equal(resolveDate(path, Buffer.concat([bytes, Buffer.from("Changed article")])), undefined);
    assert.equal(resolveDate("/" + path, bytes), undefined);
    assert.equal(resolveDate(path, undefined), undefined);
  }
});

test("later ecommerce article edits drop only their hash-bound sitemap dates", () => {
  const before = expectedFilesForProject(defaultProjectRoot(), "production").get("sitemap.xml").toString();
  const page = foundations.find(g => g.slug === "ecommerce");
  const original = structuredClone(page);
  try {
    for (const locale of ["zh", "en"]) page[locale].orderExercise.title += " revised";
    const files = expectedFilesForProject(defaultProjectRoot(), "production");
    let expected = before;
    for (const path of ["business/ecommerce.html", "en/business/ecommerce.html"]) {
      assert.equal(sitemapLastmod(path, files.get(path)), undefined);
      const entry = [...before.matchAll(/<url>[\s\S]*?<\/url>/g)].map(match => match[0])
        .find(value => value.includes(`<loc>https://glossquote.com/${path}</loc>`));
      assert.ok(entry);
      expected = expected.replace(entry, entry.replace(/<lastmod>[^<]+<\/lastmod>/, ""));
    }
    assert.equal(files.get("sitemap.xml").toString(), expected);
  } finally {
    page.zh = original.zh;
    page.en = original.en;
  }
});

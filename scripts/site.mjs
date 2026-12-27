import { validateCatalog } from "./catalog.mjs";
import { guides } from "./guides.mjs";
import { businessPages } from "./business.mjs";
import { sitemapLastmod } from "./sitemap-dates.mjs";

export const PRODUCTION_ORIGIN = "https://glossquote.com";
export const OUTPUT_DIRECTORY = Object.freeze({ preview: "dist", production: "dist-production" });
export const STYLESHEET_MAX_BYTES = 256 * 1024;

const iconLinks = '<link rel="icon" type="image/png" sizes="96x96" href="/favicon.png">\n    <link rel="icon" type="image/svg+xml" sizes="any" href="/favicon.svg">';
const brandMark = '<img class="brand-mark" src="/favicon.svg" width="22" height="22" alt="" aria-hidden="true">';

const COPY = Object.freeze({
  zh: {
    lang: "zh-Hant",
    htmlLocale: "zh_TW",
    title: "GlossQuote｜免費線上工具，在瀏覽器完成日常工作",
    description: "在 GlossQuote 找到需要的免費線上工具。查看實際範例與處理方式，再於瀏覽器直接操作。",
    headline: "日常小事，順手完成。",
    introduction: "把常用工具放在手邊，先看範例，再開始使用。",
    findTools: "找工具",
    examplesHeading: "架站與經營案例",
    toolsHeading: "所有工具",
    toolsIntro: "選一項工具，查看範例後直接開始。",
    openTool: "開啟工具",
    recentHeading: "最近上架",
    recentIntro: "依實際發布日期排列。",
    recentEmpty: "目前還沒有公開工具。",
    aboutHeading: "輸入內容如何處理",
    aboutIntro: "本首頁只提供導覽。開啟工具後，計算在該工具頁面的瀏覽器內完成；託管服務仍會處理載入網頁所需的連線資訊。",
    faqHeading: "常見問題",
    privacyQuestion: "我輸入的數值會傳到 GlossQuote 嗎？",
    privacyAnswer: "計算在各工具的瀏覽器頁面內完成。本首頁不收集輸入內容；提供網頁的託管服務仍會處理連線所需的技術資訊。",
    localQuestion: "這個首頁會替我計算嗎？",
    localAnswer: "不會。請開啟對應工具，在工具頁面輸入資料並查看計算規則。",
    backToTools: "回到工具",
    moreSites: "更多 GlossQuote 網站",
    studioLink: "試用商業系統，練習點餐、美髮預約和進銷存",
    visualsLink: "探索互動作品，試擺家具、估算裝修費或選配鍵盤",
    siteNotice: "各網站的資料處理方式不同。試用時請使用範例資料。",
    toTop: "回到頁首",
  },
  en: {
    lang: "en",
    htmlLocale: "en_US",
    title: "GlossQuote | Free Online Tools for Everyday Tasks",
    description: "Find free online tools for everyday tasks. Review a practical example and how your input is handled, then use the tool in your browser.",
    headline: "Everyday tasks, simply done.",
    introduction: "Keep useful tools close at hand. See an example, then get started.",
    findTools: "Find a tool",
    examplesHeading: "Website and business examples",
    toolsHeading: "All tools",
    toolsIntro: "Choose a tool, review its example, and open it directly.",
    openTool: "Open tool",
    recentHeading: "Recently added",
    recentIntro: "Sorted by actual publication date.",
    recentEmpty: "There are no published tools yet.",
    aboutHeading: "How input is handled",
    aboutIntro: "This homepage is a directory. Calculations run in the browser on each tool page; the hosting service still processes the connection information needed to serve a page.",
    faqHeading: "Frequently asked questions",
    privacyQuestion: "Are my values sent to GlossQuote?",
    privacyAnswer: "Calculations run in the browser on each tool page. This homepage does not collect your inputs; the website hosting service still processes technical information needed for connections.",
    localQuestion: "Does this homepage calculate anything?",
    localAnswer: "No. Open a tool to enter your values and read the calculation rules on its page.",
    backToTools: "Back to tools",
    moreSites: "More from GlossQuote",
    studioLink: "Try business software for orders, salon appointments and inventory",
    visualsLink: "Explore interactive sites for room layouts, renovation costs and custom keyboards",
    siteNotice: "Each site handles data separately. Use sample data when trying a demo.",
    toTop: "Back to top",
  }
});

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/gu, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function sortPublished(tools) {
  return tools
    .filter((tool) => tool.status === "published")
    .sort((left, right) => {
      if (left.publishedAt !== right.publishedAt) return left.publishedAt > right.publishedAt ? -1 : 1;
      return left.slug < right.slug ? -1 : left.slug > right.slug ? 1 : 0;
    });
}

function toolRows(tools, locale, copy) {
  if (tools.length === 0) return `<p class="empty-state">${escapeHtml(copy.recentEmpty)}</p>`;

  return `<ul class="tool-list">${tools.map((tool) => {
    const content = tool[locale];
    const url = tool.urls[copy.lang];
    const guide = locale === "zh" && guides.find(item => toolUrl(item) === url);
    return `<li class="tool-list-item">
      <article class="tool-row">
        <div class="tool-copy">
          <h3>${escapeHtml(content.name)}</h3>
          <p class="tool-description">${escapeHtml(content.description)}</p>
          <p class="tool-use-case">${escapeHtml(content.useCase)}</p>
          <a class="tool-action" href="${escapeHtml(url)}">${escapeHtml(copy.openTool)}：${escapeHtml(content.name)}</a>
          ${guide ? `<p class="guide-hint"><a href="/${guideFile(guide)}">${escapeHtml(guide.title)}</a></p>` : ""}
        </div>
        <div class="tool-example">
          <span class="example-label">${escapeHtml(content.example.label)}</span>
          <p class="example-value">${escapeHtml(content.example.value)}</p>
          <p class="example-detail">${escapeHtml(content.example.detail)}</p>
        </div>
      </article>
    </li>`;
  }).join("")}</ul>`;
}

function recentRows(tools, locale, copy) {
  if (tools.length === 0) return `<p class="empty-state">${escapeHtml(copy.recentEmpty)}</p>`;
  return `<ul class="recent-list">${tools.map((tool) => {
    const content = tool[locale];
    return `<li class="recent-row">
      <a href="${escapeHtml(tool.urls[copy.lang])}">${escapeHtml(content.name)}</a>
      <time datetime="${escapeHtml(tool.publishedAt)}">${escapeHtml(tool.publishedAt)}</time>
    </li>`;
  }).join("")}</ul>`;
}

function metadata(locale, mode) {
  const copy = COPY[locale];
  const chineseUrl = `${PRODUCTION_ORIGIN}/index.html`;
  const englishUrl = `${PRODUCTION_ORIGIN}/en/index.html`;
  const selfUrl = locale === "zh" ? chineseUrl : englishUrl;
  const alternateZh = mode === "production" ? chineseUrl : "/index.html";
  const alternateEn = mode === "production" ? englishUrl : "/en/index.html";
  const canonical = mode === "production" ? `<link rel="canonical" href="${selfUrl}">
    <link rel="alternate" hreflang="zh-Hant" href="${alternateZh}">
    <link rel="alternate" hreflang="en" href="${alternateEn}">
    <link rel="alternate" hreflang="x-default" href="${chineseUrl}">` : `<link rel="alternate" hreflang="zh-Hant" href="${alternateZh}">
    <link rel="alternate" hreflang="en" href="${alternateEn}">`;
  const robots = mode === "production" ? "index, follow" : "noindex, nofollow";
  const ogUrl = mode === "production" ? `<meta property="og:url" content="${selfUrl}">` : "";

  return `<meta name="description" content="${escapeHtml(copy.description)}">
    <meta name="robots" content="${robots}">
    <meta name="referrer" content="no-referrer">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="${copy.htmlLocale}">
    <meta property="og:title" content="${escapeHtml(copy.title)}">
    <meta property="og:description" content="${escapeHtml(copy.description)}">
    ${ogUrl}
    ${canonical}`;
}

const guideFile = g => "guides/" + g.slug + ".html";
const toolUrl = g => "https://" + g.host + ".glossquote.com/index.html";
const contextDestinations = new Map([
  ["poster-size", "https://visuals.glossquote.com/zh-hant/works/afterimage-press/#gq-note"],
  ["room-area", "https://visuals.glossquote.com/zh-hant/works/sill/#gq-note"],
  ["inventory-shortage", "https://demo.glossquote.com/guides/inventory-shortage/"],
  ["restaurant-pos", "https://demo.glossquote.com/guides/restaurant-pos/"]
]);
function renderContext(context) {
  if (!context) return "";
  const href = contextDestinations.get(context.destination);
  if (!href) throw new Error("Unknown guide context destination");
  return `\n          <p>${escapeHtml(context.before)}<a href="${href}">${escapeHtml(context.label)}</a>${escapeHtml(context.after)}</p>`;
}
function renderGuide(g, available, mode, name) {
  const title = escapeHtml(g.title + "｜GlossQuote");
  const canonical = PRODUCTION_ORIGIN + "/" + guideFile(g);
  const next = available.find(x => x.slug === g.related);
  const instructions = Array.isArray(g.use)
    ? `<ol>${g.use.map(step => `<li>${escapeHtml(step)}</li>`).join("")}</ol>`
    : `<p>${escapeHtml(g.use)}</p>`;
  const link = `<a class="primary-action" href="${toolUrl(g)}">開啟${escapeHtml(name)}</a>`;
  return `<!doctype html>
<html lang="zh-Hant">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title}</title>
    <meta name="description" content="${escapeHtml(g.summary)}">
    <meta name="robots" content="${mode === "production" ? "index, follow" : "noindex, nofollow"}">
    <meta name="referrer" content="no-referrer">
    <meta property="og:locale" content="zh_TW">
    <meta property="og:type" content="article">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${escapeHtml(g.summary)}">
    ${mode === "production" ? `<link rel="canonical" href="${canonical}"><meta property="og:url" content="${canonical}">` : ""}
    ${iconLinks}
    <link rel="stylesheet" href="/styles/site.css">
  </head>
  <body>
    <a class="skip-link" href="#main">跳至文章</a>
    <div class="page-shell">
      <header class="site-header">
        <a class="brand" href="/index.html">${brandMark}GlossQuote</a>
        <nav class="primary-nav" aria-label="主要導覽"><a href="/index.html#guides">實作指南</a><a href="/index.html#all-tools">所有工具</a></nav>
      </header>
      <main id="main" class="guide-body">
        <article>
          <p class="guide-topic">${escapeHtml(g.topic)}　／　實作指南</p>
          <h1>${escapeHtml(g.title)}</h1>
          <p class="guide-answer">${escapeHtml(g.summary)}</p>
          ${link}
          <h2>${escapeHtml(g.question)}</h2>
          <p>${escapeHtml(g.method)}</p>
          <figure>
            <figcaption>${escapeHtml(g.label)}</figcaption>
            <dl>${g.rows.map(([key, value]) => `<div><dt>${escapeHtml(key)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}</dl>
          </figure>
          <h2>跟著範例試一次</h2>
          ${instructions}${g.example ? `
          <h2>${escapeHtml(g.example.heading)}</h2>
          <p>${escapeHtml(g.example.text)}</p>` : ""}
          <h2>${escapeHtml(g.edge)}</h2>
          <p>${escapeHtml(g.note)}</p>${g.visual ? `
          <p><a href="https://visuals.glossquote.com/zh-hant/works/${escapeHtml(g.visual.work)}/">${escapeHtml(g.visual.label)}</a>${escapeHtml(g.visual.text)}</p>` : ""}${renderContext(g.context)}
          ${link}
        </article>
        ${next ? `<aside><strong>延伸閱讀</strong><br><a href="/${guideFile(next)}">${escapeHtml(next.title)}</a></aside>` : ""}
      </main>
      <footer class="site-footer"><span>GlossQuote</span><a href="/index.html#guides">其他實作指南</a></footer>
    </div>
  </body>
</html>
`;
}

const businessExamples = [
  { slug: "web-design", zh: "兩份網頁設計報價怎麼比？", en: "How do I compare web design quotes?" },
  { slug: "domain-registration", zh: "網址註冊加續約，三年要花多少錢？", en: "What will a domain cost over three years?" },
  { slug: "website-maintenance", zh: "網站維護怎麼做備份還原演練？", en: "How do I test a website restore?" },
  { slug: "ecommerce", zh: "電子商務訂單退款後怎麼對帳？", en: "How do I reconcile an ecommerce refund?" },
  { slug: "online-marketing", zh: "網路行銷怎麼比較各管道的來客數？", en: "Which marketing channel drives store visits?" },
  { slug: "management-courses", zh: "怎麼用課綱比較企管課程？", en: "How do I compare management course syllabi?" }
];

function exampleLinks(locale, pages) {
  const prefix = locale === "en" ? "en/" : "";
  return businessExamples.map(example => {
    const path = `${prefix}business/${example.slug}.html`;
    if (!pages.has(path)) throw new Error(`Missing business example: ${path}`);
    return `<li><a href="/${escapeHtml(path)}">${escapeHtml(example[locale])}</a></li>`;
  }).join("");
}

function renderPage(locale, mode, tools, available, business) {
  const copy = COPY[locale];
  const otherLocale = locale === "zh" ? "en" : "zh";
  const currentHref = locale === "zh" ? "/index.html" : "/en/index.html";
  const otherHref = locale === "zh" ? "/en/index.html" : "/index.html";
  const currentName = locale === "zh" ? "繁體中文" : "English";
  const otherName = locale === "zh" ? "English" : "繁體中文";
  const toolList = toolRows(tools, locale, copy);
  const recent = recentRows(tools.slice(0, 3), locale, copy);

  return `<!doctype html>
<html lang="${copy.lang}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(copy.title)}</title>
    ${metadata(locale, mode)}
    ${iconLinks}
    <link rel="stylesheet" href="/styles/site.css">
  </head>
  <body id="top">
    <a class="skip-link" href="#main">${locale === "zh" ? "跳至主要內容" : "Skip to main content"}</a>
    <div class="page-shell">
      <header class="site-header">
        <a class="brand" href="${currentHref}" aria-label="GlossQuote — ${currentName}">
          ${brandMark}
          <span>GlossQuote</span>
        </a>
        <nav class="header-nav" aria-label="${locale === "zh" ? "主要導覽" : "Primary navigation"}">
          <div class="primary-nav">
            <a href="#all-tools">${escapeHtml(copy.toolsHeading)}</a>
            ${available.length && locale === "zh" ? '<a href="#guides">實作指南</a>' : ""}
            <a href="https://review.glossquote.com${locale === "en" ? "/en/index.html" : "/index.html"}">${locale === "zh" ? "新工具檢查區" : "New tool previews"}</a>
            <a href="#about">${locale === "zh" ? "資料與隱私" : "Privacy"}</a>
          </div>
          <div class="language-nav" aria-label="${locale === "zh" ? "語言" : "Language"}">
            <a href="${currentHref}" lang="${copy.lang}" hreflang="${copy.lang}" aria-current="page">${currentName}</a>
            <a href="${otherHref}" lang="${COPY[otherLocale].lang}" hreflang="${COPY[otherLocale].lang}">${otherName}</a>
          </div>
        </nav>
      </header>

      <main id="main">
        <section class="hero" aria-labelledby="page-title">
          <h1 id="page-title">${escapeHtml(copy.headline)}</h1>
          <div class="hero-copy">
            <p>${escapeHtml(copy.introduction)}<br>
              ${locale === "zh" ? '<a href="/business/index.html">網站與經營指南，從架站、SEO 到開店成本</a>' : '<a href="/en/business/index.html">Business guides for websites, SEO and online stores</a>'}
            </p>
            <a class="primary-action" href="#all-tools">${escapeHtml(copy.findTools)}</a>
          </div>
        </section>

        ${available.length && locale === "zh" ? `<section class="guide-index" id="guides" aria-labelledby="guides-title">
          <h2 id="guides-title">實作指南</h2>
          <ul>${available.map(g => `<li><a href="/${guideFile(g)}">${escapeHtml(g.title)}</a></li>`).join("")}</ul>
        </section>` : ""}
        <nav class="guide-index" id="business-examples" aria-labelledby="examples-title">
          <h2 id="examples-title">${escapeHtml(copy.examplesHeading)}</h2>
          <ul>${exampleLinks(locale, business)}</ul>
        </nav>
        <section id="all-tools" aria-labelledby="tools-title">
          <header class="section-heading">
            <div>
              <h2 id="tools-title">${escapeHtml(copy.toolsHeading)}</h2>
              <p>${escapeHtml(copy.toolsIntro)}</p>
            </div>
          </header>
          ${toolList}
        </section>

        <section class="recent" id="recent-tools" aria-labelledby="recent-title">
          <header class="section-heading">
            <div>
              <h2 id="recent-title">${escapeHtml(copy.recentHeading)}</h2>
              <p>${escapeHtml(copy.recentIntro)}</p>
            </div>
          </header>
          ${recent}
        </section>

        <section class="about" id="about" aria-labelledby="about-title">
          <div class="about-intro">
            <h2 id="about-title">${escapeHtml(copy.aboutHeading)}</h2>
            <p>${escapeHtml(copy.aboutIntro)}</p>
          </div>
          <div class="faq" aria-labelledby="faq-title">
            <h3 id="faq-title">${escapeHtml(copy.faqHeading)}</h3>
            <details>
              <summary>${escapeHtml(copy.privacyQuestion)}</summary>
              <p>${escapeHtml(copy.privacyAnswer)}</p>
            </details>
            <details>
              <summary>${escapeHtml(copy.localQuestion)}</summary>
              <p>${escapeHtml(copy.localAnswer)}</p>
            </details>
          </div>
        </section>
      </main>

      <nav class="guide-index" aria-labelledby="more-sites-title">
        <h2 id="more-sites-title">${escapeHtml(copy.moreSites)}</h2>
        <ul>
          <li><a href="${locale === "zh" ? "https://demo.glossquote.com/" : "https://demo.glossquote.com/?lang=en"}">${escapeHtml(copy.studioLink)}</a></li>
          <li><a href="${locale === "zh" ? "https://visuals.glossquote.com/zh-hant/" : "https://visuals.glossquote.com/en/"}">${escapeHtml(copy.visualsLink)}</a></li>
        </ul>
        <p class="guide-hint">${escapeHtml(copy.siteNotice)}</p>
      </nav>

      <footer class="site-footer">
        <span>GlossQuote</span>
        <a href="#top">${escapeHtml(copy.toTop)}</a>
        <a href="#all-tools">${escapeHtml(copy.backToTools)}</a>
      </footer>
    </div>
  </body>
</html>
`;
}

function headersFile(mode) {
  const lines = [
    "/*",
    "  Content-Security-Policy: default-src 'none'; base-uri 'none'; object-src 'none'; script-src 'none'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'none'; form-action 'none'; frame-ancestors 'none'; media-src 'none'; worker-src 'none'",
    "  Referrer-Policy: no-referrer",
    "  X-Content-Type-Options: nosniff",
    "  X-Frame-Options: DENY",
    "  Permissions-Policy: camera=(), geolocation=(), microphone=(), payment=(), usb=()",
    "  Cross-Origin-Opener-Policy: same-origin"
  ];
  if (mode === "production") lines.push("  Strict-Transport-Security: max-age=31536000");
  return `${lines.join("\n")}\n`;
}

function robotsFile(mode) {
  if (mode === "preview") return "User-agent: *\nDisallow: /\n";
  return `User-agent: *\nAllow: /\nSitemap: ${PRODUCTION_ORIGIN}/sitemap.xml\n`;
}

function sitemapFile(available, business, files) {
  const paths = ["index.html", "en/index.html", ...available.map(guideFile), ...business.keys()];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(path => {
    const lastmod = sitemapLastmod(path, files.get(path));
    return `  <url><loc>${PRODUCTION_ORIGIN}/${path}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`;
  }).join("\n")}\n</urlset>\n`;
}

export function generateSiteFiles({ catalogInput, mode, cssText, businessCss, icons }) {
  if (mode !== "preview" && mode !== "production") throw new Error("Mode must be preview or production");
  validateStylesheet(cssText);
  validateStylesheet(businessCss);

  const catalog = validateCatalog(catalogInput);
  const tools = sortPublished(catalog.tools);
  const published = new Map(tools.map(tool => [tool.urls["zh-Hant"], tool.zh.name]));
  const available = guides.filter(g => published.has(toolUrl(g)));
  const business = businessPages({ mode, origin: PRODUCTION_ORIGIN, locales: COPY, esc: escapeHtml, iconLinks, brandMark,
    hasLengthCase: available.some(g => g.slug === "metres-to-centimetres") });
  const files = new Map([
    ["index.html", Buffer.from(renderPage("zh", mode, tools, available, business), "utf8")],
    ["en/index.html", Buffer.from(renderPage("en", mode, tools, available, business), "utf8")],
    ...icons,
    ["styles/site.css", Buffer.from(cssText, "utf8")],
    ["styles/business.css", Buffer.from(businessCss, "utf8")],
    ...business,
    ["_headers", Buffer.from(headersFile(mode), "utf8")],
    ["_redirects", Buffer.from("/ /index.html 301\n/en /en/index.html 301\n/en/ /en/index.html 301\n", "utf8")],
    ["robots.txt", Buffer.from(robotsFile(mode), "utf8")]
  ]);
  for (const g of available) files.set(guideFile(g), Buffer.from(renderGuide(g, available, mode, published.get(toolUrl(g))), "utf8"));
  if (mode === "production") files.set("sitemap.xml", Buffer.from(sitemapFile(available, business, files), "utf8"));
  return files;
}

export { escapeHtml };

export function validateStylesheet(cssText) {
  if (typeof cssText !== "string" || Buffer.byteLength(cssText, "utf8") > STYLESHEET_MAX_BYTES) {
    throw new Error("Stylesheet input is invalid or exceeds the size limit");
  }
  if (/@import\b|url\s*\(|@font-face\b/iu.test(cssText)) {
    throw new Error("Stylesheet asset references are not allowed");
  }
  return cssText;
}

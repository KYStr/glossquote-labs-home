import { decisions } from "./business-decisions.mjs";
import { web } from "./business-web.mjs";
import { operations } from "./business-operations.mjs";
import { foundations } from "./business-foundations.mjs";

// Keep this independent of the editorial data. A source is approved only on its exact page.
export const businessSources = Object.freeze({
  "business/index.html": [],
  "business/ecommerce.html": [
    "https://www.oecd.org/en/publications/the-2025-oecd-definition-of-e-commerce-and-guidelines-for-interpretation_2254f1de-en.html",
    "https://help.shopify.com/zh-TW/manual/fulfillment/managing-orders/order-status"
  ],
  "business/online-marketing.html": [
    "https://support.google.com/analytics/answer/9756891?hl=zh-Hant",
    "https://support.google.com/analytics/answer/11242870?hl=zh-Hant"
  ],
  "business/management-courses.html": [
    "https://management.ntu.edu.tw/BA/course/bacourse",
    "https://ba.nccu.edu.tw/zh_tw/programs/CurriculumUndergraduate",
    "https://ocw.mit.edu/courses/15-761-introduction-to-operations-management-spring-2013/pages/assignments/",
    "https://ocw.mit.edu/courses/15-761-introduction-to-operations-management-spring-2013/pages/syllabus/"
  ],
  "business/web-design.html": [
    "https://web.dev/articles/responsive-web-design-basics?hl=zh-tw",
    "https://www.w3.org/WAI/tutorials/forms/notifications/"
  ],
  "business/domain-registration.html": [
    "https://twnic.tw/dnservice/register/?lang=zh-tw",
    "https://twnic.tw/dnservice/register/registrar.php?lang=zh-tw",
    "https://www.cht.com.tw/home/enterprise/products-services/enterprise-value-added/business-app/165",
    "https://hosting.url.com.tw/buyurl.html",
    "https://www.cloudflare.com/zh-tw/learning/dns/glossary/what-is-a-domain-name-registrar/",
    "https://www.cloudflare.com/zh-tw/learning/dns/dns-records/",
    "https://twnic.tw/dnservice/qa.php?lang=zh-tw",
    "https://www.icann.org/en/contracted-parties/accredited-registrars/list-of-accredited-registrars"
  ],
  "business/ssl.html": [
    "https://www.cloudflare.com/zh-tw/learning/ssl/what-is-an-ssl-certificate/",
    "https://www.cloudflare.com/zh-tw/learning/ssl/types-of-ssl-certificates/",
    "https://www.rfc-editor.org/rfc/rfc9525.html",
    "https://cabforum.org/working-groups/server/baseline-requirements/requirements/"
  ],
  "business/vps.html": [
    "https://host.com.tw/%E5%8F%B0%E7%81%A3VPS%E4%B8%BB%E6%A9%9F",
    "https://6do.com.tw/tw-hicloud.php",
    "https://my.6do.com.tw/index.php/store/tw-hicloud",
    "https://www.mtsc.com.tw/cloud-hosting/",
    "https://aws.amazon.com/tw/what-is/vps/",
    "https://docs.aws.amazon.com/zh_tw/wellarchitected/latest/reliability-pillar/rel_backing_up_data_periodic_recovery_testing_data.html"
  ],
  "business/startup.html": [
    "https://startup.sme.gov.tw/home/modules/talk/",
    "https://startup.sme.gov.tw/home/modules/rMap/",
    "https://support.google.com/docs/answer/6281888?hl=zh-Hant"
  ],
  "business/seo.html": [
    "https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=zh-tw",
    "https://support.google.com/webmasters/answer/7576553?hl=zh-Hant",
    "https://support.google.com/webmasters/answer/7042828?hl=zh-Hant",
    "https://support.google.com/webmasters/answer/9012289?hl=zh-Hant",
    "https://support.google.com/webmasters/answer/7440203?hl=zh-Hant"
  ],
  "business/advertising.html": [
    "https://support.google.com/google-ads/answer/6396841?hl=zh-Hant",
    "https://support.google.com/google-ads/answer/6268637?hl=zh-Hant",
    "https://support.google.com/google-ads/answer/10486637?hl=zh-Hant",
    "https://support.google.com/google-ads/answer/10487143?hl=zh-Hant"
  ],
  "business/online-store.html": [
    "https://developers.google.com/analytics/devguides/collection/ga4/ecommerce?hl=zh-tw",
    "https://shopstore.tw/price/",
    "https://shopstore.tw/article/67",
    "https://www.waca.net/pricing/online-store"
  ],
  "business/website-maintenance.html": [
    "https://docs.aws.amazon.com/zh_tw/wellarchitected/latest/reliability-pillar/rel_backing_up_data_periodic_recovery_testing_data.html"
  ],
  "business/business-consulting.html": [
    "https://www.sme.gov.tw/article-tw-2893-13195",
    "https://data.gov.tw/dataset/29791",
    "https://support.google.com/docs/answer/1272900?hl=zh-Hant"
  ],
  "en/business/index.html": [],
  "en/business/ecommerce.html": [
    "https://www.oecd.org/en/publications/the-2025-oecd-definition-of-e-commerce-and-guidelines-for-interpretation_2254f1de-en.html",
    "https://help.shopify.com/en/manual/fulfillment/managing-orders/order-status"
  ],
  "en/business/online-marketing.html": [
    "https://support.google.com/analytics/answer/9756891?hl=en",
    "https://support.google.com/analytics/answer/11242870?hl=en"
  ],
  "en/business/management-courses.html": [
    "https://management.ntu.edu.tw/BA/course/bacourse",
    "https://ba.nccu.edu.tw/zh_tw/programs/CurriculumUndergraduate",
    "https://ocw.mit.edu/courses/15-761-introduction-to-operations-management-spring-2013/pages/assignments/",
    "https://ocw.mit.edu/courses/15-761-introduction-to-operations-management-spring-2013/pages/syllabus/"
  ],
  "en/business/web-design.html": [
    "https://web.dev/articles/responsive-web-design-basics",
    "https://www.w3.org/WAI/tutorials/forms/notifications/"
  ],
  "en/business/domain-registration.html": [
    "https://twnic.tw/dnservice/register/?lang=en",
    "https://twnic.tw/dnservice/register/registrar.php?lang=en",
    "https://www.cht.com.tw/home/enterprise/products-services/enterprise-value-added/business-app/165",
    "https://hosting.url.com.tw/buyurl.html",
    "https://www.cloudflare.com/learning/dns/glossary/what-is-a-domain-name-registrar/",
    "https://www.cloudflare.com/learning/dns/dns-records/",
    "https://twnic.tw/dnservice/qa.php?lang=en",
    "https://www.icann.org/en/contracted-parties/accredited-registrars/list-of-accredited-registrars"
  ],
  "en/business/ssl.html": [
    "https://www.cloudflare.com/learning/ssl/what-is-an-ssl-certificate/",
    "https://www.cloudflare.com/learning/ssl/types-of-ssl-certificates/",
    "https://www.rfc-editor.org/rfc/rfc9525.html",
    "https://cabforum.org/working-groups/server/baseline-requirements/requirements/"
  ],
  "en/business/vps.html": [
    "https://host.com.tw/%E5%8F%B0%E7%81%A3VPS%E4%B8%BB%E6%A9%9F",
    "https://6do.com.tw/tw-hicloud.php",
    "https://my.6do.com.tw/index.php/store/tw-hicloud",
    "https://www.mtsc.com.tw/cloud-hosting/",
    "https://aws.amazon.com/what-is/vps/",
    "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_backing_up_data_periodic_recovery_testing_data.html"
  ],
  "en/business/startup.html": [
    "https://startup.sme.gov.tw/home/modules/talk/",
    "https://startup.sme.gov.tw/home/modules/rMap/",
    "https://support.google.com/docs/answer/6281888?hl=en"
  ],
  "en/business/seo.html": [
    "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
    "https://support.google.com/webmasters/answer/7576553?hl=en",
    "https://support.google.com/webmasters/answer/7042828?hl=en",
    "https://support.google.com/webmasters/answer/9012289?hl=en",
    "https://support.google.com/webmasters/answer/7440203?hl=en"
  ],
  "en/business/advertising.html": [
    "https://support.google.com/google-ads/answer/6396841?hl=en",
    "https://support.google.com/google-ads/answer/6268637?hl=en",
    "https://support.google.com/google-ads/answer/10486637?hl=en",
    "https://support.google.com/google-ads/answer/10487143?hl=en"
  ],
  "en/business/online-store.html": [
    "https://developers.google.com/analytics/devguides/collection/ga4/ecommerce",
    "https://shopstore.tw/price/",
    "https://shopstore.tw/article/67",
    "https://www.waca.net/pricing/online-store"
  ],
  "en/business/website-maintenance.html": [
    "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_backing_up_data_periodic_recovery_testing_data.html"
  ],
  "en/business/business-consulting.html": [
    "https://www.sme.gov.tw/article-tw-2893-13195",
    "https://data.gov.tw/dataset/29791",
    "https://support.google.com/docs/answer/1272900?hl=en"
  ]
});
for (const urls of Object.values(businessSources)) Object.freeze(urls);

const groups = [
  { id: "demand", zh: "找第一批顧客", en: "Find your first customers", topics: ["startup", "seo", "advertising"] },
  { id: "launch", zh: "把網站架起來", en: "Build a website", topics: ["web-design", "domain-registration", "ssl", "vps"] },
  { id: "operations", zh: "讓日常營運更順", en: "Run the business", topics: ["online-store", "website-maintenance", "business-consulting"] },
  { id: "foundations", zh: "學經營基本功", en: "Learn the basics", topics: ["ecommerce", "online-marketing", "management-courses"] }
];

const copy = {
  zh: {
    name: "網站與經營指南", title: "網站與經營指南，從創業、架站到開店行銷",
    summary: "從架站、SEO 到開店成本，用案例比較方案。想了解電子商務流程、規劃網路行銷或挑選企管課程，也能從這裡開始。每篇附可列印工作表。",
    intro: "從手上的問題開始。要架站或開店，先用案例試算費用。想弄懂電商訂單、選行銷管道或找企管課程，可以從經營基本功讀起。每篇都附可列印工作表。",
    skip: "跳至主要內容", nav: "主要導覽", tools: "所有工具", switch: "English", top: "回到頁首",
    browse: "依工作找指南", sections: "本篇內容", example: "案例拆解", practice: "實作步驟", sheet: "檢查表",
    references: "參考資料", related: "接著讀", worksheet: "可列印工作表", note: "可直接勾選，或列印後填寫。本站不會儲存勾選紀錄。",
    observed: "實際觀測", sample: "案例重點", unit: "篇指南"
  },
  en: {
    name: "Business guides", title: "Website and business guides for small teams",
    summary: "Compare web design quotes, plan SEO, check ecommerce orders, choose marketing channels or find a management course. Each guide has a printable worksheet.",
    intro: "Pricing a website or a store? Work through a cost example. To trace an order, choose a marketing channel or find a management course, start with the basics. Each guide includes a printable worksheet.",
    skip: "Skip to main content", nav: "Primary navigation", tools: "All tools", switch: "繁體中文", top: "Back to top",
    browse: "Browse by task", sections: "In this guide", example: "Worked example", practice: "Steps to take", sheet: "Checklist",
    references: "References", related: "Read next", worksheet: "Printable worksheet", note: "Check items here or print the page to write notes. This site does not save your selections.",
    observed: "Observed result", sample: "From the example", unit: "guides"
  }
};

const bySlug = new Map([...web, ...operations, ...foundations].map(g => [g.slug, g]));
const slugs = groups.flatMap(g => g.topics);
const number = slug => String(slugs.indexOf(slug) + 1).padStart(2, "0");
const route = (lang, slug) => (lang === "en" ? "en/" : "") + "business/" + slug + ".html";

// Each pair shares a zero baseline and units. Values stay visible without the graphic.
const comparisons = {
  ecommerce: [[1320, "付款成功", "Payment"], [900, "退款後", "After refund"], "NT$"],
  "online-marketing": [[7.5, "自然搜尋", "Organic search"], [4, "社群貼文", "Social post"], "%"],
  "management-courses": [[55, "個人", "Individual"], [45, "小組", "Team"], "%"],
  startup: [[8, "已付款", "Booked"], [12, "開班門檻", "Break-even"]],
  seo: [[1.18, "整頁點閱率", "Page CTR"], [0, "10 個查詢", "Ten queries"], "%"],
  advertising: [[360, "退款後", "After refunds"], [400, "目標 ROAS", "Target ROAS"], "%"],
  "web-design": [[48000, "方案甲", "Quote A"], [45000, "方案乙", "Quote B"], "NT$"],
  "domain-registration": [[1489, "甲，三年", "A, 3 years"], [1377, "乙，三年", "B, 3 years"], "NT$"],
  ssl: [[1, "名稱符合", "Matches"], [2, "不符合", "Mismatches"]],
  vps: [[216, "可用容量", "Available"], [320, "報表需求", "Report"], " MiB"],
  "online-store": [[268, "收運費", "Fee charged"], [214, "免運", "Free shipping"], "NT$"],
  "website-maintenance": [[24, "資料缺口", "Data gap"], [15, "目標上限", "Limit"], " min"],
  "business-consulting": [[6, "原錯單率", "Error rate"], [2, "目標", "Target"], "%"]
};

function comparison(slug, lang) {
  const [first, second, unit = ""] = comparisons[slug];
  const max = Math.max(first[0], second[0]);
  return `<dl class="comparison">${[first, second].map(([n, zh, en]) => {
    const value = unit === "NT$" ? unit + n.toLocaleString("en-US") : n + (unit === " min" && lang === "zh" ? " 分鐘" : unit);
    return `<div><dt>${lang === "zh" ? zh : en}</dt><dd>${value}<svg aria-hidden="true" viewBox="0 0 100 2" preserveAspectRatio="none"><rect width="${100 * n / max}" height="2"/></svg></dd></div>`;
  }).join("")}</dl>`;
}

function hub(lang, c, link) {
  return `<header class="field-intro">
          <p class="field-kicker">${slugs.length} ${c.unit}</p>
          <h1>${c.name}</h1>
          <p class="field-lead">${c.intro}</p>
          <nav class="field-jumps" aria-label="${c.browse}">${groups.map(g => `<a href="#${g.id}">${g[lang]}</a>`).join("")}</nav>
        </header>
        ${groups.map(group => `<section class="field-grid collection" id="${group.id}">
          <h2>${group[lang]}</h2>
          <ul>${group.topics.map(slug => `<li>${link(slug)}</li>`).join("")}</ul>
        </section>`).join("\n        ")}`;
}

function bikeShop(s, esc) {
  return `<div class="repair-study">
                  <div role="group" aria-labelledby="repair-before">
                    <p class="repair-label" id="repair-before">${esc(s.before)}</p>
                    <div class="repair-old">
                      <p>${esc(s.greeting)}</p>
                      <dl>${s.notices.map(([label, text]) => `<div><dt>${esc(label)}</dt><dd>${esc(text)}</dd></div>`).join("")}</dl>
                    </div>
                  </div>
                  <div role="group" aria-labelledby="repair-after">
                    <p class="repair-label" id="repair-after">${esc(s.after)}</p>
                    <div class="repair-new">
                      <div class="repair-mast">
                        <span>${esc(s.shop)}</span>
                        <svg viewBox="0 0 180 88" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                          <circle cx="41" cy="57" r="26"/><circle cx="137" cy="57" r="26"/>
                          <path d="M54 12h17 M115 11h16a6 6 0 0 1 0 12h-2 M22 14h19 M9 22h15"/>
                          <path class="repair-frame" d="M41 57l28-31h52L83 57H41 M64 12l19 45 M114 11l23 46"/>
                          <path d="M83 57l8 10h8 M41 57h.1 M137 57h.1"/>
                          <circle cx="83" cy="57" r="6"/>
                        </svg>
                      </div>
                      <div class="repair-offer">
                        <p class="repair-service">${esc(s.service)}</p>
                        <p class="repair-price"><strong>${esc(s.price)}</strong> <span>${esc(s.duration)}</span></p>
                        <p>${esc(s.included)}</p>
                        <details>
                          <summary>${esc(s.action)}</summary>
                          <dl>
                            <div><dt>10:00</dt><dd>${esc(s.full)}</dd></div>
                            <div><dt>11:00</dt><dd>${esc(s.available)}</dd></div>
                          </dl>
                        </details>
                      </div>
                    </div>
                  </div>
                </div>`;
}

function hostingPlans(d, lang, esc) {
  return `<dl class="hosting-costs">${d.plans.map(([plan, total, fee, calculation, note]) => `
                  <div>
                    <dt><span>${esc(plan)}</span> <span><strong>${esc(total)}</strong> / ${lang === "zh" ? "年" : "year"}</span></dt>
                    <dd>${esc(fee)} ${esc(note)}</dd>
                    <dd class="hosting-math">${esc(calculation)}</dd>
                  </div>`).join("")}
                </dl>
                <p class="hosting-formula">${esc(d.calculation)}</p>`;
}

function vpsQuotes(q, esc, sourceAnchor) {
  if (!q || !Array.isArray(q.items) || q.items.length !== 4) throw Error("Invalid VPS quote checks");
  return `
                <div class="vps-quotes">
                  <h2>${esc(q.title)}</h2>
                  <p>${esc(q.intro)}</p>
                  <ol>${q.items.map(([title, text, reference], index) => `<li><strong>${esc(title)}</strong><p>${esc(text)} ${sourceAnchor(reference, index)}</p></li>`).join("")}</ol>
                  <p>${esc(q.follow)}</p>
                </div>`;
}

function domainFees(q, esc, sourceAnchor) {
  if (!q || !Array.isArray(q.items) || q.items.length !== 2) throw Error("Invalid domain fee checks");
  return `<div class="domain-fees">
                  <h3>${esc(q.title)}</h3>
                  <p>${esc(q.intro)}</p>
                  <ul>${q.items.map(([title, text, reference], index) => `<li><strong>${esc(title)}</strong><p>${esc(text)} ${sourceAnchor(reference, index)}</p></li>`).join("")}</ul>
                  <p>${esc(q.follow)}</p>
                </div>`;
}

function decisionSection(slug, lang, d, esc, sourceLink, quoteAnchor) {
  if (d.fees && slug !== "domain-registration") throw Error("Unexpected domain fee checks");
  if (d.quotes && slug !== "vps") throw Error("Unexpected VPS quote checks");
  const [next, anchor] = decisions[slug].next;
  if (slug === next || !slugs.includes(next) || !["decision", "practice", "example"].includes(anchor)
    || (anchor === "decision" && !decisions[next])) throw Error("Invalid follow-up guide");
  const supplement = d.study ? bikeShop(d.study, esc)
    : d.plans ? hostingPlans(d, lang, esc)
    : d.tools ? `<ul class="decision-tools">${d.tools.map(sourceLink).join("")}</ul>` : "";
  return `<section id="decision">
                <h2>${esc(d.title)}</h2>
                <p>${esc(d.intro)}</p>
                ${supplement}${d.fees ? domainFees(d.fees, esc, quoteAnchor) : ""}
                <ol>${d.steps.map(([heading, body]) => `<li><strong>${esc(heading)}</strong><p>${esc(body)}</p></li>`).join("")}</ol>${d.quotes ? vpsQuotes(d.quotes, esc, quoteAnchor) : ""}
                <p class="decision-follow">${esc(d.follow)} <a href="/${route(lang, next)}#${anchor}">${esc(d.link)}</a></p>
              </section>
              `;
}

function ecommerceOrderExercise(q, esc) {
  if (!q || !Array.isArray(q.orders) || q.orders.length !== 4
    || !Array.isArray(q.answers) || q.answers.length !== 4
    || !Array.isArray(q.totals) || q.totals.length !== 3) throw Error("Invalid ecommerce order exercise");
  return `<section id="order-check">
                <h2>${esc(q.title)}</h2>
                <p>${esc(q.intro)}</p>
                <ol>${q.orders.map(([label, text]) => `<li><strong>${esc(label)}</strong><p>${esc(text)}</p></li>`).join("")}</ol>
                <p>${esc(q.prompt)} <a href="#order-answers">${esc(q.jump)}</a></p>
                <h3 id="order-answers">${esc(q.answerTitle)}</h3>
                <dl>${q.answers.map(([label, text]) => `<dt>${esc(label)}</dt><dd>${esc(text)}</dd>`).join("")}</dl>
                ${q.totals.map(text => `<p>${esc(text)}</p>`).join("")}
                <p>${esc(q.boundary)}</p>
                <p><a href="#references">${esc(q.reference)}</a></p>
              </section>
              `;
}

function article(lang, c, guide, link, esc, hasLengthCase) {
  if (guide[lang].orderExercise && guide.slug !== "ecommerce") throw Error("Unexpected ecommerce order exercise");
  const d = guide[lang];
  const slug = guide.slug;
  const allowed = businessSources[route(lang, slug)];
  const companion = bySlug.get(guide.companion);
  if (guide.companion && (!slugs.includes(guide.companion) || companion?.companion !== slug || !d.choice?.next)) throw Error("Invalid companion guide");
  const decision = decisions[slug]?.[lang];
  const tools = decision?.tools?.length ?? 0;
  const quoteCount = (decision?.quotes?.items?.length ?? 0) + (decision?.fees?.items?.length ?? 0);
  const sources = d.sources.concat(decision?.sources ?? []);
  if (allowed.length !== tools + quoteCount + sources.length) throw Error("Missing business source");
  const sourceAnchor = ([label, href], index) => {
    if (allowed[index] !== href || !/^https:\/\/[a-z0-9.-]+\/(?:[a-zA-Z0-9_./?=-]|%[0-9A-F]{2})+$/u.test(href)) throw Error("Invalid business reference");
    return `<a href="${esc(href)}" rel="noreferrer">${esc(label)}</a>`;
  };
  const sourceLink = (reference, index) => `<li>${sourceAnchor(reference, index)}</li>`;
  const quoteAnchor = (reference, index) => sourceAnchor(reference, tools + index);
  return `<article>
          <header class="field-intro field-feature">
            <div>
              <p class="field-kicker">${number(slug)}　/　${esc(d.topic)}</p>
              <h1>${esc(d.title)}</h1>
              <p class="field-lead">${esc(d.lead)}</p>
            </div>
            <figure class="finding">
              <figcaption>${slug === "seo" ? c.observed : c.sample}</figcaption>
              <strong>${esc(d.metric)}</strong>
              <p>${esc(d.caption)}</p>
              ${comparison(slug, lang)}
            </figure>
          </header>
          <div class="field-grid">
            <nav class="field-jumps" aria-label="${c.sections}">
              ${decision ? `<a href="#decision">${esc(decision.label)}</a>
              ` : ""}${d.choice ? `<a href="#choice">${esc(d.choice.label)}</a>
              ` : ""}<a href="#example">${c.example}</a>
              <a href="#practice">${c.practice}</a>
              <a href="#worksheet">${c.sheet}</a>
              <a href="#references">${c.references}</a>
            </nav>
            <div class="field-text">
              ${decision ? decisionSection(slug, lang, decision, esc, sourceLink, quoteAnchor) : ""}${d.choice ? `<section id="choice">
                <h2>${esc(d.choice.title)}</h2>
                <p>${esc(d.choice.intro)}${companion
                  ? ` <a href="/${route(lang, guide.companion)}">${esc(d.choice.next)}</a>`
                  : ""}</p>
                <ol>${d.choice.options.map(([label, text]) => `<li><strong>${esc(label)}</strong><p>${esc(text)}</p></li>`).join("")}</ol>
              </section>
              ` : ""}${d.orderExercise ? ecommerceOrderExercise(d.orderExercise, esc) : ""}<section id="example">
                <h2>${esc(d.caseTitle)}</h2>
                <p>${esc(d.scenario)}${slug === "seo" && hasLengthCase
                  ? ` <a href="/guides/metres-to-centimetres.html" hreflang="zh-Hant">${lang === "zh" ? "查看案例原頁，公尺、公分和毫米換算表" : "View the original length conversion guide (Traditional Chinese)"}</a>`
                  : ""}</p>
                <table aria-label="${esc(d.caseTitle)}">
                  <thead><tr>${d.columns.map(v => `<th scope="col">${esc(v)}</th>`).join("")}</tr></thead>
                  <tbody>${d.rows.map(([item, a, b]) => `<tr><th scope="row">${esc(item)}</th><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join("")}</tbody>
                </table>
                <p>${esc(d.decision)}</p>
              </section>
              ${d.strategy ? `<section><h2>${esc(d.strategyTitle)}</h2><p>${esc(d.strategy)}</p></section>` : ""}
              <section id="practice">
                <h2>${esc(d.howTitle)}</h2>
                <ol>${d.steps.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join("")}</ol>
                <h2>${esc(d.cautionTitle)}</h2>
                <p>${esc(d.caution)}</p>
              </section>
              <section id="worksheet" class="worksheet">
                <p class="field-kicker">${c.worksheet}</p>
                <h2>${esc(d.worksheet)}</h2>
                <p>${c.note}</p>
                <ul>${d.tasks.map(item => `<li><label><input type="checkbox" autocomplete="off"><span>${esc(item)}</span></label></li>`).join("")}</ul>
                ${d.fields.map(f => `<p class="paper-line">${esc(f)}</p>`).join("")}
              </section>
              <section id="references" class="references">
                <h2>${c.references}</h2>
                <ul>${sources.map((source, i) => sourceLink(source, tools + quoteCount + i)).join("")}</ul>${decision ? `
                <p class="decision-reviewed">${lang === "zh" ? '查閱於 <time datetime="2026-12-28">2026 年 12 月 28 日</time>' : 'Sources checked on <time datetime="2026-12-28">28 December 2026</time>'}</p>` : ""}
              </section>
            </div>
          </div>
        </article>
        <aside class="field-grid collection">
          <h2>${c.related}</h2>
          <ul>${guide.related.map(slug => `<li>${link(slug)}</li>`).join("")}</ul>
        </aside>`;
}

export function businessPages({ mode, origin, locales, esc, iconLinks, brandMark, hasLengthCase }) {
  const pages = new Map();
  for (const lang of ["zh", "en"]) {
    const c = copy[lang];
    const alt = lang === "zh" ? "en" : "zh";
    const home = lang === "zh" ? "/index.html" : "/en/index.html";
    const live = mode === "production";
    const link = slug => `<a class="field-link" href="/${route(lang, slug)}"><span>${number(slug)}</span><span>${esc(bySlug.get(slug)[lang].title)}</span><span aria-hidden="true">→</span></a>`;
    for (const slug of ["index", ...slugs]) {
      const guide = bySlug.get(slug);
      const page = slug === "index" ? c : guide[lang];
      const path = route(lang, slug);
      const title = esc(page.title + (lang === "zh" ? "｜GlossQuote" : " | GlossQuote"));
      const self = origin + "/" + path;
      const href = locale => (live ? origin : "") + "/" + route(locale, slug);
      const html = `<!doctype html>
<html lang="${locales[lang].lang}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title}</title>
    <meta name="description" content="${esc(page.summary)}">
    <meta name="robots" content="${live ? "index, follow" : "noindex, nofollow"}">
    <meta name="referrer" content="no-referrer">
    <meta property="og:type" content="${guide ? "article" : "website"}">
    <meta property="og:locale" content="${locales[lang].htmlLocale}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${esc(page.summary)}">
    ${live ? `<link rel="canonical" href="${self}">
    <meta property="og:url" content="${self}">
    <link rel="alternate" hreflang="x-default" href="${href("zh")}">` : ""}
    <link rel="alternate" hreflang="zh-Hant" href="${href("zh")}">
    <link rel="alternate" hreflang="en" href="${href("en")}">
    ${iconLinks}
    <link rel="stylesheet" href="/styles/site.css">
    <link rel="stylesheet" href="/styles/business.css">
  </head>
  <body id="top">
    <a class="skip-link" href="#main">${c.skip}</a>
    <div class="page-shell">
      <header class="site-header">
        <a class="brand" href="${home}">${brandMark}GlossQuote</a>
        <nav class="header-nav" aria-label="${c.nav}">
          <div class="primary-nav">
            <a href="/${route(lang, "index")}"${guide ? "" : ' aria-current="page"'}>${c.name}</a>
            <a href="${home}#all-tools">${c.tools}</a>
          </div>
          <div class="language-nav"><a href="/${route(alt, slug)}" lang="${locales[alt].lang}" hreflang="${locales[alt].lang}">${c.switch}</a></div>
        </nav>
      </header>
      <main id="main" class="field-guide">
        ${guide ? article(lang, c, guide, link, esc, hasLengthCase) : hub(lang, c, link)}
      </main>
      <footer class="site-footer"><a href="/${route(lang, "index")}">${c.name}</a><a href="#top">${c.top}</a></footer>
    </div>
  </body>
</html>
`;
      if (pages.has(path)) throw Error("Duplicate business guide");
      pages.set(path, Buffer.from(html, "utf8"));
    }
  }
  return pages;
}

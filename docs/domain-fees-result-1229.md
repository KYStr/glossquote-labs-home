# Taiwan .tw fee comparison: implementation evidence

Maintenance task: `labs-home-domain-fees-20261229`. Baseline: `ba4a5011e9013af71e30da726c12e09390665820`. Fixed acceptance brief: `924efcb3a902152e03b6364f668133b60fe8677a`, `docs/domain-fees-1229.md`. All nine requirements remain in force; shortened registry labels point to that full brief.

The new block is inside the existing domain-registration decision, before its application steps. Two named offers, a checked date, ordinary .tw scope, future-price and eligibility assumptions and nearby neutral sources are equivalent in both languages. No recommendation or whole-market price claim is made.

## Observed public sources

- [cht](https://www.cht.com.tw/home/enterprise/products-services/enterprise-value-added/business-app/165) — HTTP 200, 2026-12-29T02:07:37.988803+00:00, SHA-256 `b4cbe0ed076de50589ecb20702678b503d962d902a5b04b6fa3b0ca0151994c3`.
- [url](https://hosting.url.com.tw/buyurl.html) — HTTP 200, 2026-12-29T02:07:38.123937+00:00, SHA-256 `fb5202a6642c3d145dd6c85824cf7cf458c95f144a40828353ea95a55c0b6db3`.
- [twnic-zh](https://twnic.tw/dnservice/register/registrar.php?lang=zh-tw) — HTTP 200, 2026-12-29T02:07:38.199301+00:00, SHA-256 `d85120fb6fbda729f10815cdf513aa909dd0161ceb503be2133e3b0dc1c86c0a`.
- [twnic-en](https://twnic.tw/dnservice/register/registrar.php?lang=en) — HTTP 200, 2026-12-29T02:07:38.271026+00:00, SHA-256 `178849f7757db605ad55dcbca016986af398f61dc9194dd873c611d362373580`.

The CHT .tw row lists one-year registration and renewal at NT$800 and three-year registration and renewal at NT$2,160. The URL row lists NT$820 annual standalone, NT$720 bundled new purchase and NT$700 bundled renewal. URL identifies Net-Chinese as the registration provider; the TWNIC lists identify Chunghwa and Net-Chinese. URL says bundle renewal is checked out with website/email service and describes the move of domain/DNS handling back to Net-Chinese when the companion service ends. These sources were checked on 2026-12-29 Taipei.

## Nine-aspect implementation evidence

- **scope:** Only `scripts/business-decisions.mjs`, `scripts/business.mjs`, `test/site-build.test.mjs` and the two task documents change. The new data lives only under domain-registration. A static two-item renderer is guarded to that topic. Only its two exact route allowlists gain the two URLs.
- **intent:** Answers actual Taiwan .tw fee questions next to the current domain lookup/application guidance.
- **usefulness:** Independently recalculated totals: 800 × 3 = 2400; 2400 − 2160 = 240. 820 × 3 = 2460; 720 + 700 × 2 = 2120; 2460 − 2120 = 340. Unneeded companion services costing above 340 over three years erase those domain savings.
- **accuracy:** Ordinary .tw, new purchase versus renewal, conditional bundle pricing, additional companion fees, current checkout/tax/expiry checks and Net-Chinese's role are explicit. Future unchanged prices/eligibility are assumptions. The old A/B case and NT$112 difference remain expressly hypothetical.
- **parity:** Both languages contain the same offers, arithmetic, caveats and source URLs. English labels both price pages as Chinese. No titles or summaries change.
- **discovery:** For both build modes, removing only the new domain-fees block exactly restores the prior two HTML files byte for byte. Thus every previous heading, description, canonical, hreflang, anchor, case, navigation and old source remains unchanged. All other HTML and assets are byte-identical. No lastmod record is edited; the production resolver drops only the two now-invalid domain dates. All other sitemap bytes remain identical.
- **usability:** Static h3/list/paragraph/link markup uses the existing article flow and no fixed widths, new styles or interactions. Real browser keyboard and 320px/phone/tablet/desktop layout checks remain NOT_RUN by maker and required from independent reviewer.
- **privacy:** Public sources and anonymous arithmetic only. No private data, new scripts, forms, trackers, dependencies, credentials, settings, service changes, cost, merge or deployment.
- **checks:** Baseline root suite: 117/117 passed. Implementation suite: 119/119 passed, including adjacent exact links, bilingual totals/conditions, preserved old case, escaping, missing/swapped/foreign/tracking URL rejection and cross-topic rejection. `npm run check`, preview and production builds and both generated checks all exit 0 for baseline and implementation. Preview has 49 files, exactly two changed and 47 unchanged; production has 50 files, exactly those two plus sitemap.xml changed and 47 unchanged. Git config and persistent environment fingerprints match. Fixed candidate clean-export checks are performed after this document is committed and recorded in the submission readback; this document does not pre-claim that later result.

## Independent gates and release boundary

No self-review score or acceptance is asserted. Independent source/link/content inspection, real browser semantics/keyboard/layout and live-site checks remain required. Candidate submission, acceptance, merge and deployment are separate. Maker does not merge or deploy. The hash-based sitemap date removal is expected until a separately verified public release supplies matching records.

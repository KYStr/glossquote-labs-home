# Store fees and advertising budgets: verification record

Source: `f888c07df3df4480aa6a212ad6da36c56b1705f4`. The fixed acceptance brief is [budget-guides-1228.md](budget-guides-1228.md), committed before implementation at `240e3740ba085d9823218d8fa2d789b9e0db5730`.

The online-store guide now separates its existing hypothetical NT$1,200 monthly store from dated ShopStore and WACA prices. A new NT$399 order example compares 1,200 annual orders with 300 orders in one selling season, including the annual commitment and rounding each eligible order separately. The advertising guide translates its existing NT$6,000 trial into Google Ads daily and calendar-month calculations, with conditional short-trial arithmetic and budget-change exceptions.

## Official source checks

Checked 2026-12-28, Taipei time, using official pages in web research and direct HTTPS requests. All seven destinations returned HTTP 200 without redirects or sign-in.

- [ShopStore pricing](https://shopstore.tw/price/) and [order fee rules](https://shopstore.tw/article/67): annual payment, product limit, fee base, status eligibility, per-order rounding and reviewed exemptions after billing.
- [WACA pricing](https://www.waca.net/pricing/online-store): entry and growth plan prices and product limits; platform commission and separately charged payment processing. All three Taiwan provider references are labeled as Chinese-language resources in English.
- Google Ads spending limits in [Traditional Chinese](https://support.google.com/google-ads/answer/10486637?hl=zh-Hant) and [English](https://support.google.com/google-ads/answer/10486637?hl=en), and budget changes in [Traditional Chinese](https://support.google.com/google-ads/answer/10487143?hl=zh-Hant) and [English](https://support.google.com/google-ads/answer/10487143?hl=en). The English limits page additionally names Performance Max with pay-per-lead goals; both article versions identify this exception and its language source. Budget type and applicability matter.

## Automated validation

On the baseline: 107 root tests passed. On the implementation and clean candidate export: 109 root tests passed. `npm run check`, `build:preview`, `check:generated:preview`, `prepare:production` and `check:generated:production` passed for all three exports. Tests independently calculate rounded fees, annual and seasonal totals, the order threshold, and daily and monthly spending arithmetic in both languages. Existing source, escaping, anchor and build checks remain enabled.

The preview has 49 files and production has 50. In each, only `business/online-store.html`, `business/advertising.html` and their English counterparts differ. Removing the new choice list items and reference links restores each page byte for byte to the baseline. All original links, navigation, titles, metadata, IDs, useful cases and sitemap remain unchanged. The implementation and clean candidate have identical generated-file SHA-256 manifests. No shared renderer, CSS, production setting, dependency or generated script changed. Git settings and persistent environment fingerprints stayed unchanged.

## Independent review still required

These are maker checks, not independent acceptance. Browser rendering, keyboard navigation and device-width checks at 320 CSS pixels through desktop remain NOT_RUN by the maker and must be checked against the fixed candidate by the independent reviewer. No merge, deployment or live-site verification was performed here. Published prices and platform rules may change after the stated date; estimates still require order and invoice reconciliation.

The reviewed wording now states the edit-day limit as the highest average daily budget that day × 2 for campaigns subject to that rule. The monthly change formula includes spend before the change plus the new average daily budget times remaining calendar days, including the edit day. Both official language versions were rechecked. Added article paragraphs use short sentences without semicolons or introductory colons. The original cases are preserved.

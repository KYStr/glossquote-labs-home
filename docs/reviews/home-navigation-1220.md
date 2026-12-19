# Independent review of public directory navigation

Task labs-home-site-navigation-20261220, PR #531, reviewer local-codex:01a283db-9348-73c2-99fa-29ef025e1b20:entry_repair. I did not contribute to this candidate. The registry named the primary as sole contributor and submitter. My contract and homepage ACK match revision 2178.

I reviewed 773a00d43293cd3cf68080f8a0538ab9a9ff9d81 against dac0882af49ea9105b6ca126bba05cc3abecee02. The supplement to brief 6b5fb99edeb13c60d31bc92c3f109e97a735c41d permits the required scripts/check.mjs validation change. All nine criteria remain identical. The validator adds exact locale-specific entries and checks their counts without permitting a whole host.

## Findings

| Criterion | Score | Direct observation |
|---|---:|---|
| scope | 100 | Identical path sets for 20 preview and 21 production files. Only index.html and en/index.html changed in each set, one nav each. |
| content | 97 | Both labels describe real tasks found at the destinations, including salon appointments, inventory, furniture layout, renovation and keyboards. English Visuals text is relatively long but descriptive. |
| routing | 100 | Exactly one link per expected HTTPS destination in the corresponding locale in both modes. All four public GETs matched the expected titles, language and canonical URL without redirects. |
| locale | 99 | Natural Traditional Chinese and English wording. 更多 GlossQuote 網站 and More from GlossQuote are separate from the primary navigation name. |
| navigation | 99 | Standard anchors follow main and precede footer. Existing guide-index grid uses auto-fit and minmax with a 100% cap. No changes to existing paths or sections. |
| access | 98 | Each new nav references its own h2. All 13 Chinese and 11 English IDs are unique per document and all fragment and labelledby references resolve. Existing focus-visible rule applies. No target or handler. |
| privacy | 100 | Both notices differentiate data handling by site and direct readers to use samples. Only text and static navigation markup were added, with no new remote loads or data collection. |
| integrity | 100 | Removing the added nav and its whitespace restored the complete original HTML bytes for all four comparisons. Other files were byte identical, including indexing and verification assets. |
| verification | 99 | Root suite, source, both output checks, release build, comparisons, guard checks and deliberate faults passed. The negative cases could become permanent tests. |

## Reproduction and results

On Windows with Node 24.14.0, I read raw Git blobs into separate fresh directories. I ran node scripts/check.mjs, then node scripts/build.mjs --mode MODE and node scripts/check-generated.mjs --mode MODE for preview and production in both directories. All returned success. On the candidate I also ran node --test test/catalog.test.mjs test/coordination.test.mjs test/site-build.test.mjs test/workspace.test.mjs (87 passed, zero skipped or failed), and node scripts/release.mjs (21 verified). Git diff --check and Git settings guard passed. Persistent environment fingerprints matched.

I compared directory paths and buffers recursively. Production SHA-256 was 46c3cbf358d38938f201521f578e65ef62e144ce06f13aa42067ef250d1cbbe5 for Chinese and 9d1f81f86087355bccea19e039c5f8d84089ff163d54697109d4e320270aeffb for English. In an isolated disposable copy, switching English Demo to Chinese failed the required count. Duplicating the locale-aware Visuals anchor failed with 2 versus 1. Adding a private Demo path or an unrelated external URL while keeping both correct links failed the external URL check. These were local fixtures only.

On 2026-12-20 Taipei time I issued GET requests with redirects disabled. Each returned 200 and a self-referencing canonical.

| URL | HTML language | Title |
|---|---|---|
| https://demo.glossquote.com/ | zh-Hant | 商業系統線上試用｜餐飲 POS、進銷存等 8 套前後台・GlossQuote Studio |
| https://demo.glossquote.com/?lang=en | en | Try 8 business systems online \| GlossQuote Studio |
| https://visuals.glossquote.com/zh-hant/ | zh-Hant | 互動式網頁設計作品集｜GlossQuote Visuals |
| https://visuals.glossquote.com/en/ | en | Interactive web design portfolio \| GlossQuote Visuals |

All required static checks passed. No browser, device or assistive technology tests were run. The release owner should verify the deployed baseline, preserve verification assets, publish only the reviewed production output, and check both response hashes and destinations. On regression confirm the active version and restore the last verified homepage deployment. Deployment and search outcomes are outside this review.

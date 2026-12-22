# Bilingual business guidance for the existing directory

Task `labs-home-business-guides-20261222` maintains the missing business guidance and its navigation on GlossQuote. Fixed baseline `4775358c6521948a4c002f7b22a2615c512df624`, source `scripts/site.mjs`. This changes static editorial pages only. It does not add or replace a tool. Independent acceptance and release remain with the primary coordinator.

Under both `/business/` and `/en/business/`, provide `index.html` and one .html article per slug.

| Slug | Subject and exercise |
| --- | --- |
| seo | SEO, a bounded first-party Search Console case and an experiment plan |
| domain-registration | 網址註冊, compare three years of renewal costs and plan handover |
| ssl | SSL, verify modern TLS hostnames, validity and renewal |
| vps | VPS, compare hosting models and estimate capacity with headroom |
| web-design | 網頁設計 and 網站設計, scope a brief and accept a mobile flow |
| website-maintenance | 網站維護, rehearse recovery and choose a schedule |
| online-store | 網路開店 and 電子商務, per-order shipping and returns |
| advertising | 廣告投放 and 網路行銷, CPA, ROAS and a budget decision |
| startup | 創業, a limited demand trial and break-even |
| business-consulting | 企管課程, 企管顧問 and 企業顧問, operations, acceptance metrics and brief |

## Acceptance criteria

- **scope** Isolate work to static site navigation and generation, dedicated business content, renderer, CSS, source checks, root tests, brief and evidence. Preserve all legacy guide bytes, tools, catalog, root CSS, headers, redirects and hosting settings.
- **coverage** Deliver 10 distinct paired topics and two indexes at the fixed business paths. Cover all 15 Traditional Chinese subjects in the brief naturally with page-specific questions.
- **usefulness** Each topic offers a decision, an original worked example with explicit assumptions, practical instructions, an actionable checklist and linked next steps. No fabricated services or performance guarantees.
- **accuracy** Check examples, units, constraints and editorial source links. Label estimates, separate Search Console impressions and a dated snapshot from market demand and durability. Cite relevant primary sources in-language.
- **bilingual** Match substance, figures and next steps across zh-Hant and English. Localize names and routes, reciprocal equivalent-page switches, markup, metadata and relevant language-specific references.
- **discovery** Both homepages link to the new section. Verify crawlable indexes, related paths, distinct metadata, self canonical, paired zh-Hant/en and Chinese x-default, complete production sitemap. No preview indexing or production canonical signals.
- **usability** Preserve the site design, headings, focus and skip links. Fit narrow screens, support native checklist interaction and print with no script. Primary reviewer to exercise the rendered result independently.
- **privacy** No runtime scripts, dependencies, trackers, offsite assets, storage, forms or sensitive inputs. Preserve CSP and referrer settings, validate the new stylesheet and restrict external links per route.
- **checks** Run all root tests, source checks, preview build and verification, production release build and verification. Compare both generated trees with the pin and check LF and settings guards. Document limitations separately.

The intended source package contains only the brief and results, scripts/site.mjs, scripts/generated.mjs, scripts/check.mjs, dedicated scripts/business*.mjs modules, public/styles/business.css and test/site-build.test.mjs. Existing public output may change only on both homepages and the production sitemap, plus the 22 new pages and one new stylesheet. No search engine position is an acceptance claim.

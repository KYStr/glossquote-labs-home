# Business guides implementation evidence

Maintenance task `labs-home-business-guides-20261222`, contract `2026-10-29.1`. Maker `local-codex:01a283db-9348-73c2-99fa-29ef025e1b20:labs_business_guides_1222`, claim `gq-business-guides-20261222-claim-01a283db`. Registration, claim and start read back at revisions 2214–2216. Source `4775358c6521948a4c002f7b22a2615c512df624` at `scripts/site.mjs`. [Fixed brief](https://github.com/KYStr/glossquote-labs-home/blob/fdd2ff22537900705c579625a55a25ae866735d8/docs/business-guides-1222.md).

## Implementation checks, 2026-12-22

- **scope** — The two documentation files accompany eight implementation or test paths. The generator reads a separate stylesheet through its existing guarded file reader. Baseline comparison used the original LF Git blobs. The 11 existing guides, original stylesheet, icons, headers, robots and redirects are byte-identical in each mode. Both homepages add a contextual link. Production also extends the sitemap.
- **coverage** — Each index links to all ten topics in its language, grouped under customer acquisition, website delivery and operations. The root test enumerates all required subjects and paths independently. The design article compares equivalent scopes, the domain article explains DNS, and the advertising article covers choosing between organic search, repeat sales and paid campaigns.
- **usefulness** — Each article has a worked table, a decision, three applied steps, a boundary case, four native checklist items, space for handwritten notes and links to two other guides. The SEO article links to the original Traditional Chinese example with the language indicated in English.
- **accuracy** — The site owner’s first-party case uses Taiwan web search for the exact length guide, December 16–20, 2026. The 10-query subset is part of the page total. The December 22 desktop sample predates the edit. Neither measure proves market volume or future rank. The other cases use illustrative assumptions. Arithmetic checks include 5 / 425 = 1.18% rounded, 48,000 versus 45,000 for the same scope, 216 MiB available after reserve, 26,800 / 214 rounded up to 126 shipments, and 360% ROAS after refunds. The certificate example covers only the single leftmost DNS label, consistent with [RFC 9525](https://www.rfc-editor.org/rfc/rfc9525.html).
- **bilingual** — Independent path checks verified 11 reciprocal pairs, corresponding example quantities, language-specific headings, labels and outgoing links. All 30 exact editorial reference URLs returned HTTP 200 directly with English or Traditional Chinese language markers at the time checked. The links are listed in `scripts/business.mjs`.
- **discovery** — Preview has 43 files and no sitemap. Production has 44 files and all 35 HTML URLs once in its sitemap. Each new production URL has its own canonical and Open Graph URL, paired alternates and a Chinese default. Preview has relative alternates, no public URL metadata and noindex/nofollow. Local anchors and fragments were resolved in both output trees.
- **usability** — Static markup checks cover one heading per page at level one, skip targets, row and column headers, associated checklist labels, worksheet fields and print styles. Interactive browser, assistive technology and physical printing were not run by the maker. The independent reviewer owns rendered checks and acceptance.
- **privacy** — The article renderer escapes prose and checks exact reference URLs per page before emitting markup. CSS source tests reject remote loads and oversized input. There are no scripts, forms, introduced runtime dependencies, storage calls or offsite asset requests in the new markup. No network or storage observation in a browser is claimed here.
- **checks** — Windows, Node 24.14.0, all commands below returned 0. All 92 tests passed, zero skipped. Both builds added exactly 22 HTML pages and one CSS file. The only changed existing files were the two homepages plus production sitemap. The local environment and Git config fingerprint guards passed.

```sh
node --test test/catalog.test.mjs test/coordination.test.mjs test/site-build.test.mjs test/workspace.test.mjs
node scripts/check.mjs
node scripts/build.mjs --mode preview
node scripts/check-generated.mjs --mode preview
node scripts/release.mjs
node scripts/check-generated.mjs --mode production
```

The candidate consists only of the brief, this result, `scripts/site.mjs`, `scripts/generated.mjs`, `scripts/check.mjs`, `scripts/business.mjs`, `scripts/business-web.mjs`, `scripts/business-operations.mjs`, `public/styles/business.css` and `test/site-build.test.mjs`. Independent review, publication and search outcomes are separate from this implementation evidence.

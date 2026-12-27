# Independent review of verified sitemap dates

[PR 570](https://github.com/KYStr/glossquote-labs-home/pull/570) · 28 December 2026 · [Scope](https://github.com/KYStr/glossquote-labs-home/blob/baddbfe3a18222fdee38eca96c0e0bb4d7fb8625/docs/sitemap-dates-1228.md)

I reviewed `55d0830121e5559630cedd6ba77b5ceb3dca0a7f` against `00bc40cb4c1b5659c2480982b142494c45a32fb1`. I matched the author, claim, submission and verification records to registry revision 2268. I did not contribute to the candidate.

## Scope · 100/100

Five source files match the brief. I rebuilt both versions independently. The sole production difference is sitemap.xml. All 49 preview files, 41 pages and the existing publishing controls remain byte-identical.

## Intent · 98/100

The optional times describe significant public content changes. The maintenance notes explain why a rebuild or cosmetic edit does not set a new date. Google indexing and visibility remain separate observations.

## Provenance · 100/100

I checked all 31 documented paths, digests, PR links and UTC times against seven merged releases, public readbacks and the current production HTML. The release groups contain 2, 1, 8, 10, 2, 4 and 4 entries.

## Freshness · 99/100

Across three time zones, 155 byte mutations, 248 path variations and 1,519 wrong file pairings never reused a date. Missing bytes and preview HTML produced no date. The original content recovered the expected time.

## Discovery · 100/100

The browser showed 41 unique URLs, 31 dates, seven timestamps and the proper robots directive. Inserting the verified tags into the earlier XML reproduced the exact new bytes. All 41 URLs matched their canonical addresses.

## Parity · 99/100

Both homepages, both business indexes, all 13 article pairs and the one metre guide have their own records. Ten other URLs remain available without dates. I checked the English and Chinese advertising timestamps in the browser.

## Privacy · 100/100

Public records contain paths, digests, release times and PR references. XML includes only locations and optional dates. No new dependency, visitor script, account data, tracking, routing or hosting change appears in the update.

## Compatibility · 97/100

Static records match paths and buffers without a clock, Git checkout or network access at build time. Removed guides and changed homepages were tested. Future releases still require a manual check of the significant change and the deployed bytes.

## Checks · 99/100

109 baseline and 113 candidate tests passed along with both generated builds. I rechecked 444 internal links, 66 source URLs and 104 controls in each build. The maker recorded successful Git and environment checks.

The production sitemap SHA-256 from the reviewed build is `ffc4c7b302404711e13850175011792759b2826b86a940efc051ddce0876f2e1`. I also matched each date to the [release rows](https://github.com/KYStr/glossquote-labs-home/blob/55d0830121e5559630cedd6ba77b5ceb3dca0a7f/docs/sitemap-dates-result-1228.md). A document with new HTML bytes keeps its address and loses the date until a verified update. [Google Search Central](https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping) describes the role of these dates in crawl scheduling.

The candidate meets all nine requirements. The merge, deployment, public readback and search results require separate checks.

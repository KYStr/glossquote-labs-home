# Sitemap dates for the bilingual ecommerce guides

[PR 576](https://github.com/KYStr/glossquote-labs-home/pull/576) · [Acceptance criteria](https://github.com/KYStr/glossquote-labs-home/blob/1e0900c23162bd6960ed415097d8bbf651679a4f/docs/ecommerce-dates-1230.md) · 30 December 2026

I reviewed `60b17ee121fa9cfd0fb4366836d93658115852bb` against `c05781c797214db47c08304c7839db39ea4516a2` following [the content release](https://github.com/KYStr/glossquote-labs-home/pull/575). I confirmed the registered owner and submission before acceptance. I authored no candidate changes.

| Criterion | Score out of 100 | Evidence |
| --- | ---: | --- |
| scope | 100 | The change contains the release table, two tests and two new maintenance documents. Preview files are identical. The sole production change is sitemap.xml. |
| intent | 99 | The two content dates are restored after the four-order exercise went live. The timestamps describe the article update, independently of when the sitemap is built. |
| provenance | 100 | I reconciled both public response digests with the merged PR 575 build, the release confirmation and the verified prior site. Both pages were published at 2026-12-30T02:46:56Z. |
| freshness | 99 | Only the two obsolete PR 565 records move into the PR 575 entry. The resolver remains byte-identical. Missing, edited and mismatched content receives no stale date. |
| discovery | 100 | Edge parsed all 41 ordered canonical locations. I reconstructed the exact output by inserting two lastmod tags. The other 29 dates and ten undated locations are unchanged. |
| parity | 100 | Each language has its own full production HTML digest and the same verified publication timestamp. All links, language alternates, titles and existing page bytes are preserved. |
| privacy | 100 | The change includes only public release evidence and tests. It adds no private data, analytics, runtime code, request destinations or external dependencies. |
| compatibility | 98 | Independent tests in three time zones returned identical results. I checked content changes, altered paths, incorrect page bytes and safe omission. The tests allow future releases. |
| checks | 99 | I independently verified the Git objects, rebuilt the fixed candidate and ran 125 tests. Source checks, preview, production, generated files, the prior public site and cross-build comparisons passed. |

| Production page | SHA-256 |
| --- | --- |
| [Traditional Chinese](https://glossquote.com/business/ecommerce.html) | `dc1846b60c1499656e5dfc9f3659bd08162239853e0c8a65de7f08853bb28b24` |
| [English](https://glossquote.com/en/business/ecommerce.html) | `73c551b2acb450180f1a24e29b8946fbaf3b359357631b41fe66a5dcc74a1640` |

The independent browser check read the original robots file and XML body from the pinned build. It found 31 dates associated with ten distinct release times. The fallback checks covered 155 content changes, 248 alternative paths and 1,519 pairings of a page with the wrong file in each time zone. A line-ending discrepancy in an early local comparison was resolved by matching Git blobs and rebuilding the relevant inputs. I compared the corrected artifacts to the independently built outputs.

I accept this candidate for its specified scope. Checking the public XML after deployment and monitoring Google's crawl history remain separate steps.

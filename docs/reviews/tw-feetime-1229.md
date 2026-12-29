# Independent verification of the domain release dates

[PR 574](https://github.com/KYStr/glossquote-labs-home/pull/574) was reviewed at `a926469155b70b0346a930529aafe63d4ddde1e0` against `667d55bd88d82a4f3d4f4bb087eb2476b60ba5f7`. The [fixed brief](https://github.com/KYStr/glossquote-labs-home/blob/0bffe98c97589bc20721800add186c2d6e7ca832/docs/domain-dates-1229.md) defines the nine checks below. My independent build used a fresh Git export of the submitted commit.

| Check | Score | Evidence |
| --- | ---: | --- |
| scope | 95 | Four final paths match the brief. The earlier fee result was temporarily replaced on the working branch and was restored with its identical baseline blob before submission. Only the production sitemap changes. |
| intent | 100 | Both entries describe the PR 573 public fee examples. Their timestamps refer to the content release. The documentation makes no indexing or ranking promise. |
| provenance | 100 | The release receipt, independent baseline build, public HTML readbacks and two new hashes agree on PR 573 at 2026-12-29T02:20:19Z. All 31 records match evidence from nine releases. |
| freshness | 99 | Only two obsolete records moved. Across three time zones, edits at three positions, truncations, appended bytes, preview files, missing input and wrong paths produced no stale date. |
| discovery | 100 | I inserted just two lastmod tags into the original bytes and got the exact candidate XML. It preserves 41 ordered canonicals, 29 other dates, 10 omissions and every preview byte. |
| parity | 100 | Both languages resolve to the same release second using distinct complete content hashes. Swapping either language with another page failed the exact match as required. |
| privacy | 99 | I checked all four final diffs and the interim documentation. Only public release data is included. No private exports, local machine paths, secrets, dependencies or service configuration appear. |
| compatibility | 97 | Resolver code is unchanged. Historical assertions are isolated from later valid releases. A test simulates changes to both headings and checks the exact fallback output. No new runtime or network dependency. |
| checks | 99 | Baseline passed 119 tests and the fixed candidate passed 121. Both builds and generated checks, source and diff checks, release byte comparisons, environment guards and the Edge XML and robots checks passed. |

## Reproduction and limits

The six root commands covered tests, source checks, preview and production builds and both generated checks. The independent production build preserved all 41 HTML pages and 444 internal links. The XML digest is `77470d21af55de41a4fb28ba54018e6848566b5553007a8d77c8ccd6fab39285`. Each time zone run covered 155 byte edits, 248 altered paths and 1,519 cross-file combinations. Edge parsed 41 distinct locations and 31 timestamps from nine releases. The local viewer first rejected a direct navigation and then served both files through its intended same-origin links. The robots file names the correct production sitemap.

The previous fee result retains Git blob `828188e9bb7682c7f9acc8a9b8289e39626793d7`. The final date results are in their own file. This review covers the candidate only. A release requires an independent merge rebuild and public readback. Search engine discovery and search performance require separate observation.

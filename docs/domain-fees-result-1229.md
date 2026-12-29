# Domain registration release date maintenance result

The baseline is `667d55bd88d82a4f3d4f4bb087eb2476b60ba5f7`. The fixed brief is `0bffe98c97589bc20721800add186c2d6e7ca832` at `docs/domain-dates-1229.md`.

[PR573](https://github.com/KYStr/glossquote-labs-home/pull/573) changed both domain registration articles. Their earlier PR566 hashes no longer matched, so the existing resolver correctly omitted those dates. This maintenance replaces only those two obsolete records with verified production hashes and the actual public release time `2026-12-29T02:20:19Z`.

## Public release records

| Canonical relative path | Public release time in UTC | Production HTML SHA-256 |
| --- | --- | --- |
| `business/domain-registration.html` | `2026-12-29T02:20:19Z` | `78d11fad941d4d7828aace79aba1e8e8c211a760925bb465491cfa1af53627a7` |
| `en/business/domain-registration.html` | `2026-12-29T02:20:19Z` | `7f1e06cab0980708239bf40e5c58023be0f596cf14256a6f2658c49c6514e2e5` |

The PR573 merge, reviewed output, merged output, release receipt and successful public HTML readbacks agree on both production hashes. The release receipt supplies the actual publication time, retained to seconds in ISO UTC format. This is the content release time and is not a sitemap rebuild time.

## Exact output assertions

Preview retains 49 files and every byte is unchanged. Production retains 50 files with 49 byte-identical files. Only `sitemap.xml` changes. Adding the two lastmod elements directly after their existing loc elements produces the exact candidate sitemap from the baseline bytes. No other XML bytes change. All 41 loc values and their order remain identical.

The baseline has 29 dated entries because both obsolete domain registration hashes are rejected. The candidate has 31 dated entries and the same 10 entries without dates. The other 29 static records retain their original path, SHA-256, public PR and timestamp. Both obsolete PR566 domain records are removed and only the two verified PR573 records are added in chronological order. The resolver implementation is byte-identical.

Every generated HTML page, robots file, stylesheet, icon, header and redirect remains unchanged. Production sitemap SHA-256 is `77470d21af55de41a4fb28ba54018e6848566b5553007a8d77c8ccd6fab39285`.

## Checks and future maintenance

The root commands are `npm test`, `npm run check`, `npm run build:preview`, `npm run check:generated:preview`, `npm run prepare:production` and `npm run check:generated:production`. All six pass on the exact baseline export and implementation. Baseline has 119 passing tests and implementation has 121. A clean fixed candidate export receives the same six commands and exact output assertions before registry submission.

One added test fixes both PR573 hashes independently of the release table. Each language's current production bytes must resolve to the verified release time only when their complete hash matches. Sibling bytes, appended content, a prefixed slash and missing bytes are rejected. The other test changes both domain article headings and verifies that only their two date tags disappear from the production sitemap. These tests do not require a fixed dated-entry count when future articles or catalog entries change. The existing chronology, unique canonical path, missing content, catalog change and synthetic byte mismatch checks remain unchanged.

Static records do not insert pages into the sitemap. Exact canonical paths and complete production HTML bytes remain mandatory. Future content edits without verified release records omit their dates and continue building. After a substantive release, verify the public HTML hashes and actual UTC release time and replace only affected records. Do not use rebuild time, filesystem modification time or an unverified date. There are no build-time Git, clock or network calls.

Git configuration fingerprints and selected persistent environment fingerprints remain unchanged. Source whitespace is checked with `git diff --check`. No dependency, application code, configuration, personal data or tracking is introduced. The primary reviewer handles independent acceptance and release. Browser inspection and independent review are not performed by the maker. The maker has not accepted, merged, deployed or submitted a sitemap and makes no ranking or approval claim.

## Evidence by acceptance criterion

- **scope** Four source files delimit the change without renderer or application changes.
- **intent** Only the two actual PR573 content release dates are restored.
- **provenance** Both public production hashes and the verified release time are recorded above with PR573.
- **freshness** The exact path and byte resolver remains unchanged and later edits omit stale dates.
- **discovery** Exact output assertions preserve 41 ordered locations, 29 other dates and 10 undated entries.
- **parity** Each language uses its own verified bytes and the same actual public release time.
- **privacy** Published evidence contains public paths, hashes, time and PR data without private reports or local paths.
- **compatibility** Both hash-specific tests retain graceful fallback for future content and catalog changes.
- **checks** Baseline and implementation commands pass and the clean candidate receives the same verification before submission. Primary retains independent review and release responsibility.

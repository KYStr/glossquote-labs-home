# Ecommerce release date maintenance result

The baseline is `c05781c797214db47c08304c7839db39ea4516a2`. The fixed brief is `1e0900c23162bd6960ed415097d8bbf651679a4f` at `docs/ecommerce-dates-1230.md`.

[PR575](https://github.com/KYStr/glossquote-labs-home/pull/575) changed both ecommerce articles. Their earlier PR565 hashes no longer matched, so the existing resolver correctly omitted those dates. This maintenance replaces only those two obsolete records with verified production hashes and the actual public release time `2026-12-30T02:46:56Z`.

## Public release records

| Canonical relative path | Public release time in UTC | Production HTML SHA-256 |
| --- | --- | --- |
| `business/ecommerce.html` | `2026-12-30T02:46:56Z` | `dc1846b60c1499656e5dfc9f3659bd08162239853e0c8a65de7f08853bb28b24` |
| `en/business/ecommerce.html` | `2026-12-30T02:46:56Z` | `73c551b2acb450180f1a24e29b8946fbaf3b359357631b41fe66a5dcc74a1640` |

The PR575 merge, reviewed output, merged output, release receipt and successful public HTML readbacks agree on both production hashes. The release receipt supplies the actual publication time, retained to seconds in ISO UTC format. This is the content release time and is not a sitemap rebuild time.

## Exact output assertions

Preview retains 49 files and every byte is unchanged. Production retains 50 files with 49 byte-identical files. Only `sitemap.xml` changes. Adding the two lastmod elements directly after their existing loc elements produces the exact candidate sitemap from the baseline bytes. No other XML bytes change. All 41 loc values and their order remain identical.

The baseline has 29 dated entries because both obsolete ecommerce hashes are rejected. The candidate has 31 dated entries and the same 10 entries without dates. The other 29 static records retain their original path, SHA-256, public PR and timestamp. Both obsolete PR565 ecommerce records are removed and only the two verified PR575 records are added in chronological order. The resolver implementation is byte-identical.

Every generated HTML page, robots file, stylesheet, icon, header and redirect remains unchanged. Production sitemap SHA-256 is `16ac9ddf7cc2fbf8098df8265e86e3f4706faf6ed71c6f37511c60452b8daebe`.

## Checks and future maintenance

The root commands are `npm test`, `npm run check`, `npm run build:preview`, `npm run check:generated:preview`, `npm run prepare:production` and `npm run check:generated:production`. All six pass on the exact baseline export and implementation. Baseline has 123 passing tests and implementation has 125. A clean fixed candidate export receives the same six commands and exact output assertions before registry submission.

One added test fixes both PR575 hashes independently of the release table. Each language's current production bytes must resolve to the verified release time only when their complete hash matches. Sibling bytes, appended content, a prefixed slash and missing bytes are rejected. The live resolver comparison is limited to bytes that still match the historical release, so a future verified record can replace these dates without invalidating the historical test. The other test changes both ecommerce exercise headings and verifies that only their two date tags disappear from the production sitemap. These tests do not require a fixed dated-entry count when future articles or catalog entries change. The existing chronology, unique canonical path, missing content, catalog change and synthetic byte mismatch checks remain unchanged.

Static records do not insert pages into the sitemap. Exact canonical paths and complete production HTML bytes remain mandatory. Future content edits without verified release records omit their dates and continue building. After a substantive release, verify the public HTML hashes and actual UTC release time and replace only affected records. Do not use rebuild time, filesystem modification time or an unverified date. There are no build-time Git, clock or network calls.

Git configuration fingerprints and selected persistent environment fingerprints remain unchanged. Source whitespace is checked with `git diff --check`. No dependency, application code, configuration, personal data or tracking is introduced. The primary reviewer handles independent acceptance and release. Browser inspection and independent review are not performed by the maker. The maker has not accepted, merged, deployed or submitted a sitemap and makes no ranking or approval claim.

## Evidence by acceptance criterion

- **scope** Four source files delimit the change without renderer or application changes.
- **intent** Only the two actual PR575 content release dates are restored.
- **provenance** Both public production hashes and the verified release time are recorded above with PR575.
- **freshness** The exact path and byte resolver remains unchanged and later edits omit stale dates.
- **discovery** Exact output assertions preserve 41 ordered locations, 29 other dates and 10 undated entries.
- **parity** Each language uses its own verified bytes and the same actual public release time.
- **privacy** Published evidence contains public paths, hashes, time and PR data without private reports or local paths.
- **compatibility** Both hash-specific tests retain graceful fallback for future content and catalog changes.
- **checks** Baseline and implementation commands pass and the clean candidate receives the same verification before submission. Primary retains independent review and release responsibility.

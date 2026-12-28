# VPS release date maintenance result

The baseline is `fe5d50a57d1d5ba739f35c1fd24b051077f90181`. The fixed brief is `bccb3b70b1546200b3ed6e86873855c35c9ebc9e` at `docs/vps-dates-1228.md`.

PR571 substantively changed both VPS articles. Their earlier PR566 hashes no longer matched, so the existing resolver correctly omitted those two dates. This maintenance replaces exactly those two historical records with the verified PR571 production HTML hashes and the actual public release time `2026-12-28T02:55:52Z`.

## Public release records

| Canonical relative path | UTC public release time | Production HTML SHA-256 | Public release |
| --- | --- | --- | --- |
| `business/vps.html` | `2026-12-28T02:55:52Z` | `aaf47f6f073fb55fb4b8b238fd86fc00d3deb13f3b58c662bf73e54b20c4147e` | [PR571](https://github.com/KYStr/glossquote-labs-home/pull/571) |
| `en/business/vps.html` | `2026-12-28T02:55:52Z` | `ec7909f3fc1d5ed8c629f5c2aee90c529b73e94c39485520f48e90b2418befb8` | [PR571](https://github.com/KYStr/glossquote-labs-home/pull/571) |

The source merge, actual production release time and both successful public HTML readback hashes were checked against the primary's verified release evidence. The timestamp is retained to seconds in W3C UTC format. Only public path, hash, time and PR data are included here.

## Exact output assertions

Preview retains 49 files with every byte unchanged. Production retains 50 files with 49 byte-identical files. Only `sitemap.xml` changes. Adding the two lastmod elements directly after their existing loc elements produces the exact candidate sitemap from the baseline bytes. No other XML bytes change. All 41 loc values and their order remain identical.

The baseline has 29 dated entries because both obsolete VPS hashes are rejected. The candidate has 31 dated entries and the same 10 entries without dates. The other 29 static records retain exactly their original path, SHA-256, public PR and timestamp. Both obsolete PR566 VPS records are removed and only the two verified PR571 records are added in chronological order. The resolver implementation is byte-identical.

Every generated HTML page, robots file, stylesheet, icon, header and redirect remains unchanged. Production sitemap SHA-256 is `c67f5c9ff435a3f23ce9b349a99ba3f2b0b3f4f453ddce5f1aea8e800eb6ce29`.

## Checks and future maintenance

The root commands are `npm test`, `npm run check`, `npm run build:preview`, `npm run check:generated:preview`, `npm run prepare:production` and `npm run check:generated:production`. All six pass on the exact baseline export and implementation. Baseline has 116 passing tests and implementation has 117. The clean fixed candidate export is verified against exact GitHub blobs and receives the same commands and snapshot assertions before registry submission.

The historical test that assumed both VPS records must always be absent now actually changes both article titles and checks that only their optional sitemap dates disappear. It makes no fixed dated-entry count assumption. A new synthetic bilingual test verifies that a page cannot borrow its sibling language's hash, and that later bytes and noncanonical paths still omit dates. Existing chronology, unique path, unknown path, missing content and catalog-change checks remain.

Static records do not insert pages into the sitemap. Exact canonical paths and complete production HTML bytes remain mandatory. Future changes without a verified release record omit their dates and continue building. After a real substantive release, verify its public HTML hashes and actual UTC release time, replace only affected historical records and submit the maintenance candidate for independent review. Do not use rebuild time, filesystem modification time or an unverified date. There are no build-time Git, clock or network calls.

Git configuration fingerprints and selected persistent environment fingerprints remain unchanged. Source whitespace is checked with `git diff --check`. No new dependency, application code, configuration change, personal data or tracking is introduced. The primary reviewer handles browser checks, independent acceptance and release. The maker has not accepted, merged, deployed or submitted a sitemap and makes no ranking or approval claim.

## Evidence by acceptance criterion

- **scope** Four source files delimit the change with no renderer or app changes.
- **intent** Only the two actual PR571 VPS release dates are restored.
- **provenance** Both public production hashes and the actual release time are recorded above with PR571.
- **freshness** The exact path and byte resolver remains unchanged and later edits omit stale dates.
- **discovery** The output assertion permits only two date tags while preserving 41 ordered locations, 29 other dates and 10 undated entries.
- **parity** Each VPS locale uses its own verified bytes and the same true public release time.
- **privacy** Published evidence contains public paths, hashes, time and PR data without private reports or local paths.
- **compatibility** Synthetic sibling mismatch and actual later-content tests retain graceful fallback without fixed current-output assumptions.
- **checks** Baseline and implementation commands pass and the clean candidate receives the same verification before submission. Primary retains independent review, browser and release responsibility.

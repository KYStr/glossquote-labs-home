# Verified sitemap release dates result

The production sitemap adds lastmod only when an exact canonical relative path and its complete generated HTML SHA-256 match a verified substantive public release. The baseline is `00bc40cb4c1b5659c2480982b142494c45a32fb1`. The acceptance brief is `baddbfe3a18222fdee38eca96c0e0bb4d7fb8625` at `docs/sitemap-dates-1228.md`.

## Implementation and scope

Only `scripts/site.mjs`, `scripts/sitemap-dates.mjs`, `test/site-build.test.mjs` and the two task docs change. The date resolver stores static public release groups with public PR references. It compares the generated production HTML buffer without decoding or normalizing bytes. A missing path, missing buffer or changed byte omits the optional date. It does not consult a clock, filesystem timestamps, Git or the network during builds.

## Protocol and provenance

Checked on 2026-12-28 Taipei against [Google Search Central guidance](https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping) and the [Sitemaps protocol](https://www.sitemaps.org/protocol.html). Google describes lastmod as the last significant modification and permits omission where the date is uncertain. The protocol permits W3C Datetime and requires the page modification date rather than sitemap generation time.

The dates below are verified public release readback times to seconds for substantive changes from PR563 through PR569. Each row binds that public release time to the exact generated production HTML bytes. A later metadata-only rebuild does not advance these dates. The records cover both homepages, both business hubs, 26 bilingual business articles and one metre guide.

## Verification

Root commands are `npm test`, `npm run check`, `npm run build:preview`, `npm run check:generated:preview`, `npm run prepare:production` and `npm run check:generated:production`. All six pass on the exact baseline export and implementation. Baseline has 109 passing tests and implementation has 113. The same six commands and byte assertions are required on a clean export of the fixed candidate before registry submission.

All 49 preview files are byte-identical. Production retains the same 50 paths with 49 byte-identical files. Only `sitemap.xml` changes. Removing its lastmod elements restores the exact baseline sitemap bytes, preserving all 41 loc values, XML ordering, declaration and namespace. Every HTML page, robots file, header, redirect, style and icon remains byte-identical. The sitemap has 31 dated and 10 undated entries.

Production sitemap SHA-256 is `ffc4c7b302404711e13850175011792759b2826b86a940efc051ddce0876f2e1`.

Tests check exact canonical paths, path aliases, full byte matching, line endings, changed bytes, missing data, unknown paths, UTC validity, release chronology, production integration and preview exclusion. An empty future catalog still builds and omits removed guides and stale homepage dates. The fixed 31-row snapshot assertions belong below rather than becoming tests that reject legitimate future content changes.

Git configuration fingerprints and selected persistent environment fingerprints remain unchanged. No dependencies, application code, hosting changes, credentials, personal data or tracking are introduced. No browser, independent acceptance, merge, deployment or sitemap submission is claimed. The primary reviewer handles browser checks, independent review and release.

## Snapshot assertions

| Canonical relative path | UTC release time | Public PR | Production HTML SHA-256 |
| --- | --- | --- | --- |
| `business/advertising.html` | `2026-12-27T22:42:31Z` | [PR569](https://github.com/KYStr/glossquote-labs-home/pull/569) | `eb2c590258f5abf4958237ff94c7c229a9f02ecded724aff9c2bab9a1baf2c17` |
| `business/business-consulting.html` | `2026-12-27T21:14:52Z` | [PR568](https://github.com/KYStr/glossquote-labs-home/pull/568) | `61d449480de9dc3588aecb2aa547dcb8234a956220bc47eb977826309f43b9e4` |
| `business/domain-registration.html` | `2026-12-27T20:13:47Z` | [PR566](https://github.com/KYStr/glossquote-labs-home/pull/566) | `3b6e70f60adb9f27b803689189a11510eeefbbbf307251faba2988ee58cd21ef` |
| `business/ecommerce.html` | `2026-12-27T19:20:23Z` | [PR565](https://github.com/KYStr/glossquote-labs-home/pull/565) | `e121f8fb9b9a37ff49fa671133ccc9e782da510d4232caaf301884754dc59ee7` |
| `business/index.html` | `2026-12-27T19:20:23Z` | [PR565](https://github.com/KYStr/glossquote-labs-home/pull/565) | `0106db7798217a5782ac75265791408fa94f76fb7a4d264a20cb48de13b3ea80` |
| `business/management-courses.html` | `2026-12-27T19:20:23Z` | [PR565](https://github.com/KYStr/glossquote-labs-home/pull/565) | `17cd8c164ff7c9057435f0d081e69e0e97a7b45d423c757315e22e5c7e83a704` |
| `business/online-marketing.html` | `2026-12-27T19:20:23Z` | [PR565](https://github.com/KYStr/glossquote-labs-home/pull/565) | `93f9701d40d25c692177f5c217efec4c2f30e799e5bc3d2a28e936578beecd57` |
| `business/online-store.html` | `2026-12-27T22:42:31Z` | [PR569](https://github.com/KYStr/glossquote-labs-home/pull/569) | `700a94c2ae9d37945b8e09057838a8d3a15b4865b0af91ba5a2abd19f03470f1` |
| `business/seo.html` | `2026-12-27T20:13:47Z` | [PR566](https://github.com/KYStr/glossquote-labs-home/pull/566) | `3b40f813b7ada7956cae160dcf51168f3c2d0ae2b4d2cbc34d714560688b8876` |
| `business/ssl.html` | `2026-12-27T20:13:47Z` | [PR566](https://github.com/KYStr/glossquote-labs-home/pull/566) | `45e5e4f5b43c4bcf29c0d05151b7d04ed7974a520c91b9e9cc37bfb1f7990808` |
| `business/startup.html` | `2026-12-27T21:14:52Z` | [PR568](https://github.com/KYStr/glossquote-labs-home/pull/568) | `d99b44a8484b8a2efdf38ab96c4fadfa9eb684173b711bf3c4b06adc8459acce` |
| `business/vps.html` | `2026-12-27T20:13:47Z` | [PR566](https://github.com/KYStr/glossquote-labs-home/pull/566) | `239a6057a3207f3ce1b4f6a8b48938a55a7fc8ca1a5b620da196d68e6c9d9024` |
| `business/web-design.html` | `2026-12-27T20:13:47Z` | [PR566](https://github.com/KYStr/glossquote-labs-home/pull/566) | `4786fed3abc172c67ac383989eb64dbdc2b64d8b2757a5172a593d88e2857f8a` |
| `business/website-maintenance.html` | `2026-12-22T08:01:20Z` | [PR563](https://github.com/KYStr/glossquote-labs-home/pull/563) | `79483abdbab5fe065f205108928ec411389910868d16ec1f626ebf0408905ec8` |
| `en/business/advertising.html` | `2026-12-27T22:42:31Z` | [PR569](https://github.com/KYStr/glossquote-labs-home/pull/569) | `4c3ab444697584e82b925411aaaeca0aebe0b3f8fe81d6cadb71a55920060552` |
| `en/business/business-consulting.html` | `2026-12-27T21:14:52Z` | [PR568](https://github.com/KYStr/glossquote-labs-home/pull/568) | `a915c3cdab338481f4e97261f8c2a9f3894225ab7d7b81fec22b094f8d457f49` |
| `en/business/domain-registration.html` | `2026-12-27T20:13:47Z` | [PR566](https://github.com/KYStr/glossquote-labs-home/pull/566) | `80f643b5e49182d111d749b7672952b158f86c0197844f1ac6da99d6daf09588` |
| `en/business/ecommerce.html` | `2026-12-27T19:20:23Z` | [PR565](https://github.com/KYStr/glossquote-labs-home/pull/565) | `8bd58cdc2f3fc9c22abee36aafdf7ae88cc1b0a0c3b2abe8300a655cafd75371` |
| `en/business/index.html` | `2026-12-27T19:20:23Z` | [PR565](https://github.com/KYStr/glossquote-labs-home/pull/565) | `c97b4417cb62a53b7b239c9beb3481740c2cfd44bbc8c765b9e222e78babea16` |
| `en/business/management-courses.html` | `2026-12-27T19:20:23Z` | [PR565](https://github.com/KYStr/glossquote-labs-home/pull/565) | `9295b07eb703f8400e7afa1d6191391297d821af0f586d41daf1772dc583db25` |
| `en/business/online-marketing.html` | `2026-12-27T19:20:23Z` | [PR565](https://github.com/KYStr/glossquote-labs-home/pull/565) | `37d503b5a91a1efe438ca7114fd61fb71c236f80abfbeeb0eb8911a1f1c17d2c` |
| `en/business/online-store.html` | `2026-12-27T22:42:31Z` | [PR569](https://github.com/KYStr/glossquote-labs-home/pull/569) | `2dcdccd2cf96d83115cc46aa96003b22d555e1ddcec1e106f4efd1fb2f461c96` |
| `en/business/seo.html` | `2026-12-27T20:13:47Z` | [PR566](https://github.com/KYStr/glossquote-labs-home/pull/566) | `379fe952ea1f9fa33d1e3e92dedef7033cc3d0f196f0519df8f7380c9a4f2a4b` |
| `en/business/ssl.html` | `2026-12-27T20:13:47Z` | [PR566](https://github.com/KYStr/glossquote-labs-home/pull/566) | `cd3f43d2d13bd7a2acc70c2059771a8d4c10cf189cef64ee70d5a68f8b5f6ad4` |
| `en/business/startup.html` | `2026-12-27T21:14:52Z` | [PR568](https://github.com/KYStr/glossquote-labs-home/pull/568) | `a1eeed03508d9c0f1da211f2ac100de06d0e7a08ffe2381cd4e879ac436ee85d` |
| `en/business/vps.html` | `2026-12-27T20:13:47Z` | [PR566](https://github.com/KYStr/glossquote-labs-home/pull/566) | `750a60f09ac99224b25ec1aa2757d6efb6deea32c9a28dff852f16f2d9520b59` |
| `en/business/web-design.html` | `2026-12-27T20:13:47Z` | [PR566](https://github.com/KYStr/glossquote-labs-home/pull/566) | `71ee03a66a68eb6ca7a21958d53023cc12e40042195b2d552fb9858218dfeb83` |
| `en/business/website-maintenance.html` | `2026-12-22T08:01:20Z` | [PR563](https://github.com/KYStr/glossquote-labs-home/pull/563) | `92a2cc5623fccefb340fdd3b556e0ee65dab9d24a2d01ca694936e63671fda6e` |
| `en/index.html` | `2026-12-27T20:40:29Z` | [PR567](https://github.com/KYStr/glossquote-labs-home/pull/567) | `9bbbd23ac0bb7658dc7fdda6cec4cc2cad0e4a62217ff30578b90234a6432300` |
| `guides/metres-to-centimetres.html` | `2026-12-22T08:22:44Z` | [PR564](https://github.com/KYStr/glossquote-labs-home/pull/564) | `85754d10a68a6a2479893d38310fe77960ad584f78ad16e784a10e3a809b8de2` |
| `index.html` | `2026-12-27T20:40:29Z` | [PR567](https://github.com/KYStr/glossquote-labs-home/pull/567) | `ae3696f6ff547ce1f8cd383d2b1cb75a568b5b6e53c361a9fe67eebb551f0b31` |

## Refresh after a substantive public release

Build and independently verify the intended production release. After it is public, read back the actual HTML bytes and the verified public release time in UTC to seconds. Calculate SHA-256 for each affected canonical relative path. Replace that path's older record with the verified hash and time in the appropriate public PR release group. Preserve unaffected records. Keep groups chronological and paths unique. Run the root suite, both builds and byte comparisons before submitting the maintenance candidate for independent review.

Do not advance a date for a rebuild, footer-only edit or an unverified public release. A page whose generated bytes changed without a verified replacement record simply has no date until a future maintenance update. Removed paths are never inserted into the sitemap by the records. New paths remain valid without dates. Public release references support maintenance and do not create links to internal evidence in site output.

## Evidence by acceptance criterion

- **scope** The five-file source diff and generated byte comparison delimit the change.
- **intent** Dates represent the verified public substantive releases with no ranking or approval claim.
- **provenance** The 31 snapshot rows bind canonical paths, public release times, hashes and public PRs.
- **freshness** Exact byte and path matching rejects stale and unknown inputs while builds continue.
- **discovery** The sitemap with lastmod tags removed equals the baseline bytes and retains 41 ordered locations.
- **parity** Both language paths carry their own verified hashes and release times.
- **privacy** Static public records introduce no app behavior or private evidence in published docs.
- **compatibility** There are no new dependencies or build-time external inputs. Future catalog changes and missing records are tested.
- **checks** Baseline and implementation checks pass. Clean candidate checks and exact output assertions are rerun before registry submission. Primary retains browser, independent review and release responsibility.

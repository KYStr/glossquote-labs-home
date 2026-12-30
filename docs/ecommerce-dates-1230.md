# Ecommerce public release date maintenance

Maintenance task labs-home-ecommerce-dates-20261230 starts at `c05781c797214db47c08304c7839db39ea4516a2`. [PR575](https://github.com/KYStr/glossquote-labs-home/pull/575) changed both ecommerce articles. Their obsolete byte-bound PR565 dates are correctly omitted. Replace exactly those two records with verified production HTML hashes and the actual public release time `2026-12-30T02:46:56Z`. Preserve every other record and the resolver. Both task document paths are new.

## Required checks for independent review

- **scope** Change only scripts/sitemap-dates.mjs, test/site-build.test.mjs and the two ecommerce date task docs. Generated output changes only in production sitemap.xml.
- **intent** Restore truthful optional lastmod values for the two ecommerce pages after the substantive public PR575 release without any ranking or approval claim.
- **provenance** Bind business/ecommerce.html and en/business/ecommerce.html to their verified public PR575 production HTML SHA-256 hashes and actual release time 2026-12-30T02:46:56Z.
- **freshness** Replace only the two obsolete PR565 records with PR575 records. Preserve exact path and byte matching so future changed, missing or unknown HTML omits its date.
- **discovery** Preserve all 41 loc values, XML ordering, the other 29 lastmod values and the 10 undated entries. Preview and all other production bytes remain unchanged.
- **parity** Update both ecommerce language paths using their own verified HTML hashes and the same actual public release time.
- **privacy** Publish public release references, timestamps and hashes only. No private reports or local paths, dependencies, application behavior, credentials, configuration or personal data.
- **compatibility** Retain the static resolver and graceful fallback without build-time clocks, Git or external calls. Keep tests compatible with future legitimate content and catalog changes.
- **checks** Run root tests, checks, both builds and generated checks on baseline, implementation and clean fixed candidate. Verify exact byte and record deltas, chronology, fallback, diff whitespace and unchanged Git settings and persistent environment. Primary handles browser, independent review and release.

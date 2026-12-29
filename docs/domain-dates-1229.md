# Domain registration public release date maintenance

Maintenance task labs-home-domain-dates-20261229 starts at `667d55bd88d82a4f3d4f4bb087eb2476b60ba5f7`. [PR573](https://github.com/KYStr/glossquote-labs-home/pull/573) changed both domain registration articles. Their obsolete byte-bound PR566 dates are correctly omitted. Replace exactly those two records with verified PR573 production HTML hashes and the actual public release time `2026-12-29T02:20:19Z`. Preserve every other record and the resolver.

## Required checks for independent review

- **scope** Change only scripts/sitemap-dates.mjs, test/site-build.test.mjs and the two domain registration date task docs. Generated output changes only in production sitemap.xml.
- **intent** Restore truthful optional lastmod values for the two domain registration pages after the substantive public PR573 release without any ranking or approval claim.
- **provenance** Bind business/domain-registration.html and en/business/domain-registration.html to their verified public PR573 production HTML SHA-256 hashes and actual release time 2026-12-29T02:20:19Z.
- **freshness** Replace only the two obsolete PR566 records with PR573 records. Preserve exact path and byte matching so future changed, missing or unknown HTML omits its date.
- **discovery** Preserve all 41 loc values, XML ordering, the other 29 lastmod values and the 10 undated entries. Preview and all other production bytes remain unchanged.
- **parity** Update both domain registration language paths using their own verified HTML hashes and the same actual public release time.
- **privacy** Publish public release references, timestamps and hashes only. No private reports or local paths, dependencies, application behavior, credentials, configuration or personal data.
- **compatibility** Retain the static resolver and graceful fallback without build-time clocks, Git or external calls. Keep tests compatible with future legitimate content and catalog changes.
- **checks** Run root tests, checks, both builds and generated checks on baseline, implementation and clean fixed candidate. Verify exact byte and record deltas, chronology, fallback, diff whitespace and unchanged Git settings and persistent environment. Primary handles browser, independent review and release.

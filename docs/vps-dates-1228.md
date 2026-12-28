# VPS public release date maintenance

Maintenance task labs-home-vps-dates-20261228 starts at `fe5d50a57d1d5ba739f35c1fd24b051077f90181`. PR571 changed the two VPS articles, so their obsolete byte-bound PR566 dates are currently omitted. Replace exactly those two records with verified PR571 production hashes and the actual public release time `2026-12-28T02:55:52Z`. Preserve every other record and the resolver.

## Required checks for independent review

- **scope** Change only scripts/sitemap-dates.mjs, test/site-build.test.mjs and the two VPS date task docs. Generated output changes only in production sitemap.xml.
- **intent** Restore truthful optional lastmod values for the two VPS pages after the substantive public PR571 release without any ranking or approval claim.
- **provenance** Bind business/vps.html and en/business/vps.html to their verified public PR571 production HTML SHA-256 hashes and actual release time 2026-12-28T02:55:52Z.
- **freshness** Replace only the two obsolete PR566 records with PR571 records. Preserve exact path and byte matching so future changed, missing or unknown HTML omits its date.
- **discovery** Preserve all 41 loc values, XML ordering, the other 29 lastmod values and the 10 undated entries. Preview and all other production bytes remain unchanged.
- **parity** Update both VPS language paths using their own verified HTML hashes and the same actual public release time.
- **privacy** Publish public release references, timestamps and hashes only. No private reports or local paths, dependencies, application behavior, credentials, configuration or personal data.
- **compatibility** Retain the static resolver and graceful fallback without build-time clocks, Git or external calls. Keep tests compatible with future legitimate content and catalog changes.
- **checks** Run root tests, checks, preview and production builds and generated checks on baseline, implementation and clean fixed candidate. Verify exact output and record deltas, chronology, fallback, git diff --check and unchanged Git settings and persistent environment. Primary handles browser checks, independent review and release.

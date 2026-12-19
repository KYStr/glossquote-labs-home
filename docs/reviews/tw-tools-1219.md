# Independent maintenance review · Traditional Chinese calculator and resizer pages

[PR 528](https://github.com/KYStr/glossquote-labs-home/pull/528) at `de64b5bb97c153a0373f8828a6dd8303a9bca355`. Independent source and release review passed for the six agreed maintenance criteria.

## Scope · 100/100

Verified the pinned trees and artifact fingerprints. In a separate run, only the Traditional Chinese index changed in each build. All 10 and 15 currently public assets matched their respective baselines. Legacy sources and live configurations are preserved.

## Dates · 98/100

Recomputed 2027-01-30 to 2027-02-02 as three nights or four dates. The harness calls the built calculator for negative direction, equal dates, offsets and the leap day. Controls are unchanged.

## Images · 98/100

Computed 2400 by 1800 at width 800 as 800 by 600 and verified the built functions for enlargement rejection and decimal and binary limits. Instructions describe download eligibility without guaranteeing file size.

## Usability · 95/100

Inspected both titles, descriptions, printed examples and exactly one new guide anchor per page. Existing inputs, labels, selection lists, buttons, outputs, language links and source order remain intact.

## Safety · 99/100

No changes to scripts, images, styles, canonical, hreflang, noscript, headers or storage logic. The new navigation exception is a single literal guide link. Controls, non-description metadata and policy were checked independently.

## Release · 97/100

Rebuilt 12 date and 17 image artifacts from the pinned snapshots. All 58 calendar and 38 image tests and both dry runs passed. Release the guides before the tool pages. Roll back only the affected Worker if its live version still matches this release.

Visual checks on physical devices, production rollout and future search measurements are outside this source review. After release, verify HTTPS content, reciprocal links, redirects, language variants, indexability and ownership verification. Keep the previous release until the checks are complete.

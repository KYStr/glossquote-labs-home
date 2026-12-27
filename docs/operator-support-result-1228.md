# Taiwan business support guide checks

Task labs-home-operator-support-20261228 uses the criteria in [the brief](operator-support-1228.md) at 39dc037b5da0227dd921199f05dad36dd0b72797. The baseline is fd399032066f07d74bdfa8f238f895c9940bec34.

## Reader tasks and evidence

- The workshop example uses the existing 11 interested people and 8 payments. An organizer can bring anonymized totals and the original invitation, ask why three people stopped and try clearer instructions if payment details were hard to find.
- The shipping example uses the same 18 handover errors out of 30. An operator can use an anonymized version log to ask for help and test the consultant’s flowchart against a changed order.
- Both languages use the same destinations. English labels flag Chinese resources. A same-language link leads to the related case or practice. The new material uses static text and the existing decision markup.

## Official pages checked on 28 December 2026 in Taiwan

Direct GET requests returned HTTP 200 for all four pages. No appointments or applications were submitted.

- [One-on-one consultation](https://startup.sme.gov.tw/home/modules/talk/) requires advance booking and has limited availability. The [resource map](https://startup.sme.gov.tw/home/modules/rMap/) offers regional selection.
- The [SME service center](https://www.sme.gov.tw/article-tw-2893-13195) describes management inquiries and eligibility for founders and qualifying SMEs. The [technical services dataset](https://data.gov.tw/dataset/29791) lists provider names, registered services and expiry dates. Registration alone cannot predict project results.

## Implementation checks

Windows, Node 24.14.0 and npm 11.9.0. Root npm test passed 105 baseline tests and 107 implementation tests. Both exports returned exit code 0 for npm run check, build:preview, check:generated:preview, prepare:production and check:generated:production. Git and environment fingerprint checks passed.

Preview contains 49 files and production contains 50. Only startup.html and business-consulting.html under business/ and en/business/ changed. Removing the new navigation link, decision section and source date restores the original bytes. No existing links, article text, metadata, styles, sitemap or indexing policies changed. Tests cover both locales, the seven decision guides, the remaining routes without decisions, original Google references and invalid source substitutions.

Independent browser checks, scoring and release remain pending. The fixed candidate requires a separate clean export and comparison against these implementation builds.
